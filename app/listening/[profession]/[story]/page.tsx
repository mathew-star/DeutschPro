import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Headphones } from "lucide-react";
import { CATEGORY_COLOR, t } from "@/lib/design/tokens";
import {
  allPracticeStoryParams,
  getPracticeStory,
  practiceProfessionPath,
  practiceStoryPath,
  splitSentences,
} from "@/lib/public/reading";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, ReadingHero } from "@/components/public/reading-hero";
import { ListeningPlayer } from "@/components/public/listening-player";
import { ReadingQuiz } from "@/components/public/reading-quiz";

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
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <PublicHeader />
      <main className="flex-1">
        <ReadingHero
          back={{ href: listHref, label: `${p.nameEn} stories` }}
          eyebrow={`${p.nameDe} · Listening`}
          accent={accent}
          title={s.title}
          subtitle={s.titleEn}
        >
          <ReadingChip onInk>{s.level}</ReadingChip>
          <ReadingChip onInk>{s.questions.length} questions</ReadingChip>
        </ReadingHero>

        <section className="px-5 sm:px-8 pt-12">
          <div
            className="max-w-3xl mx-auto p-6 sm:p-8"
            style={{ background: t.paperRaised, borderLeft: `3px solid ${accent}` }}
          >
            <div className="mb-5 flex items-start gap-3">
              <Headphones size={20} style={{ color: accent }} className="mt-0.5 shrink-0" aria-hidden />
              <div>
                <p className="text-[15px] font-semibold" style={{ color: t.ink }}>
                  Listen first. The text stays hidden until you check your answers.
                </p>
                <p className="mt-1 text-[13px]" style={{ color: t.graphite }}>
                  Play the whole story, then go sentence by sentence. Use Slow if it&apos;s too fast.
                </p>
              </div>
            </div>
            <ListeningPlayer sentences={splitSentences(s.text)} />
          </div>
        </section>

        <section className="px-5 sm:px-8 py-12">
          <div className="max-w-3xl mx-auto">
            <h2
              className="mb-6 text-[20px] font-bold"
              style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
            >
              Questions
            </h2>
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
            />
            <p className="mt-10 text-[13px]" style={{ color: t.graphite }}>
              Too hard?{" "}
              <Link
                href={practiceProfessionPath("reading", p.slug)}
                className="inline-flex items-center gap-1 font-semibold underline underline-offset-2"
                style={{ color: t.ink }}
              >
                <BookOpen size={13} aria-hidden /> Start with the {p.nameEn.toLowerCase()} reading stories
              </Link>
            </p>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
