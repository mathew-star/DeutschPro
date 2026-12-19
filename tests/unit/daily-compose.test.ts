import { describe, expect, it } from "vitest";
import {
  AUTHORED_PER_DAY,
  composeDailySet,
  freshest,
  itemKey,
  parseNoun,
  seededRandom,
  usageDistances,
  type AuthoredCandidate,
  type ComposedSet,
  type GrammarCandidate,
  type WordCandidate,
} from "@/lib/daily/compose";
import { addDays, dayNumber } from "@/lib/daily/day";
import { ARTICLES } from "@/lib/daily/schemas";

const uuid = (prefix: string, i: number) => `${prefix}${String(i).padStart(7, "0")}-0000-4000-8000-000000000000`;

function words(n: number): WordCandidate[] {
  return Array.from({ length: n }, (_, i) => ({
    id: uuid("a", i),
    article: ARTICLES[i % 3],
    noun: `Wort${i}`,
    en: `word ${i}`,
    sentenceDe: `Satz ${i}.`,
    sentenceEn: `Sentence ${i}.`,
    ipa: null,
  }));
}

function authored(n: number, trackSpecific = true, scheduledFor: string | null = null): AuthoredCandidate[] {
  return Array.from({ length: n }, (_, i) => ({
    id: uuid(trackSpecific ? "b" : "c", i),
    kind: "situation",
    prompt: `Frage ${i}`,
    hint: null,
    options: ["A", "B", "C"],
    correctIndex: 1,
    explanation: "Weil.",
    scheduledFor,
    trackSpecific,
  }));
}

function grammar(n: number): GrammarCandidate[] {
  return Array.from({ length: n }, (_, i) => ({
    id: uuid("d", i),
    prompt: `Grammatik ${i}`,
    options: ["x", "y"],
    correctIndex: 0,
    explanation: "So.",
    lessonSlug: "dativ",
    lessonTitle: "Dativ",
  }));
}

/** Builds `days` consecutive sets the way the service does: each sees all earlier ones. */
function simulate(
  start: string,
  days: number,
  pools: { words: WordCandidate[]; authored: AuthoredCandidate[]; grammar: GrammarCandidate[] }
): ComposedSet[] {
  const history: { day: number; itemKeys: string[] }[] = [];
  const out: ComposedSet[] = [];
  const rand = seededRandom(42);
  for (let i = 0; i < days; i++) {
    const day = addDays(start, i);
    const set = composeDailySet({ day, ...pools, distance: usageDistances(dayNumber(day), history) }, rand);
    history.push({ day: dayNumber(day), itemKeys: set.itemKeys });
    out.push(set);
  }
  return out;
}

describe("parseNoun", () => {
  it("splits the article from nouns", () => {
    expect(parseNoun("die Spritze")).toEqual({ article: "die", noun: "Spritze" });
    expect(parseNoun("die Erste Hilfe")).toEqual({ article: "die", noun: "Erste Hilfe" });
  });

  it("rejects verbs, phrases and double articles", () => {
    expect(parseNoun("planen")).toBeNull();
    expect(parseNoun("der/die Patient")).toBeNull();
    expect(parseNoun("Bitte machen Sie den Oberkörper frei")).toBeNull();
    expect(parseNoun("das ist gut so")).toBeNull();
  });
});

describe("freshest", () => {
  it("prefers never-used items, then the least recently used", () => {
    const distance = new Map([
      ["a", 1],
      ["b", 30],
    ]);
    const picked = freshest(["a", "b", "c"], (x) => x, distance, 2, seededRandom(1));
    expect(picked).toEqual(["c", "b"]);
  });
});

describe("composeDailySet", () => {
  const pools = { words: words(40), authored: authored(6), grammar: grammar(10) };

  it("builds a word of the day and five questions in a fixed mix", () => {
    const set = composeDailySet({ day: "2026-12-16", ...pools, distance: new Map() }, seededRandom(7));
    expect(set.word).not.toBeNull();
    expect(set.questions).toHaveLength(5);
    const kinds = set.questions.map((q) => q.kind);
    expect(kinds.filter((k) => k === "authored")).toHaveLength(AUTHORED_PER_DAY);
    expect(kinds.filter((k) => k === "grammar")).toHaveLength(1);
    expect(kinds.filter((k) => k === "meaning")).toHaveLength(1);
    expect(kinds.filter((k) => k === "article")).toHaveLength(1);
  });

  it("never asks about the word of the day", () => {
    const set = composeDailySet({ day: "2026-12-16", ...pools, distance: new Map() }, seededRandom(3));
    const wordVocabKey = itemKey.vocab(set.word!.vocabItemId);
    expect(set.questions.map((q) => q.key)).not.toContain(wordVocabKey);
  });

  it("puts every correct answer inside the options", () => {
    for (const set of simulate("2026-01-01", 30, pools)) {
      for (const q of set.questions) {
        expect(q.correctIndex).toBeLessThan(q.options.length);
        expect(new Set(q.options).size).toBe(q.options.length);
      }
    }
  });

  it("never repeats an item on consecutive days", () => {
    const sets = simulate("2026-01-01", 120, pools);
    for (let i = 1; i < sets.length; i++) {
      const yesterday = new Set(sets[i - 1].itemKeys);
      expect(sets[i].itemKeys.filter((k) => yesterday.has(k))).toEqual([]);
    }
  });

  it("does not reuse a word of the day until the whole pool has been used", () => {
    const sets = simulate("2026-01-01", 40, pools);
    const shown = sets.map((s) => s.word!.vocabItemId);
    expect(new Set(shown).size).toBe(40);
  });

  it("rotates a small admin pool evenly", () => {
    const sets = simulate("2026-01-01", 30, { ...pools, authored: authored(6) });
    const counts = new Map<string, number>();
    for (const set of sets) for (const k of set.itemKeys.filter((k) => k.startsWith("q:"))) counts.set(k, (counts.get(k) ?? 0) + 1);
    // 6 questions at 2 a day for 30 days → each exactly 10 times.
    expect([...counts.values()]).toEqual(Array(6).fill(10));
  });

  it("prefers questions written for the profession over General ones", () => {
    const mixed = [...authored(2, true), ...authored(5, false)];
    const set = composeDailySet({ day: "2026-12-16", ...pools, authored: mixed, distance: new Map() }, seededRandom(9));
    const keys = set.questions.filter((q) => q.kind === "authored").map((q) => q.key);
    expect(keys.sort()).toEqual(mixed.slice(0, 2).map((q) => itemKey.authored(q.id)).sort());
  });

  it("shows questions pinned to a day on that day only", () => {
    const pinned = authored(1, false, "2026-12-24").map((q) => ({ ...q, id: uuid("e", 0) }));
    const all = [...pools.authored, ...pinned];
    const christmas = composeDailySet({ day: "2026-12-24", ...pools, authored: all, distance: new Map() }, seededRandom(1));
    const other = composeDailySet({ day: "2026-12-23", ...pools, authored: all, distance: new Map() }, seededRandom(1));
    expect(christmas.itemKeys).toContain(itemKey.authored(pinned[0].id));
    expect(other.itemKeys).not.toContain(itemKey.authored(pinned[0].id));
  });

  it("avoids items used by sets already prepared for later days", () => {
    const first = composeDailySet({ day: "2026-12-20", ...pools, distance: new Map() }, seededRandom(5));
    const distance = usageDistances(dayNumber("2026-12-19"), [{ day: dayNumber("2026-12-20"), itemKeys: first.itemKeys }]);
    const before = composeDailySet({ day: "2026-12-19", ...pools, distance }, seededRandom(5));
    expect(before.itemKeys.filter((k) => first.itemKeys.includes(k))).toEqual([]);
  });

  it("fills the day from other pools when vocabulary is short", () => {
    const set = composeDailySet(
      { day: "2026-12-16", words: words(2), authored: authored(6), grammar: grammar(6), distance: new Map() },
      seededRandom(2)
    );
    expect(set.questions).toHaveLength(5);
  });

  it("returns an empty set rather than failing when every pool is empty", () => {
    const set = composeDailySet({ day: "2026-12-16", words: [], authored: [], grammar: [], distance: new Map() }, seededRandom(2));
    expect(set).toEqual({ word: null, questions: [], itemKeys: [] });
  });
});

describe("usageDistances", () => {
  it("keeps the nearest use in either direction and skips the day itself", () => {
    const d = usageDistances(100, [
      { day: 90, itemKeys: ["x"] },
      { day: 103, itemKeys: ["x", "y"] },
      { day: 100, itemKeys: ["z"] },
    ]);
    expect(d.get("x")).toBe(3);
    expect(d.get("y")).toBe(3);
    expect(d.has("z")).toBe(false);
  });
});
