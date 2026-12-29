import type { Metadata } from "next";
import { getGrammarTopic, grammarTopicPath } from "@/lib/public/grammar";
import {
  GRAMMAR_PAGE_TEXT,
  GRAMMAR_TITLES,
  grammarTopicLangPath,
  type TranslatedLang,
} from "@/lib/public/grammar-titles";
import { SITE_URL } from "@/lib/public/site-url";
import { BASE_OPEN_GRAPH } from "@/lib/public/seo";

/** Languages with translated grammar lessons. Hindi lessons are not written yet, so Hindi readers get the English lesson. */
export const TRANSLATED_LANGS: readonly TranslatedLang[] = ["ml", "tr", "bs"];

/** The same topic in every language, for hreflang links and the sitemap. */
export function grammarTopicAlternates(slug: string): Record<string, string> {
  const en = `${SITE_URL}${grammarTopicPath(slug)}`;
  return {
    en,
    ...Object.fromEntries(TRANSLATED_LANGS.map((l) => [l, `${SITE_URL}${grammarTopicLangPath(slug, l)}`])),
    "x-default": en,
  };
}

/** Search metadata for a grammar topic, in English or in one of the translated languages. */
export function grammarTopicMetadata(slug: string, lang?: TranslatedLang): Metadata {
  const found = getGrammarTopic(slug);
  if (!found) return {};
  const t = found.topic;
  const languages = grammarTopicAlternates(slug);
  if (!lang) {
    return {
      title: t.seoTitle ?? `${t.title}: German grammar simply explained (${t.level})`,
      description: t.seoDescription ?? t.summary,
      alternates: { canonical: languages.en, languages },
    };
  }
  const text = GRAMMAR_PAGE_TEXT[lang];
  const name = GRAMMAR_TITLES[slug]?.[lang] ?? t.title;
  const title = text.seoTitle(name, t.level);
  const description = text.seoDescription(name, t.level);
  const url = `${SITE_URL}${grammarTopicLangPath(slug, lang)}`;
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: { ...BASE_OPEN_GRAPH, locale: OG_LOCALE[lang], title, description, url },
  };
}

export const OG_LOCALE: Record<TranslatedLang, string> = { ml: "ml_IN", tr: "tr_TR", bs: "bs_BA", hi: "hi_IN" };
