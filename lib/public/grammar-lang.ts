import type { GrammarTopic } from "@/lib/public/grammar";
import { GRAMMAR_ML } from "@/lib/public/grammar-ml";
import { GRAMMAR_TR } from "@/lib/public/grammar-tr";
import { GRAMMAR_BS } from "@/lib/public/grammar-bs";
import type { SiteLang } from "@/lib/public/site-langs";
import { applyTranslation, type GrammarTranslation } from "@/lib/public/grammar-translate";
import { A1_I18N } from "@/lib/public/grammar-i18n/a1";
import { A2_I18N } from "@/lib/public/grammar-i18n/a2";
import { B1_I18N } from "@/lib/public/grammar-i18n/b1";
import { B2_I18N } from "@/lib/public/grammar-i18n/b2";
import { C1_I18N } from "@/lib/public/grammar-i18n/c1";

const LEVELS = [A1_I18N, A2_I18N, B1_I18N, B2_I18N, C1_I18N];
const merge = (lang: "ml" | "tr" | "bs", base: Record<string, GrammarTranslation>) =>
  Object.assign({}, base, ...LEVELS.map((l) => l[lang])) as Record<string, GrammarTranslation>;

export type { GrammarSectionTranslation, GrammarTranslation } from "@/lib/public/grammar-translate";

/** Languages a grammar explanation can be shown in. English is the source. */
export type GrammarLang = SiteLang;

export const GRAMMAR_TRANSLATIONS: Record<Exclude<GrammarLang, "en">, Record<string, GrammarTranslation>> = {
  ml: merge("ml", GRAMMAR_ML),
  tr: merge("tr", GRAMMAR_TR),
  bs: merge("bs", GRAMMAR_BS),
  // Hindi lessons are not written yet; topics show in English until they are.
  hi: {},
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
