import { describe, expect, it } from "vitest";
import { getGrammarTopic, splitBold } from "@/lib/public/grammar";
import { GRAMMAR_ML, hasMalayalam, malayalamTopic } from "@/lib/public/grammar-ml";

const slugs = Object.keys(GRAMMAR_ML);
const malayalamScript = /[\u0D00-\u0D7F]/;

describe("Malayalam grammar explanations", () => {
  it("covers the first six topics", () => {
    for (const slug of ["der-die-das", "akkusativ", "dativ", "two-way-prepositions", "modal-verbs", "perfekt"]) {
      expect(hasMalayalam(slug)).toBe(true);
    }
  });

  it.each(slugs)("%s matches its English topic part for part", (slug) => {
    const found = getGrammarTopic(slug);
    expect(found).not.toBeNull();
    const en = found!.topic;
    const ml = GRAMMAR_ML[slug];

    expect(ml.sections).toHaveLength(en.sections.length);
    expect(ml.explanations).toHaveLength(en.questions.length);
    en.sections.forEach((s, i) => {
      const m = ml.sections[i];
      expect(m.examples?.length ?? 0, `${slug} section ${i} examples`).toBe(s.examples?.length ?? 0);
      expect(Boolean(m.tip), `${slug} section ${i} tip`).toBe(Boolean(s.tip));
      expect(m.body.length, `${slug} section ${i} body`).toBeGreaterThan(0);
    });
  });

  it.each(slugs)("%s is written in Malayalam with balanced bold markers", (slug) => {
    const ml = GRAMMAR_ML[slug];
    const texts = [
      ...ml.sections.flatMap((s) => [s.heading, ...s.body, ...(s.examples ?? []), ...(s.tip ? [s.tip] : [])]),
      ...ml.explanations,
    ];
    for (const text of texts) {
      expect(text.trim().length).toBeGreaterThan(0);
      expect((text.match(/\*\*/g) ?? []).length % 2, text).toBe(0);
    }
    const withScript = texts.filter((t) => malayalamScript.test(t)).length;
    expect(withScript / texts.length).toBeGreaterThan(0.8);
  });

  it("keeps the German parts and answers of the quiz", () => {
    const en = getGrammarTopic("two-way-prepositions")!.topic;
    const ml = malayalamTopic(en)!;
    expect(ml.questions.map((q) => [q.prompt, q.options, q.answer])).toEqual(
      en.questions.map((q) => [q.prompt, q.options, q.answer]),
    );
    expect(ml.sections[0].table).toEqual(en.sections[0].table);
    expect(ml.sections[1].examples?.map((e) => e.de)).toEqual(en.sections[1].examples?.map((e) => e.de));
    expect(splitBold(ml.sections[0].body[1]).join("")).toContain("Akkusativ");
    expect(ml.questions[0].explanation).not.toBe(en.questions[0].explanation);
  });

  it("returns null for a topic without Malayalam", () => {
    const en = getGrammarTopic("praeteritum-basics")!.topic;
    expect(hasMalayalam(en.slug)).toBe(false);
    expect(malayalamTopic(en)).toBeNull();
  });
});
