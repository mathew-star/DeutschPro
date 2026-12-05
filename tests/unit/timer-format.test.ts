import { describe, expect, it } from "vitest";
import { formatTimer } from "@/components/test/timer-bar";

describe("formatTimer", () => {
  it("rounds up so it agrees with the per-question ring", () => {
    // Regression: the ring showed 27 while the text showed 0:26.
    expect(formatTimer(26.4)).toBe("0:27");
    expect(formatTimer(26.4)).toBe(`0:${Math.ceil(26.4)}`);
  });

  it("starts at the full allotted time", () => {
    expect(formatTimer(900)).toBe("15:00");
    expect(formatTimer(899.75)).toBe("15:00");
  });

  it("reads 0:00 once time has run out", () => {
    expect(formatTimer(0)).toBe("0:00");
    expect(formatTimer(-3)).toBe("0:00");
  });

  it("pads seconds", () => {
    expect(formatTimer(65)).toBe("1:05");
  });
});
