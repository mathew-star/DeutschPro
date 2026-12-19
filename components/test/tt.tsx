"use client";

import { useSiteLang } from "@/lib/public/site-lang";
import { testText, type TestKey } from "@/lib/public/test-text";
import { professionName } from "@/lib/public/profession-names";
import { homeText } from "@/components/landing/home-text";
import type { SiteLang } from "@/lib/public/site-langs";

/** Marks translated text with its language, so uppercase and line breaks follow that language's rules. */
function Lang({ lang, text }: { lang: SiteLang; text: string }) {
  return lang === "en" ? <>{text}</> : <span lang={lang}>{text}</span>;
}

/** Test-page text in the learner's language. Server-rendered in English, swapped after load. */
export function TT({ k, vars }: { k: TestKey; vars?: Record<string, string | number> }) {
  const lang = useSiteLang();
  return <Lang lang={lang} text={testText(k, lang, vars)} />;
}

/** Like `TT`, with `{name}` filled by the profession's name in the learner's language. */
export function TTProfession({ k, slug, en, lower }: { k: TestKey; slug: string; en: string; lower?: boolean }) {
  const lang = useSiteLang();
  const name = professionName(slug, en, lang);
  return <Lang lang={lang} text={testText(k, lang, { name: lower && lang === "en" ? name.toLowerCase() : name })} />;
}

/** A profession's name in the learner's language. */
export function ProfessionName({ slug, en }: { slug: string; en: string }) {
  const lang = useSiteLang();
  return <Lang lang={lang} text={professionName(slug, en, lang)} />;
}

/** A profession field (Healthcare, Trades…) in the learner's language. */
export function CategoryName({
  category,
}: {
  category: "healthcare" | "trades" | "engineering" | "services" | "other";
}) {
  const lang = useSiteLang();
  return <Lang lang={lang} text={homeText(`cat.${category}`, lang)} />;
}
