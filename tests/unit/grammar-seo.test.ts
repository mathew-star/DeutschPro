import { describe, expect, it } from "vitest";
import { GRAMMAR_TOPICS } from "@/lib/public/grammar";
import { GRAMMAR_TITLES, grammarTopicLangPath } from "@/lib/public/grammar-titles";
import { grammarTopicAlternates, grammarTopicMetadata, TRANSLATED_LANGS } from "@/lib/public/grammar-seo";
import { LANDING_ALTERNATES, landingMetadata } from "@/lib/public/landing-seo";
import { SITE_URL } from "@/lib/public/site-url";

describe("translated grammar pages for search", () => {
  it("has a translated title for every topic in every language", () => {
    for (const t of GRAMMAR_TOPICS) {
      for (const lang of TRANSLATED_LANGS) {
        expect(GRAMMAR_TITLES[t.slug]?.[lang], `${t.slug} ${lang}`).toBeTruthy();
      }
    }
  });

  it("links every language version of a topic to the others", () => {
    const alt = grammarTopicAlternates("dativ");
    expect(alt.en).toBe(`${SITE_URL}/grammar/dativ`);
    expect(alt.tr).toBe(`${SITE_URL}/grammar/dativ/tr`);
    expect(alt["x-default"]).toBe(alt.en);
    expect(Object.keys(alt).sort()).toEqual(["bs", "en", "hi", "ml", "tr", "x-default"]);
  });

  it("gives a translated page its own title, canonical address and locale", () => {
    const slug = GRAMMAR_TOPICS[0].slug;
    const meta = grammarTopicMetadata(slug, "tr");
    expect(String(meta.title)).toContain(GRAMMAR_TITLES[slug].tr);
    expect(meta.alternates?.canonical).toBe(`${SITE_URL}${grammarTopicLangPath(slug, "tr")}`);
    expect(meta.openGraph?.locale).toBe("tr_TR");
    expect(grammarTopicMetadata(slug).alternates?.canonical).toBe(`${SITE_URL}/grammar/${slug}`);
  });

  it("keeps the English homepage title and adds the translated homepages", () => {
    expect(landingMetadata().alternates).toEqual({ canonical: "/", languages: LANDING_ALTERNATES });
    expect(landingMetadata("tr").alternates?.canonical).toBe("/tr");
    expect(String(landingMetadata("tr").title)).toMatch(/Almanca/);
    expect(String(landingMetadata("bs").title)).toMatch(/njemačkog/);
    expect(String(landingMetadata("ml").title)).toMatch(/[\u0D00-\u0D7F]/);
    expect(String(landingMetadata("hi").title)).toMatch(/[\u0900-\u097F]/);
    expect(landingMetadata("hi").alternates?.canonical).toBe("/hi");
    expect(landingMetadata("hi").openGraph?.locale).toBe("hi_IN");
  });

  it("has Hindi grammar pages", () => {
    expect(TRANSLATED_LANGS).toContain("hi");
    const meta = grammarTopicMetadata("dativ", "hi");
    expect(String(meta.title)).toMatch(/[\u0900-\u097F]/);
    expect(meta.alternates?.canonical).toBe(`${SITE_URL}/grammar/dativ/hi`);
    expect(meta.openGraph?.locale).toBe("hi_IN");
  });
});
