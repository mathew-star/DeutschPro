"use client";

import { Fragment } from "react";

import { useSiteLang } from "@/lib/public/site-lang";
import { anyPhrase, phrase, type Phrase } from "@/lib/public/phrases";
import { professionName } from "@/lib/public/profession-names";
import { homeText } from "@/components/landing/home-text";
import type { SiteLang } from "@/lib/public/site-langs";
import type { CategoryKey } from "@/lib/design/tokens";
import { dayMonthYear } from "@/lib/public/date-names";

type Vars = Record<string, string | number>;

/** Marks translated text with its language, so uppercase and line breaks follow that language's rules. */
function Lang({ lang, text }: { lang: SiteLang; text: string }) {
  return lang === "en" ? <>{text}</> : <span lang={lang}>{text}</span>;
}

/**
 * Interface text in the learner's language, for server components. Server-rendered in English and
 * swapped after load. `prof` fills `{name}` with the profession's name in that language (lowercased
 * in English when `lower` is set, as in "All nurse stories").
 */
export function Tx({
  en,
  vars,
  tvars,
  prof,
  lower,
}: {
  en: Phrase;
  vars?: Vars;
  /** Values that are themselves English text from data, translated when the phrasebook has them. */
  tvars?: Record<string, string>;
  prof?: { slug: string; en: string };
  lower?: boolean;
}) {
  const lang = useSiteLang();
  const all: Vars = { ...vars };
  for (const [k, v] of Object.entries(tvars ?? {})) all[k] = anyPhrase(v, lang);
  if (prof) {
    const name = professionName(prof.slug, prof.en, lang);
    all.name = lower && lang === "en" ? name.toLowerCase() : name;
  }
  return <Lang lang={lang} text={phrase(en, lang, all)} />;
}

/** A label that comes from data: translated when the phrasebook has it, English otherwise. */
export function TxAny({ en }: { en: string }) {
  const lang = useSiteLang();
  return <Lang lang={lang} text={anyPhrase(en, lang)} />;
}

/** A profession's name in the learner's language. */
export function ProfName({ slug, en }: { slug: string; en: string }) {
  const lang = useSiteLang();
  return <Lang lang={lang} text={professionName(slug, en, lang)} />;
}

/** A profession field (Healthcare, Trades…) in the learner's language. */
export function FieldName({ category }: { category: CategoryKey }) {
  const lang = useSiteLang();
  return <Lang lang={lang} text={homeText(`cat.${category}`, lang)} />;
}

/** Splits translated text on its `{name}` placeholders and puts the given elements in their place. */
export function withNodes(text: string, nodes: Record<string, React.ReactNode>): React.ReactNode[] {
  return text.split(/\{(\w+)\}/g).map((part, i) =>
    i % 2 === 1 ? <Fragment key={i}>{nodes[part] ?? `{${part}}`}</Fragment> : part,
  );
}

/** "Say-it challenge · Nursing" with the trade in the learner's language. */
export function TxTrade({ trade }: { trade: string }) {
  const lang = useSiteLang();
  return <Lang lang={lang} text={phrase("Say-it challenge · {trade}", lang, { trade: anyPhrase(trade, lang) })} />;
}

/** Translated text where **pieces** are bold (German examples, key words). */
export function TxRich({ en }: { en: Phrase }) {
  const lang = useSiteLang();
  const parts = phrase(en, lang).split("**");
  const nodes = parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>));
  return lang === "en" ? <>{nodes}</> : <span lang={lang}>{nodes}</span>;
}

/** An exam part's "15 questions" / "3 tasks" summary in the learner's language. */
export function localSummary(summary: string, lang: SiteLang): string {
  const m = /^(\d+) (question|questions|task|tasks)$/.exec(summary);
  return m ? anyPhrase(`{n} ${m[2]}`, lang, { n: m[1] }) : summary;
}

export function TxSummary({ summary }: { summary: string }) {
  const lang = useSiteLang();
  return <Lang lang={lang} text={localSummary(summary, lang)} />;
}

/** A profession saved by its English name (blog tags), in the learner's language when known. */
export function TxProfTag({ en }: { en: string }) {
  const lang = useSiteLang();
  const slug = en
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return <Lang lang={lang} text={professionName(slug, en, lang)} />;
}

/** A date in the learner's language; `en` is the server-rendered English text, kept as is in English. */
export function TxDate({ iso, en }: { iso: string; en: string }) {
  const lang = useSiteLang();
  return lang === "en" ? <>{en}</> : <Lang lang={lang} text={dayMonthYear(new Date(iso), lang)} />;
}

/** A phrase with React nodes in its `{placeholders}`, such as a bold name. */
export function TxNodes({ en, nodes }: { en: Phrase; nodes: Record<string, React.ReactNode> }) {
  const lang = useSiteLang();
  return <>{withNodes(phrase(en, lang), nodes)}</>;
}
