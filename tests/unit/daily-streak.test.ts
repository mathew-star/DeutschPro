import { describe, expect, it } from "vitest";
import { addDays, dayRange, isValidTimeZone, localDay, mondayOf, weekdayIndex } from "@/lib/daily/day";
import { buildHeatmap, currentWeek, heatLevel, summarizeStreak } from "@/lib/daily/streak";

describe("localDay", () => {
  it("uses the learner's own calendar day", () => {
    // 23:30 UTC on 15 Dec is already 16 Dec in Berlin (UTC+1) and Kochi (UTC+5:30).
    const now = new Date("2026-12-15T23:30:00Z");
    expect(localDay(now, "Europe/Berlin")).toBe("2026-12-16");
    expect(localDay(now, "Asia/Kolkata")).toBe("2026-12-16");
    expect(localDay(now, "America/New_York")).toBe("2026-12-15");
  });

  it("handles the night the clocks change", () => {
    // 29 March 2026, 01:30 UTC = 03:30 CEST, after the spring-forward gap.
    expect(localDay(new Date("2026-03-29T01:30:00Z"), "Europe/Berlin")).toBe("2026-03-29");
    // 25 October 2026, 22:30 UTC = 23:30 CET, still the 25th after falling back.
    expect(localDay(new Date("2026-10-25T22:30:00Z"), "Europe/Berlin")).toBe("2026-10-25");
  });

  it("rejects unknown zones and falls back to Berlin", () => {
    expect(isValidTimeZone("Mars/Olympus")).toBe(false);
    expect(isValidTimeZone("Asia/Manila")).toBe(true);
    expect(localDay(new Date("2026-12-15T23:30:00Z"), "Mars/Olympus")).toBe("2026-12-16");
  });
});

describe("day arithmetic", () => {
  it("adds days across months and years", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });

  it("starts weeks on Monday", () => {
    expect(weekdayIndex("2026-12-14")).toBe(0); // Monday
    expect(weekdayIndex("2026-12-20")).toBe(6); // Sunday
    expect(mondayOf("2026-12-20")).toBe("2026-12-14");
  });

  it("lists a range inclusively", () => {
    expect(dayRange("2026-12-30", "2027-01-02")).toEqual(["2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"]);
  });
});

describe("summarizeStreak", () => {
  it("counts days in a row ending today", () => {
    expect(summarizeStreak(["2026-12-14", "2026-12-15", "2026-12-16"], "2026-12-16")).toEqual({
      current: 3,
      best: 3,
      activeDays: 3,
      todayDone: true,
    });
  });

  it("keeps yesterday's streak until today is over", () => {
    const s = summarizeStreak(["2026-12-14", "2026-12-15"], "2026-12-16");
    expect(s.current).toBe(2);
    expect(s.todayDone).toBe(false);
  });

  it("resets after a missed day but remembers the best run", () => {
    const s = summarizeStreak(["2026-11-01", "2026-11-02", "2026-11-03", "2026-12-13"], "2026-12-16");
    expect(s.current).toBe(0);
    expect(s.best).toBe(3);
  });

  it("ignores duplicates and days after today", () => {
    const s = summarizeStreak(["2026-12-16", "2026-12-16", "2026-12-17"], "2026-12-16");
    expect(s).toEqual({ current: 1, best: 1, activeDays: 1, todayDone: true });
  });

  it("is empty with no history", () => {
    expect(summarizeStreak([], "2026-12-16")).toEqual({ current: 0, best: 0, activeDays: 0, todayDone: false });
  });
});

describe("activity calendar", () => {
  it("maps XP to four levels; a finished challenge is at least level 2", () => {
    expect([0, 5, 10, 20, 29, 30].map(heatLevel)).toEqual([0, 1, 2, 3, 3, 4]);
  });

  it("builds Monday-first weeks ending with this week", () => {
    const weeks = buildHeatmap([{ day: "2026-12-15", xp: 30 }], "2026-12-16", 3);
    expect(weeks).toHaveLength(3);
    expect(weeks[0].monday).toBe("2026-11-30");
    expect(weeks[2].monday).toBe("2026-12-14");
    expect(weeks.every((w) => w.days.length === 7)).toBe(true);
    const last = weeks[2].days;
    expect(last[1]).toMatchObject({ day: "2026-12-15", level: 4, future: false });
    expect(last[3]).toMatchObject({ day: "2026-12-17", future: true });
  });

  it("labels each month once, on the week its first day falls in", () => {
    // First column is 26 Oct – 1 Nov, so it already belongs to November.
    const weeks = buildHeatmap([], "2026-12-16", 8);
    expect(weeks.map((w) => w.monthLabel).filter(Boolean)).toEqual(["Nov", "Dec"]);
    // A first column entirely inside a month gets that month's label.
    expect(buildHeatmap([], "2026-12-16", 10)[0].monthLabel).toBe("Oct");
  });

  it("marks this week's done and future days", () => {
    const week = currentWeek(["2026-12-14", "2026-12-16"], "2026-12-16");
    expect(week.map((d) => [d.done, d.future])).toEqual([
      [true, false],
      [false, false],
      [true, false],
      [false, true],
      [false, true],
      [false, true],
      [false, true],
    ]);
  });
});
