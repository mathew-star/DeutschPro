import { describe, expect, it } from "vitest";
import { GRAMMAR_TOPICS, getGrammarTopic } from "@/lib/public/grammar";
import { GRAMMAR_TRANSLATIONS, topicTranslations } from "@/lib/public/grammar-lang";
import { GRAMMAR_UI } from "@/lib/public/grammar-ui";
import { SITE_LANGS, isSiteLang } from "@/lib/public/site-langs";
import { HERO_COPY } from "@/components/landing/hero-copy";

const FIRST_SIX = ["der-die-das", "akkusativ", "dativ", "two-way-prepositions", "modal-verbs", "perfekt"];

// Letters that only appear when the text is really written in that language.
const LETTERS = {
  ml: /[\u0D00-\u0D7F]/,
  tr: /[çğıöşüÇĞİÖŞÜ]/,
  bs: /[čćđšžČĆĐŠŽ]/,
} as const;

describe.each(["ml", "tr", "bs"] as const)("%s grammar explanations", (lang) => {
  const data = GRAMMAR_TRANSLATIONS[lang];
  const slugs = Object.keys(data);

  it("covers the first six topics and only real topics", () => {
    for (const slug of FIRST_SIX) expect(slugs).toContain(slug);
    for (const slug of slugs) expect(getGrammarTopic(slug), slug).not.toBeNull();
  });

  it.each(slugs)("%s matches its English topic part for part", (slug) => {
    const en = getGrammarTopic(slug)!.topic;
    const tr = data[slug];
    expect(tr.sections).toHaveLength(en.sections.length);
    expect(tr.explanations).toHaveLength(en.questions.length);
    en.sections.forEach((s, i) => {
      const t = tr.sections[i];
      expect(t.examples?.length ?? 0, `${slug} section ${i} examples`).toBe(s.examples?.length ?? 0);
      expect(Boolean(t.tip), `${slug} section ${i} tip`).toBe(Boolean(s.tip));
      expect(t.body.length, `${slug} section ${i} body`).toBeGreaterThan(0);
    });
  });

  it.each(slugs)("%s is written in the language with balanced bold markers", (slug) => {
    const tr = data[slug];
    const texts = [
      ...tr.sections.flatMap((s) => [s.heading, ...s.body, ...(s.examples ?? []), ...(s.tip ? [s.tip] : [])]),
      ...tr.explanations,
    ];
    for (const text of texts) {
      expect(text.trim().length).toBeGreaterThan(0);
      expect((text.match(/\*\*/g) ?? []).length % 2, text).toBe(0);
    }
    const prose = tr.sections.flatMap((s) => s.body).join(" ") + tr.explanations.join(" ");
    expect(LETTERS[lang].test(prose)).toBe(true);
  });
});

describe("topicTranslations", () => {
  it("offers every language for a translated topic and keeps the quiz answers", () => {
    const en = getGrammarTopic("dativ")!.topic;
    const all = topicTranslations(en);
    expect(Object.keys(all).sort()).toEqual(["bs", "ml", "tr"]);
    for (const t of Object.values(all)) {
      expect(t!.questions.map((q) => [q.prompt, q.options, q.answer])).toEqual(
        en.questions.map((q) => [q.prompt, q.options, q.answer]),
      );
    }
  });

  it("offers all three languages for every grammar topic", () => {
    for (const t of GRAMMAR_TOPICS) {
      expect(Object.keys(topicTranslations(t)).sort(), t.slug).toEqual(["bs", "ml", "tr"]);
    }
  });
});

describe("site language strings", () => {
  it("has interface strings and a homepage hero for every language", () => {
    for (const { value } of SITE_LANGS) {
      expect(GRAMMAR_UI[value].score).toHaveLength(4);
      expect(GRAMMAR_UI[value].answered(2, 5)).toMatch(/2/);
      if (value !== "en") {
        expect(HERO_COPY[value].badgeHref).toBe(`/grammar/der-die-das/${value}`);
        expect(HERO_COPY[value].allProfessions(20)).toMatch(/20/);
      }
    }
  });

  it("recognises only the supported languages", () => {
    expect(isSiteLang("tr")).toBe(true);
    expect(isSiteLang("de")).toBe(false);
    expect(isSiteLang(null)).toBe(false);
  });
});
