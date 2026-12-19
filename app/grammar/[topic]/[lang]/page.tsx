import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GRAMMAR_TOPICS } from "@/lib/public/grammar";
import { grammarTopicMetadata, TRANSLATED_LANGS } from "@/lib/public/grammar-seo";
import type { TranslatedLang } from "@/lib/public/grammar-titles";
import { GrammarTopicView } from "@/components/public/grammar-topic-view";

export const dynamicParams = false;

/** Every topic in Malayalam, Turkish and Bosnian: /grammar/dativ/tr and so on. */
export function generateStaticParams() {
  return GRAMMAR_TOPICS.flatMap((t) => TRANSLATED_LANGS.map((lang) => ({ topic: t.slug, lang })));
}

type Props = { params: Promise<{ topic: string; lang: string }> };

const isLang = (v: string): v is TranslatedLang => (TRANSLATED_LANGS as readonly string[]).includes(v);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic, lang } = await params;
  return isLang(lang) ? grammarTopicMetadata(topic, lang) : {};
}

export default async function GrammarTopicLangPage({ params }: Props) {
  const { topic, lang } = await params;
  if (!isLang(lang)) notFound();
  return <GrammarTopicView slug={topic} lang={lang} />;
}
