import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Headphones } from "lucide-react";
import { CATEGORY_COLOR } from "@/lib/design/tokens";
import {
  allPracticeStoryParams,
  getPracticeStory,
  practiceProfessionPath,
  practiceStoryPath,
  splitSentences,
} from "@/lib/public/reading";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, PageHeader } from "@/components/public/page-header";
import { ListeningPlayer } from "@/components/public/listening-player";
import { ReadingQuiz } from "@/components/public/reading-quiz";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";
import { Tx } from "@/components/site/tx";

export const dynamicParams = false;

export function generateStaticParams() {
  return allPracticeStoryParams("listening");
}

type Props = { params: Promise<{ profession: string; story: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { profession, story } = await params;
  const found = getPracticeStory("listening", profession, story);
  if (!found) return {};
  const { profession: p, story: s } = found;
  return {
    title: `${s.title}: German listening for ${p.nameEn.toLowerCase()}s (${s.level})`,
    description: `${s.titleEn}. Listen to a short ${s.level} German story from a ${p.nameEn.toLowerCase()}'s workday and answer five questions, then see the transcript and the English.`,
    alternates: { canonical: `${SITE_URL}${practiceStoryPath("listening", p.slug, s.slug)}` },
  };
}

export default async function ListeningStoryPage({ params }: Props) {
  const { profession, story } = await params;
  const found = getPracticeStory("listening", profession, story);
  if (!found) notFound();
  const { profession: p, story: s, next } = found;
  const accent = CATEGORY_COLOR[p.category];
  const listHref = practiceProfessionPath("listening", p.slug);

  return (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <PageHeader
          back={{ href: listHref, label: <Tx en="{name} stories" prof={{ slug: p.slug, en: p.nameEn }} /> }}
          eyebrow={<Tx en="{de} · Listening" vars={{ de: p.nameDe }} />}
          title={s.title}
          description={s.titleEn}
        >
          <ReadingChip onInk>{s.level}</ReadingChip>
          <ReadingChip onInk>
            <Tx en="{n} questions" vars={{ n: s.questions.length }} />
          </ReadingChip>
        </PageHeader>

        <section className="px-5 sm:px-8 pt-8 sm:pt-10">
          <div className="max-w-3xl mx-auto rounded-[20px] border border-[#EAEAE5] bg-white p-5 sm:p-8 shadow-[0_1px_2px_rgba(25,25,25,0.05),0_10px_28px_-10px_rgba(25,25,25,0.12)]">
            <div className="mb-5 flex items-start gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF2FE]"
                style={{ color: accent }}
                aria-hidden
              >
                <Headphones size={19} />
              </span>
              <div>
                <p className="text-[15px] font-semibold text-[#191919]">
                  <Tx en="Listen first. The text stays hidden until you check your answers." />
                </p>
                <p className="mt-1 text-[13px] text-[#4A4A46]">
                  <Tx en="Play the whole story, jump between sentences, or switch to 0.75× if it's too fast." />
                </p>
              </div>
            </div>
            <ListeningPlayer sentences={splitSentences(s.text)} />
          </div>
        </section>

        <section className="px-5 sm:px-8 py-10 sm:py-12">
          <div className="max-w-3xl mx-auto">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h2 className="text-[22px] font-bold tracking-[-0.025em] text-[#191919]">
                <Tx en="Questions" />
              </h2>
              <span className="text-[13px] text-[#686863]">
                <Tx en="Answer all {n} to reveal transcript" vars={{ n: s.questions.length }} />
              </span>
            </div>

            <ReadingQuiz
              questions={s.questions}
              textEn={s.textEn}
              transcript={s.text}
              keyWords={s.keyWords}
              next={next ? { href: practiceStoryPath("listening", p.slug, next.slug), title: next.title } : null}
              listHref={listHref}
              testHref={`/test/${p.slug}`}
              vocabHref={`/vocabulary/${p.slug}`}
              professionName={p.nameEn}
              professionSlug={p.slug}
            />

            <Link
              href={practiceProfessionPath("reading", p.slug)}
              className="group mt-10 flex items-center justify-between gap-4 rounded-2xl border border-[#EAEAE5] bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(25,25,25,0.04)] transition-all hover:border-[#D6D6CF] hover:shadow-[0_10px_28px_-10px_rgba(25,25,25,0.12)]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF2FE] text-[#2546E8]">
                  <BookOpen size={18} aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#191919]">
                    <Tx en="Too fast? Start with reading" />
                  </p>
                  <p className="text-[13px] text-[#4A4A46]">
                    <Tx
                      en="Read the {name} stories, with highlighted sentences as you listen."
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
