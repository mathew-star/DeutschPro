import { describe, expect, it } from "vitest";
import {
  ARTICLES,
  CHALLENGE_SIZE,
  bestStreak,
  currentStreak,
  DAILY_WORDS,
  dailyChallenge,
  dayKey,
  dayNumber,
  dueReviewLists,
  emptyProgress,
  listName,
  parseProgress,
  previousDayKey,
  shareDailyText,
  stepsDone,
  updateDay,
  wordOfTheDay,
  type DailyProgress,
} from "@/lib/public/daily";
import { reviewKey, serializeReviewStates } from "@/lib/public/review-schedule";

const withScores = (...keys: string[]): DailyProgress =>
  keys.reduce((p, k) => updateDay(p, k, { score: 3 }), emptyProgress());

describe("daily words", () => {
  it("have a valid article, a capitalised noun and an example", () => {
    for (const w of DAILY_WORDS) {
      expect(ARTICLES).toContain(w.article);
      expect(w.noun[0]).toBe(w.noun[0].toUpperCase());
      expect(w.sentenceDe.length).toBeGreaterThan(5);
      expect(w.sentenceEn.length).toBeGreaterThan(5);
    }
  });

  it("has no duplicate nouns", () => {
    const nouns = DAILY_WORDS.map((w) => w.noun);
    expect(new Set(nouns).size).toBe(nouns.length);
  });

  it("goes through every word before repeating", () => {
    const start = dayNumber("2026-12-09");
    const seen = new Set<string>();
    for (let i = 0; i < DAILY_WORDS.length; i++) {
      const key = new Date((start + i) * 86400000).toISOString().slice(0, 10);
      seen.add(wordOfTheDay(key).noun);
    }
    expect(seen.size).toBe(DAILY_WORDS.length);
  });
});

describe("dates", () => {
  it("uses the local calendar day", () => {
    expect(dayKey(new Date(2026, 11, 9, 23, 59))).toBe("2026-12-09");
  });

  it("steps back across months and years", () => {
    expect(previousDayKey("2026-03-01")).toBe("2026-02-28");
    expect(previousDayKey("2027-01-01")).toBe("2026-12-31");
  });
});

describe("daily challenge", () => {
  it("is the same for everyone on a day and changes the next day", () => {
    const a = dailyChallenge("2026-12-09");
    expect(dailyChallenge("2026-12-09")).toEqual(a);
    expect(dailyChallenge("2026-12-10")).not.toEqual(a);
  });

  it("has three article questions, one meaning and one grammar question with valid answers", () => {
    for (const key of ["2026-01-01", "2026-06-15", "2026-12-09", "2027-02-28"]) {
      const qs = dailyChallenge(key);
      expect(qs).toHaveLength(CHALLENGE_SIZE);
      expect(qs.map((q) => q.kind)).toEqual(["article", "article", "article", "meaning", "grammar"]);
      for (const q of qs) {
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(q.options.length);
        expect(new Set(q.options).size).toBe(q.options.length);
      }
      const nouns = qs.slice(0, 3).map((q) => q.prompt);
      expect(new Set(nouns).size).toBe(3);
    }
  });

  it("never asks about the word of the day in the article questions", () => {
    const key = "2026-12-09";
    const word = wordOfTheDay(key);
    expect(dailyChallenge(key).slice(0, 3).map((q) => q.prompt)).not.toContain(`___ ${word.noun}`);
  });

  const wordsOf = (key: string, round = 0) =>
    dailyChallenge(key, round)
      .slice(0, 4)
      .map((q) => q.prompt.replace(/^___ /, "").replace(/^What does „\S+ (.+)“ mean\?$/, "$1"));

  it("doesn't repeat a word on the next two weeks of days", () => {
    const start = dayNumber("2026-12-01");
    for (let d = 0; d < 60; d++) {
      const day = (n: number) => new Date((start + n) * 86_400_000).toISOString().slice(0, 10);
      const seen = new Set<string>();
      // Days that share a cycle never repeat a word; check a full cycle window.
      for (let i = 0; i < 16; i++) {
        const key = day(d + i);
        const perCycle = Math.floor(DAILY_WORDS.length / 4);
        if (Math.floor((start + d + i) / perCycle) !== Math.floor((start + d) / perCycle)) break;
        for (const w of wordsOf(key)) {
          expect(seen.has(w)).toBe(false);
          seen.add(w);
        }
      }
    }
  });

  it("gives new questions on each practice round, while round 0 stays the shared one", () => {
    const key = "2026-12-18";
    expect(dailyChallenge(key, 0)).toEqual(dailyChallenge(key));
    expect(dailyChallenge(key, 2)).toEqual(dailyChallenge(key, 2));
    const seen = new Set<string>();
    const grammar = new Set<string>();
    for (let round = 0; round < 10; round++) {
      const qs = dailyChallenge(key, round);
      expect(qs.map((q) => q.kind)).toEqual(["article", "article", "article", "meaning", "grammar"]);
      for (const q of qs) {
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(q.options.length);
        expect(new Set(q.options).size).toBe(q.options.length);
      }
      for (const w of wordsOf(key, round)) {
        expect(seen.has(w)).toBe(false);
        seen.add(w);
      }
      expect(grammar.has(qs[4].prompt + qs[4].options.join())).toBe(false);
      grammar.add(qs[4].prompt + qs[4].options.join());
    }
  });

  it("keeps working after every word has been practised in a day", () => {
    for (let round = 0; round < 40; round++) expect(dailyChallenge("2026-12-18", round)).toHaveLength(CHALLENGE_SIZE);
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
