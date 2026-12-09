import { describe, expect, it } from "vitest";
import {
  GRAMMAR_TOPICS,
  allGrammarTopicParams,
  getGrammarTopic,
  grammarTopicPath,
  splitBold,
} from "@/lib/public/grammar";

const allText = (t: (typeof GRAMMAR_TOPICS)[number]) =>
  t.sections.flatMap((s) => [
    ...s.body,
    ...(s.table ? s.table.rows.flat() : []),
    ...(s.examples ?? []).map((e) => e.de),
  ]);

describe("grammar guide", () => {
  it("has unique slugs and a path per topic", () => {
    const slugs = GRAMMAR_TOPICS.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(allGrammarTopicParams()).toEqual(slugs.map((topic) => ({ topic })));
    expect(grammarTopicPath("dativ")).toBe("/grammar/dativ");
  });

  it("gives every topic sections and five answerable questions", () => {
    for (const t of GRAMMAR_TOPICS) {
      expect(t.sections.length).toBeGreaterThan(0);
      expect(t.questions).toHaveLength(5);
      for (const q of t.questions) {
        expect(q.options.length).toBeGreaterThanOrEqual(3);
        expect(q.options.length).toBeLessThanOrEqual(4);
        expect(new Set(q.options).size).toBe(q.options.length);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(q.options.length);
        expect(q.explanation.length).toBeGreaterThan(10);
      }
    }
  });

  it("keeps table rows the same width as their header", () => {
    for (const t of GRAMMAR_TOPICS) {
      for (const s of t.sections) {
        for (const row of s.table?.rows ?? []) expect(row).toHaveLength(s.table!.head.length);
      }
    }
  });

  it("closes every bold marker", () => {
    for (const t of GRAMMAR_TOPICS) {
      for (const text of allText(t)) expect(splitBold(text).length % 2).toBe(1);
    }
  });

  it("finds a topic and the one after it", () => {
    const first = getGrammarTopic(GRAMMAR_TOPICS[0].slug);
    expect(first?.next?.slug).toBe(GRAMMAR_TOPICS[1].slug);
    expect(getGrammarTopic(GRAMMAR_TOPICS[GRAMMAR_TOPICS.length - 1].slug)?.next).toBeNull();
    expect(getGrammarTopic("nope")).toBeNull();
  });
});
