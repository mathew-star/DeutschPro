import { describe, expect, it } from "vitest";
import { dayMonthYear, longDate, monthName, monthYear, weekdayName, weekdayOfKey } from "@/lib/public/date-names";

describe("date names", () => {
  it("knows Monday is 0", () => {
    expect(weekdayOfKey("2026-12-21")).toBe(0);
    expect(weekdayOfKey("2026-12-20")).toBe(6);
  });

  it("names months and days in every language", () => {
    expect(monthName(11, "bs")).toBe("decembar");
    expect(weekdayName(2, "tr")).toBe("Çarşamba");
  });

  it("matches the old English format", () => {
    expect(longDate("2026-12-20", "en")).toBe("Sunday 20 December");
    expect(longDate("2026-12-20", "bs")).toBe("nedjelja, 20. decembar");
  });

  it("writes month-year and full dates in each language's order", () => {
    const d = new Date(2026, 11, 20, 12);
    expect(monthYear(d, "tr")).toBe("Aralık 2026");
    expect(dayMonthYear(d, "en")).toBe("20 December 2026");
    expect(dayMonthYear(d, "bs")).toBe("20. decembar 2026.");
    expect(dayMonthYear(d, "ml")).toBe(`${monthName(11, "ml")} 20, 2026`);
  });
});
