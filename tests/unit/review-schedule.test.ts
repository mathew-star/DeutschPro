import { describe, expect, it } from "vitest";
import {
  MAX_BOX,
  buildDeck,
  grade,
  parseReviewStates,
  reviewKey,
  serializeReviewStates,
  summarize,
} from "@/lib/public/review-schedule";

const DAY = 24 * 60 * 60 * 1000;
const NOW = 1_800_000_000_000;
const items = ["a", "b", "c", "d"].map((id) => ({ id }));

describe("grade", () => {
  it("moves a new word to box 1, due tomorrow, when known", () => {
    expect(grade(undefined, true, NOW)).toEqual({ box: 1, due: NOW + DAY });
  });

  it("spaces reviews further out each time", () => {
    expect(grade({ box: 1, due: 0 }, true, NOW)).toEqual({ box: 2, due: NOW + 3 * DAY });
    expect(grade({ box: 4, due: 0 }, true, NOW)).toEqual({ box: 5, due: NOW + 30 * DAY });
  });

  it("never goes past the last box", () => {
    expect(grade({ box: MAX_BOX, due: 0 }, true, NOW).box).toBe(MAX_BOX);
  });

  it("sends a forgotten word back to box 0, due now", () => {
    expect(grade({ box: 4, due: 0 }, false, NOW)).toEqual({ box: 0, due: NOW });
  });
});

describe("buildDeck", () => {
  it("puts due reviews first (lowest box first), then new words, and skips words not yet due", () => {
    const states = {
      a: { box: 2, due: NOW - DAY },
      b: { box: 3, due: NOW + DAY }, // not due
      c: { box: 0, due: NOW },
    };
    expect(buildDeck(items, states, NOW, 10).map((i) => i.id)).toEqual(["c", "a", "d"]);
  });

  it("respects the limit", () => {
    expect(buildDeck(items, {}, NOW, 2).map((i) => i.id)).toEqual(["a", "b"]);
  });

  it("is empty when everything is scheduled later", () => {
    const later = { box: 1, due: NOW + DAY };
    expect(buildDeck(items, { a: later, b: later, c: later, d: later }, NOW, 10)).toEqual([]);
  });
});

describe("summarize", () => {
  it("counts due, learned and seen words, ignoring ids not in the list", () => {
    const states = {
      a: { box: 3, due: NOW + DAY },
      b: { box: 0, due: NOW },
      zzz: { box: 5, due: 0 },
    };
    expect(summarize(["a", "b", "c"], states, NOW)).toEqual({ due: 1, learned: 1, seen: 2, total: 3 });
  });
});

describe("storage format", () => {
  it("round-trips saved progress", () => {
    const cards = { a: { box: 2, due: NOW } };
    expect(parseReviewStates(serializeReviewStates(cards))).toEqual(cards);
  });

  it.each([
    ["missing", null],
    ["not JSON", "{oops"],
    ["wrong version", JSON.stringify({ v: 2, cards: {} })],
    ["box out of range", JSON.stringify({ v: 1, cards: { a: { box: 9, due: 0 } } })],
  ])("treats %s data as no progress", (_label, raw) => {
    expect(parseReviewStates(raw)).toEqual({});
  });

  it("keys progress by scope", () => {
    expect(reviewKey("nurse")).toBe("deutschpro:review:nurse");
  });
});
