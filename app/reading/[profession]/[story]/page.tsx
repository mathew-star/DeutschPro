import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Headphones } from "lucide-react";
import { notFound } from "next/navigation";
import { CATEGORY_COLOR } from "@/lib/design/tokens";
import {
  allReadingStoryParams,
  getReadingStory,
  practiceProfessionPath,
  readingProfessionPath,
  readingStoryPath,
  splitSentences,
  wordCount,
} from "@/lib/public/reading";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, PageHeader } from "@/components/public/page-header";
import { ReadingStoryCard } from "@/components/public/reading-listen";
import { ReadingQuiz } from "@/components/public/reading-quiz";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";
import { Tx } from "@/components/site/tx";

export const dynamicParams = false;

export function generateStaticParams() {
  return allReadingStoryParams();
}

type Props = { params: Promise<{ profession: string; story: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { profession, story } = await params;
  const found = getReadingStory(profession, story);
  if (!found) return {};
  const { profession: p, story: s } = found;
  return {
    title: `${s.title}: German reading for ${p.nameEn.toLowerCase()}s (${s.level})`,
    description: `${s.titleEn}. A short ${s.level} German story from a ${p.nameEn.toLowerCase()}'s workday, with five questions, audio, English translation and key words.`,
    alternates: { canonical: `${SITE_URL}${readingStoryPath(p.slug, s.slug)}` },
  };
}

export default async function ReadingStoryPage({ params }: Props) {
  const { profession, story } = await params;
  const found = getReadingStory(profession, story);
  if (!found) notFound();
  const { profession: p, story: s, next } = found;
  const accent = CATEGORY_COLOR[p.category];
  const listHref = readingProfessionPath(p.slug);
  const paragraphs = s.text
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((para) => splitSentences(para));

  return (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <PageHeader
          back={{ href: listHref, label: <Tx en="{name} stories" prof={{ slug: p.slug, en: p.nameEn }} /> }}
          eyebrow={<Tx en="{de} · Reading" vars={{ de: p.nameDe }} />}
          title={s.title}
          description={s.titleEn}
        >
          <ReadingChip onInk>{s.level}</ReadingChip>
          <ReadingChip onInk>
            <Tx en="{n} words" vars={{ n: wordCount(s.text) }} />
          </ReadingChip>
          <ReadingChip onInk>
            <Tx en="{n} questions" vars={{ n: s.questions.length }} />
          </ReadingChip>
        </PageHeader>

        <section className="px-5 sm:px-8 pt-8 sm:pt-10">
          <div className="max-w-3xl mx-auto">
            <ReadingStoryCard paragraphs={paragraphs} accent={accent} />
          </div>
        </section>

        <section className="px-5 sm:px-8 py-10 sm:py-12">
          <div className="max-w-3xl mx-auto">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#191919]">
                <Tx en="Questions" />
              </h2>
              <span className="text-[13px] text-[#686863]">
                <Tx en="Answer all {n} to check" vars={{ n: s.questions.length }} />
              </span>
            </div>

            <ReadingQuiz
              questions={s.questions}
              textEn={s.textEn}
              keyWords={s.keyWords}
              next={next ? { href: readingStoryPath(p.slug, next.slug), title: next.title } : null}
              listHref={listHref}
              testHref={`/test/${p.slug}`}
              vocabHref={`/vocabulary/${p.slug}`}
              professionName={p.nameEn}
              professionSlug={p.slug}
            />

            <Link
              href={practiceProfessionPath("listening", p.slug)}
              className="group mt-10 flex items-center justify-between gap-4 rounded-2xl border border-[#EAEAE5] bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(25,25,25,0.04)] transition-all hover:border-[#D6D6CF] hover:shadow-[0_10px_28px_-10px_rgba(25,25,25,0.12)]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF2FE] text-[#2546E8]">
                  <Headphones size={18} aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#191919]">
                    <Tx en="Ready for more? Try listening" />
                  </p>
                  <p className="text-[13px] text-[#4A4A46]">
                    <Tx
                      en="New {name} stories to hear, with the German text hidden."
                      prof={{ slug: p.slug, en: p.nameEn }}
                      lower
                    />
                  </p>
                </div>
              </div>
              <ArrowRight
                size={17}
                className="shrink-0 text-[#2546E8] transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
