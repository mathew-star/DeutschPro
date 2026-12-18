import { describe, expect, it } from "vitest";
import {
  bestStreak,
  currentStreak,
  dayKey,
  dueReviewLists,
  emptyProgress,
  listName,
  localDaysForImport,
  parseProgress,
  previousDayKey,
  shareDailyText,
  stepsDone,
  updateDay,
  type DailyProgress,
} from "@/lib/public/daily";
import { reviewKey, serializeReviewStates } from "@/lib/public/review-schedule";

const withScores = (...keys: string[]): DailyProgress =>
  keys.reduce((p, k) => updateDay(p, k, { score: 3 }), emptyProgress());

describe("dates", () => {
  it("uses the local calendar day", () => {
    expect(dayKey(new Date(2026, 11, 9, 23, 59))).toBe("2026-12-09");
  });

  it("steps back across months and years", () => {
    expect(previousDayKey("2026-03-01")).toBe("2026-02-28");
    expect(previousDayKey("2027-01-01")).toBe("2026-12-31");
  });
});

describe("import after sign-in", () => {
  it("sends only finished days from the last 60 days, never the future", () => {
    let p = withScores("2026-09-01", "2026-12-01", "2026-12-16", "2026-12-17");
    p = updateDay(p, "2026-12-15", { word: true });
    expect(localDaysForImport(p, "2026-12-16")).toEqual([
      { day: "2026-12-01", score: 3 },
      { day: "2026-12-16", score: 3 },
    ]);
  });
});

describe("streaks", () => {
  it("counts days in a row ending today", () => {
    expect(currentStreak(withScores("2026-12-07", "2026-12-08", "2026-12-09"), "2026-12-09")).toBe(3);
  });

  it("keeps yesterday's streak until today is over", () => {
    expect(currentStreak(withScores("2026-12-07", "2026-12-08"), "2026-12-09")).toBe(2);
  });

  it("resets after a missed day", () => {
    expect(currentStreak(withScores("2026-12-06", "2026-12-07"), "2026-12-09")).toBe(0);
  });

  it("does not count a day with only the word of the day", () => {
    const p = updateDay(withScores("2026-12-08"), "2026-12-09", { word: true });
    expect(currentStreak(p, "2026-12-09")).toBe(1);
    expect(stepsDone(p.days["2026-12-09"])).toBe(1);
  });

  it("remembers the best run", () => {
    expect(bestStreak(withScores("2026-11-01", "2026-11-02", "2026-11-03", "2026-12-08", "2026-12-09"))).toBe(3);
  });

  it("merges updates for the same day", () => {
    let p = updateDay(emptyProgress(), "2026-12-09", { word: true });
    p = updateDay(p, "2026-12-09", { score: 5 });
    p = updateDay(p, "2026-12-09", { review: true });
    expect(p.days["2026-12-09"]).toEqual({ word: true, score: 5, review: true });
    expect(stepsDone(p.days["2026-12-09"])).toBe(3);
  });
});

describe("saved progress", () => {
  it("round-trips and ignores bad data", () => {
    const p = withScores("2026-12-09");
    expect(parseProgress(JSON.stringify(p))).toEqual(p);
    expect(parseProgress("not json")).toEqual(emptyProgress());
    expect(parseProgress(JSON.stringify({ v: 2, days: {} }))).toEqual(emptyProgress());
    expect(parseProgress(JSON.stringify({ v: 1, days: { yesterday: { score: 3 } } }))).toEqual(emptyProgress());
  });
});

describe("reviews due", () => {
  it("finds lists with due flashcards, most due first", () => {
    const now = 1_000_000;
    const entries: [string, string | null][] = [
      [reviewKey("/vocabulary/nurse"), serializeReviewStates({ a: { box: 1, due: now - 1 }, b: { box: 2, due: now + 5 } })],
      [reviewKey("/vocabulary/electrician"), serializeReviewStates({ c: { box: 0, due: now }, d: { box: 1, due: 10 } })],
      [reviewKey("/vocabulary/cook"), serializeReviewStates({ e: { box: 3, due: now + 99 } })],
      ["deutschpro:daily", "{}"],
      [reviewKey("not-a-path"), serializeReviewStates({ f: { box: 0, due: 0 } })],
    ];
    expect(dueReviewLists(entries, now)).toEqual([
      { href: "/vocabulary/electrician", due: 2 },
      { href: "/vocabulary/nurse", due: 1 },
    ]);
  });

  it("names lists from their path", () => {
    expect(listName("/vocabulary/nurse")).toBe("Nurse");
    expect(listName("/vocabulary/care-worker")).toBe("Care worker");
  });
});

it("share text mentions the score and the streak", () => {
  expect(shareDailyText(4, 3, "https://x/today")).toContain("4/5");
  expect(shareDailyText(4, 3, "https://x/today")).toContain("3-day streak");
  expect(shareDailyText(4, 1, "https://x/today")).not.toContain("streak");
});
