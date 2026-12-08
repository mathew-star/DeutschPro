import type { Metadata } from "next";
import Link from "next/link";
import { Headphones } from "lucide-react";
import { notFound } from "next/navigation";
import { CATEGORY_COLOR, t } from "@/lib/design/tokens";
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
import { ReadingChip, ReadingHero } from "@/components/public/reading-hero";
import { ReadingListen } from "@/components/public/reading-listen";
import { ReadingQuiz } from "@/components/public/reading-quiz";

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
  const paragraphs = s.text.split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <PublicHeader />
      <main className="flex-1">
        <ReadingHero
          back={{ href: listHref, label: `${p.nameEn} stories` }}
          eyebrow={`${p.nameDe} · Reading`}
          accent={accent}
          title={s.title}
          subtitle={s.titleEn}
        >
          <ReadingChip onInk>{s.level}</ReadingChip>
          <ReadingChip onInk>{wordCount(s.text)} words</ReadingChip>
          <ReadingChip onInk>{s.questions.length} questions</ReadingChip>
        </ReadingHero>

        <section className="px-5 sm:px-8 pt-12">
          <article
            className="max-w-3xl mx-auto p-6 sm:p-8"
            style={{ background: t.paperRaised, borderLeft: `3px solid ${accent}` }}
            lang="de"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
                Read the story
              </p>
              <ReadingListen sentences={splitSentences(s.text)} />
            </div>
            {paragraphs.map((para, i) => (
              <p key={i} className="text-[17px] leading-[1.75] mb-4 last:mb-0" style={{ color: t.ink }}>
                {para}
              </p>
            ))}
          </article>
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
              keyWords={s.keyWords}
              next={next ? { href: readingStoryPath(p.slug, next.slug), title: next.title } : null}
              listHref={listHref}
              testHref={`/test/${p.slug}`}
              vocabHref={`/vocabulary/${p.slug}`}
              professionName={p.nameEn}
            />
            <p className="mt-10 text-[13px]" style={{ color: t.graphite }}>
              Ready for more?{" "}
              <Link
                href={practiceProfessionPath("listening", p.slug)}
                className="inline-flex items-center gap-1 font-semibold underline underline-offset-2"
                style={{ color: t.ink }}
              >
                <Headphones size={13} aria-hidden /> Try the {p.nameEn.toLowerCase()} listening stories, new stories with the text hidden
              </Link>
            </p>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
