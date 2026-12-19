import type { GrammarTopic } from "@/lib/public/grammar";
import { GRAMMAR_ML } from "@/lib/public/grammar-ml";
import { GRAMMAR_TR } from "@/lib/public/grammar-tr";
import { GRAMMAR_BS } from "@/lib/public/grammar-bs";
import type { SiteLang } from "@/lib/public/site-langs";
import { applyTranslation, type GrammarTranslation } from "@/lib/public/grammar-translate";

export type { GrammarSectionTranslation, GrammarTranslation } from "@/lib/public/grammar-translate";

/** Languages a grammar explanation can be shown in. English is the source. */
export type GrammarLang = SiteLang;

export const GRAMMAR_TRANSLATIONS: Record<Exclude<GrammarLang, "en">, Record<string, GrammarTranslation>> = {
  ml: GRAMMAR_ML,
  tr: GRAMMAR_TR,
  bs: GRAMMAR_BS,
};

/** Every translated version of a topic, keyed by language (English not included). */
export function topicTranslations(topic: GrammarTopic): Partial<Record<GrammarLang, GrammarTopic>> {
  const out: Partial<Record<GrammarLang, GrammarTopic>> = {};
  for (const [lang, table] of Object.entries(GRAMMAR_TRANSLATIONS) as [
    Exclude<GrammarLang, "en">,
    Record<string, GrammarTranslation>,
  ][]) {
    const tr = table[topic.slug];
    if (tr) out[lang] = applyTranslation(topic, tr);
  }
  return out;
}
