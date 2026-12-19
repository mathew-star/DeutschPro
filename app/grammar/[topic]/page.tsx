import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ClipboardCheck } from "lucide-react";
import { allGrammarTopicParams, getGrammarTopic, grammarTopicPath, GRAMMAR_PATH } from "@/lib/public/grammar";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, PageHeader } from "@/components/public/page-header";
import { GrammarLesson } from "@/components/public/grammar-lesson";
import { topicTranslations } from "@/lib/public/grammar-lang";
import { SITE_LANGS } from "@/lib/public/site-langs";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return allGrammarTopicParams();
}

type Props = { params: Promise<{ topic: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  const found = getGrammarTopic(topic);
  if (!found) return {};
  const t = found.topic;
  return {
    title: t.seoTitle ?? `${t.title}: German grammar simply explained (${t.level})`,
    description: t.seoDescription ?? t.summary,
    alternates: { canonical: `${SITE_URL}${grammarTopicPath(t.slug)}` },
  };
}

const cardLink =
  "group flex items-center justify-between gap-4 rounded-2xl border border-[#EAEAE5] bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(25,25,25,0.04)] transition-all hover:border-[#D6D6CF] hover:shadow-[0_10px_28px_-10px_rgba(25,25,25,0.12)]";

export default async function GrammarTopicPage({ params }: Props) {
  const { topic } = await params;
  const found = getGrammarTopic(topic);
  if (!found) notFound();
  const { topic: t, next } = found;
  const translations = topicTranslations(t);
  const translatedLangs = SITE_LANGS.filter((l) => l.value !== "en" && translations[l.value]);

  return (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <PageHeader
          back={{ href: GRAMMAR_PATH, label: "All grammar topics" }}
          eyebrow={`Grammar · ${t.level}`}
          title={t.title}
          description={t.question}
        >
          <ReadingChip onInk>{t.level}</ReadingChip>
          <ReadingChip onInk>{t.sections.length} short parts</ReadingChip>
          <ReadingChip onInk>{t.questions.length} questions</ReadingChip>
          {translatedLangs.length > 0 ? (
            <ReadingChip onInk>
              {translatedLangs.map((l, i) => (
                <span key={l.value} lang={l.htmlLang}>
                  {i > 0 ? " · " : ""}
                  {l.value === "bs" ? "Bosanski" : l.label}
                </span>
              ))}
            </ReadingChip>
          ) : null}
        </PageHeader>

        <GrammarLesson topic={t} translations={translations}>
          <div className="mt-10 flex flex-col gap-3">
            {next ? (
              <Link href={grammarTopicPath(next.slug)} className={cardLink}>
                <div className="min-w-0">
                  <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">Next topic</p>
                  <p className="text-[15px] font-semibold text-[#191919]">
                    {next.title}: {next.question}
                  </p>
                </div>
                <ArrowRight size={17} className="shrink-0 text-[#2546E8] transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            ) : null}
            <Link href="/test" className={cardLink}>
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF2FE] text-[#2546E8]">
                  <ClipboardCheck size={18} aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#191919]">Test your German for your job</p>
                  <p className="text-[13px] text-[#4A4A46]">A free level test in about 5 minutes, with grammar questions.</p>
                </div>
              </div>
              <ArrowRight size={17} className="shrink-0 text-[#2546E8] transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </GrammarLesson>
      </main>
      <PublicFooter />
    </div>
  );
}
