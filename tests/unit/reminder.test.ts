import { describe, expect, it } from "vitest";
import {
  dailyReminderIcs,
  googleCalendarUrl,
  localDateKey,
  parseReminderDate,
  parseReminderTime,
  reminderIcsPath,
} from "@/lib/public/reminder";

const url = "https://www.wortschicht.com/today";

describe("parseReminderTime", () => {
  it("reads 24-hour times", () => {
    expect(parseReminderTime("08:00")).toEqual([8, 0]);
    expect(parseReminderTime("7:30")).toEqual([7, 30]);
    expect(parseReminderTime("23:59")).toEqual([23, 59]);
  });
  it("rejects anything else", () => {
    for (const bad of ["", "24:00", "12:60", "8", "8:5", "ab:cd", null, undefined, "08:00\nX"]) {
      expect(parseReminderTime(bad)).toBeNull();
    }
  });
});

describe("parseReminderDate", () => {
  it("accepts real dates only", () => {
    expect(parseReminderDate("20261219")).toBe("20261219");
    expect(parseReminderDate("20280229")).toBe("20280229");
    expect(parseReminderDate("20270229")).toBeNull();
    expect(parseReminderDate("20261340")).toBeNull();
    expect(parseReminderDate("2026-12-19")).toBeNull();
  });
});

describe("localDateKey", () => {
  it("uses the local calendar day", () => {
    expect(localDateKey(new Date(2026, 0, 5, 23, 30))).toBe("20260105");
  });
});

describe("dailyReminderIcs", () => {
  const ics = dailyReminderIcs({ time: [8, 0], date: "20261219", url, now: new Date("2026-12-18T12:00:00Z") });
  const unfolded = ics.replace(/\r\n /g, "");

  it("is a daily repeating event at the chosen local time", () => {
    expect(unfolded).toContain("DTSTART:20261219T080000\r\n");
    expect(unfolded).toContain("RRULE:FREQ=DAILY\r\n");
    expect(unfolded).toContain("DTSTAMP:20261218T120000Z\r\n");
    expect(unfolded).toContain("UID:daily-reminder-0800@wortschicht.com\r\n");
    expect(unfolded).toContain("TRIGGER:PT0M");
    expect(unfolded).toContain(`URL:${url}`);
    expect(unfolded).toMatch(/^BEGIN:VCALENDAR\r\n[\s\S]*END:VCALENDAR\r\n$/);
  });

  it("escapes text and folds long lines at 75 bytes", () => {
    expect(unfolded).toContain("DESCRIPTION:Keep your streak going: today's word and 5 quick questions.\\nhttps://");
    for (const line of ics.split("\r\n")) {
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    }
  });

  it("uses CRLF line endings only", () => {
    expect(ics.replace(/\r\n/g, "")).not.toMatch(/[\r\n]/);
  });
});

describe("googleCalendarUrl", () => {
  it("adds a 10-minute event that repeats daily", () => {
    const link = new URL(googleCalendarUrl({ time: [20, 15], date: "20261219", url }));
    expect(link.hostname).toBe("calendar.google.com");
    expect(link.searchParams.get("action")).toBe("TEMPLATE");
    expect(link.searchParams.get("dates")).toBe("20261219T201500/20261219T202500");
    expect(link.searchParams.get("recur")).toBe("RRULE:FREQ=DAILY");
    expect(link.searchParams.get("details")).toContain(url);
  });
  it("doesn't cross midnight", () => {
    const link = new URL(googleCalendarUrl({ time: [23, 55], date: "20261219", url }));
    expect(link.searchParams.get("dates")).toBe("20261219T235500/20261219T235900");
  });
});

describe("reminderIcsPath", () => {
  it("encodes the time", () => {
    expect(reminderIcsPath("08:00", "20261219")).toBe("/api/reminder?time=08%3A00&date=20261219");
  });
});
