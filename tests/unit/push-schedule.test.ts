import { describe, expect, it } from "vitest";
import { decideDelivery, localMinute, nextSendAt, zonedTime, type ScheduleInput } from "@/lib/push/schedule";

const at19 = 19 * 60;

function input(overrides: Partial<ScheduleInput> = {}): ScheduleInput {
  return {
    timeZone: "Europe/Berlin",
    reminderMinute: at19,
    lastPracticeDay: null,
    engagedDay: "2026-12-19",
    lastSentDay: null,
    ...overrides,
  };
}

describe("zonedTime", () => {
  it("turns a local wall time into the right instant", () => {
    expect(zonedTime("2026-12-19", at19, "Europe/Berlin").toISOString()).toBe("2026-12-19T18:00:00.000Z");
    expect(zonedTime("2026-07-01", at19, "Europe/Berlin").toISOString()).toBe("2026-07-01T17:00:00.000Z");
    expect(zonedTime("2026-12-19", at19, "Asia/Kolkata").toISOString()).toBe("2026-12-19T13:30:00.000Z");
    expect(zonedTime("2026-12-19", at19, "America/New_York").toISOString()).toBe("2026-12-20T00:00:00.000Z");
  });

  it("keeps the wall time on the days the clocks change", () => {
    // Spring forward (29 March) and fall back (25 October) in Berlin.
    expect(zonedTime("2026-03-29", 8 * 60, "Europe/Berlin").toISOString()).toBe("2026-03-29T06:00:00.000Z");
    expect(zonedTime("2026-10-25", 8 * 60, "Europe/Berlin").toISOString()).toBe("2026-10-25T07:00:00.000Z");
  });

  it("falls back to Berlin for an unknown zone", () => {
    expect(zonedTime("2026-12-19", at19, "Mars/Olympus").toISOString()).toBe("2026-12-19T18:00:00.000Z");
  });
});

describe("localMinute", () => {
  it("reads the wall clock in the learner's zone", () => {
    expect(localMinute(new Date("2026-12-19T18:15:00Z"), "Europe/Berlin")).toBe(19 * 60 + 15);
    expect(localMinute(new Date("2026-12-19T23:30:00Z"), "Europe/Berlin")).toBe(30);
  });
});

describe("nextSendAt", () => {
  it("plans today's reminder when the time hasn't passed yet", () => {
    const now = new Date("2026-12-19T10:00:00Z");
    expect(nextSendAt(input(), now)?.toISOString()).toBe("2026-12-19T18:00:00.000Z");
  });

  it("moves to tomorrow once today's time has passed", () => {
    const now = new Date("2026-12-19T18:05:00Z");
    expect(nextSendAt(input(), now)?.toISOString()).toBe("2026-12-20T18:00:00.000Z");
  });

  it("skips a day the learner already practised", () => {
    const now = new Date("2026-12-19T10:00:00Z");
    expect(nextSendAt(input({ lastPracticeDay: "2026-12-19" }), now)?.toISOString()).toBe("2026-12-20T18:00:00.000Z");
  });

  it("never plans a second reminder for a day already sent", () => {
    const now = new Date("2026-12-19T10:00:00Z");
    expect(nextSendAt(input({ lastSentDay: "2026-12-19" }), now)?.toISOString()).toBe("2026-12-20T18:00:00.000Z");
  });

  it("drops to weekly after a week without practice or visits", () => {
    // Engaged on 1 Dec: daily up to 8 Dec (7 idle days), then only on 15, 22 and 29 Dec.
    const engaged = input({ engagedDay: "2026-12-01", lastSentDay: "2026-12-08" });
    expect(nextSendAt(engaged, new Date("2026-12-08T19:00:00Z"))?.toISOString()).toBe("2026-12-15T18:00:00.000Z");
    expect(nextSendAt({ ...engaged, lastSentDay: "2026-12-15" }, new Date("2026-12-15T19:00:00Z"))?.toISOString()).toBe(
      "2026-12-22T18:00:00.000Z"
    );
  });

  it("stops after a month of silence", () => {
    const engaged = input({ engagedDay: "2026-11-01", lastSentDay: "2026-11-29" });
    expect(nextSendAt(engaged, new Date("2026-11-29T19:00:00Z"))).toBeNull();
  });

  it("counts the last practice day as activity even when it's newer than the last visit", () => {
    const now = new Date("2026-12-19T10:00:00Z");
    const device = input({ engagedDay: "2026-11-01", lastPracticeDay: "2026-12-18" });
    expect(nextSendAt(device, now)?.toISOString()).toBe("2026-12-19T18:00:00.000Z");
  });
});

describe("decideDelivery", () => {
  const due = {
    targetDay: "2026-12-19",
    timeZone: "Europe/Berlin",
    lastSentDay: null,
    lastPracticeDay: null,
    scheduledAt: new Date("2026-12-19T18:00:00Z"),
  };

  it("sends a reminder that is due", () => {
    expect(decideDelivery(due, false, new Date("2026-12-19T18:05:00Z"))).toEqual({ send: true });
  });

  it("skips when the learner practised on this or another device", () => {
    const now = new Date("2026-12-19T18:05:00Z");
    expect(decideDelivery({ ...due, lastPracticeDay: "2026-12-19" }, false, now)).toEqual({ send: false, reason: "practised" });
    expect(decideDelivery(due, true, now)).toEqual({ send: false, reason: "practised" });
  });

  it("never sends twice on the same day", () => {
    const now = new Date("2026-12-19T18:05:00Z");
    expect(decideDelivery({ ...due, lastSentDay: "2026-12-19" }, false, now)).toEqual({ send: false, reason: "already-sent" });
  });

  it("drops a reminder that is hours late", () => {
    expect(decideDelivery(due, false, new Date("2026-12-19T20:30:00Z"))).toEqual({ send: false, reason: "stale" });
  });

  it("never sends at night, even on a retry", () => {
    // A retry scheduled at 22:45 Berlin time: inside the stale window, outside reminder hours.
    const late = { ...due, scheduledAt: new Date("2026-12-19T21:40:00Z") };
    expect(decideDelivery(late, false, new Date("2026-12-19T21:45:00Z"))).toEqual({ send: false, reason: "quiet-hours" });
  });
});
