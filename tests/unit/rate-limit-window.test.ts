import { describe, expect, it } from "vitest";
import { evaluateWindow } from "@/lib/security/rate-limit-window";

const rule = { limit: 3, windowSec: 60 };
const start = new Date("2026-01-01T00:00:00Z");

describe("evaluateWindow", () => {
  it("allows requests up to the limit", () => {
    const r = evaluateWindow(3, start, rule, new Date(start.getTime() + 10_000));
    expect(r.ok).toBe(true);
    expect(r.remaining).toBe(0);
  });

  it("blocks over the limit with a Retry-After until the window resets", () => {
    const r = evaluateWindow(4, start, rule, new Date(start.getTime() + 15_000));
    expect(r.ok).toBe(false);
    expect(r.retryAfterSec).toBe(45);
    expect(r.resetAt.toISOString()).toBe("2026-01-01T00:01:00.000Z");
  });

  it("never reports a Retry-After below 1 second", () => {
    const r = evaluateWindow(9, start, rule, new Date(start.getTime() + 120_000));
    expect(r.retryAfterSec).toBe(1);
  });
});
