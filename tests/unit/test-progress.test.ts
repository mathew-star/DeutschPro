import { describe, expect, it } from "vitest";
import { parseSavedProgress, progressKey } from "@/lib/stores/test-progress";

const ids = ["q1", "q2", "q3"];
const saved = (data: Record<string, unknown>) => JSON.stringify({ v: 1, ...data });

describe("parseSavedProgress", () => {
  it("restores answers, cursor and start time after a refresh", () => {
    const raw = saved({ currentIndex: 2, answers: { q1: 0, q2: 3, q3: null }, startedAt: 1700 });
    expect(parseSavedProgress(raw, ids)).toEqual({
      currentIndex: 2,
      answers: { q1: 0, q2: 3, q3: null },
      startedAt: 1700,
    });
  });

  it("drops unknown questions and fills missing ones as unanswered", () => {
    const raw = saved({ currentIndex: 0, answers: { q1: 1, other: 2 }, startedAt: 5 });
    expect(parseSavedProgress(raw, ids)?.answers).toEqual({ q1: 1, q2: null, q3: null });
  });

  it("clamps the cursor into the question range", () => {
    const raw = saved({ currentIndex: 9, answers: {}, startedAt: 5 });
    expect(parseSavedProgress(raw, ids)?.currentIndex).toBe(2);
  });

  it.each([
    ["missing", null],
    ["not JSON", "{oops"],
    ["wrong version", JSON.stringify({ v: 2, currentIndex: 0, answers: {}, startedAt: 5 })],
    ["out-of-range option", saved({ currentIndex: 0, answers: { q1: 7 }, startedAt: 5 })],
    ["negative cursor", saved({ currentIndex: -1, answers: {}, startedAt: 5 })],
  ])("rejects %s data", (_label, raw) => {
    expect(parseSavedProgress(raw, ids)).toBeNull();
  });

  it("returns null when the session has no questions", () => {
    expect(parseSavedProgress(saved({ currentIndex: 0, answers: {}, startedAt: 5 }), [])).toBeNull();
  });

  it("keys storage by session token", () => {
    expect(progressKey("abc")).toBe("deutschpro:test-progress:abc");
  });
});
