import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, GraduationCap, Layers } from "lucide-react";
import { CATEGORY_COLOR, t } from "@/lib/design/tokens";
import { CATEGORY_ICON } from "@/lib/design/category-icons";
import {
  READING_PATH,
  READING_PROFESSIONS,
  getReadingProfession,
  readingStoryPath,
  wordCount,
} from "@/lib/public/reading";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, ReadingHero } from "@/components/public/reading-hero";

export const dynamicParams = false;

export function generateStaticParams() {
  return READING_PROFESSIONS.map((p) => ({ profession: p.slug }));
}

type Props = { params: Promise<{ profession: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { profession: slug } = await params;
  const p = getReadingProfession(slug);
  if (!p) return {};
  return {
    title: `German reading practice for ${p.nameEn.toLowerCase()}s`,
    description: `${p.stories.length} short German stories from a ${p.nameEn.toLowerCase()}'s workday in Germany, A2 to B1, each with five questions.`,
    alternates: { canonical: `${SITE_URL}${READING_PATH}/${p.slug}` },
  };
}

export default async function ReadingProfessionPage({ params }: Props) {
  const { profession: slug } = await params;
  const p = getReadingProfession(slug);
  if (!p) notFound();

  const Icon = CATEGORY_ICON[p.category];
  const accent = CATEGORY_COLOR[p.category];

  return (
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <PublicHeader />
      <main className="flex-1">
        <ReadingHero
          back={{ href: READING_PATH, label: "All reading" }}
          eyebrow={`Reading practice · ${p.nameDe}`}
          accent={accent}
          icon={<Icon size={24} style={{ color: accent }} />}
          title={<>{p.nameEn} stories</>}
          subtitle={p.intro}
        >
          <Link
            href={`/test/${p.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
            style={{ background: t.signal, color: t.prose }}
          >
            <GraduationCap size={15} /> Take the {p.nameEn} test
          </Link>
          <Link
            href={`/vocabulary/${p.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
            style={{ background: t.inkRaised, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
          >
            <Layers size={15} /> {p.nameEn} vocabulary
          </Link>
        </ReadingHero>

        <section className="px-5 sm:px-8 py-14">
          <ol className="max-w-5xl mx-auto flex flex-col gap-4">
            {p.stories.map((s, i) => (
              <li key={s.slug}>
                <Link
                  href={readingStoryPath(p.slug, s.slug)}
                  className="group flex items-center gap-5 p-5 sm:p-6 transition-colors hover:bg-[#E4DCC7]"
                  style={{ border: `1px solid ${t.line}` }}
                >
                  <span className="font-mono-tag text-[12px] w-6 shrink-0" style={{ color: t.graphite }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h2
                      className="text-[17px] font-bold"
                      style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
                    >
                      {s.title}
                    </h2>
                    <p className="mt-1 text-[13px]" style={{ color: t.graphite }}>
                      {s.titleEn}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <ReadingChip>{s.level}</ReadingChip>
                      <ReadingChip>{wordCount(s.text)} words</ReadingChip>
                      <ReadingChip>{s.questions.length} questions</ReadingChip>
                    </div>
                  </div>
                  <ArrowRight
                    size={18}
                    className="shrink-0 transition-transform group-hover:translate-x-0.5"
                    style={{ color: t.signal }}
                  />
                </Link>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
