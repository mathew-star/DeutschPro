import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Headphones, Layers } from "lucide-react";
import { CATEGORY_COLOR, t } from "@/lib/design/tokens";
import { CATEGORY_ICON } from "@/lib/design/category-icons";
import {
  PRACTICE_PATH,
  READING_PROFESSIONS,
  getReadingProfession,
  practiceProfessionPath,
  practiceStoryPath,
  wordCount,
  type PracticeMode,
  type ReadingProfession,
} from "@/lib/public/reading";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, ReadingHero } from "@/components/public/reading-hero";

/** Copy that differs between the reading and listening versions of the same stories. */
const COPY: Record<
  PracticeMode,
  {
    label: string;
    eyebrow: string;
    indexTitle: string;
    indexSubtitle: string;
    indexMetaTitle: string;
    indexMetaDescription: string;
    start: string;
    switchLabel: string;
    Icon: typeof BookOpen;
  }
> = {
  reading: {
    label: "Reading",
    eyebrow: "Reading practice · A2–B1",
    indexTitle: "Read German from your workday",
    indexSubtitle:
      "Short stories set in German workplaces. Read or listen, answer five questions, and see the English and the key words when you check.",
    indexMetaTitle: "German reading practice for your profession",
    indexMetaDescription:
      "Short German stories from real workplaces in Germany, for nurses, electricians and chefs. Read or listen, answer five questions, then check the English.",
    start: "Start reading",
    switchLabel: "Practise listening instead",
    Icon: BookOpen,
  },
  listening: {
    label: "Listening",
    eyebrow: "Listening practice · A2–B1",
    indexTitle: "Hear German from your workday",
    indexSubtitle:
      "Listen to a short story from a German workplace without seeing the text, answer five questions, then check the transcript and the English.",
    indexMetaTitle: "German listening practice for your profession",
    indexMetaDescription:
      "Listen to short German stories from real workplaces in Germany, for nurses, electricians and chefs. Answer five questions, then see the transcript and the English.",
    start: "Start listening",
    switchLabel: "Read the stories instead",
    Icon: Headphones,
  },
};

const OTHER: Record<PracticeMode, PracticeMode> = { reading: "listening", listening: "reading" };

export function practiceLabel(mode: PracticeMode): string {
  return COPY[mode].label;
}

export function practiceIndexMetadata(mode: PracticeMode): Metadata {
  return {
    title: COPY[mode].indexMetaTitle,
    description: COPY[mode].indexMetaDescription,
    alternates: { canonical: `${SITE_URL}${PRACTICE_PATH[mode]}` },
  };
}

export function practiceProfessionMetadata(mode: PracticeMode, slug: string): Metadata {
  const p = getReadingProfession(slug);
  if (!p) return {};
  const job = p.nameEn.toLowerCase();
  return {
    title: `German ${mode} practice for ${job}s`,
    description:
      mode === "reading"
        ? `${p.stories.length} short German stories from a ${job}'s workday in Germany, A2 to B1, each with five questions.`
        : `Listen to ${p.stories.length} short German stories from a ${job}'s workday in Germany, A2 to B1, each with five questions.`,
    alternates: { canonical: `${SITE_URL}${practiceProfessionPath(mode, p.slug)}` },
  };
}

export const practiceProfessionParams = () => READING_PROFESSIONS.map((p) => ({ profession: p.slug }));

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <PublicHeader />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}

/** `/reading` and `/listening`: one card per profession. */
export function PracticeIndexPage({ mode }: { mode: PracticeMode }) {
  const copy = COPY[mode];
  return (
    <Shell>
      <ReadingHero
        back={{ href: "/", label: "Home" }}
        eyebrow={copy.eyebrow}
        accent={t.signal}
        icon={<copy.Icon size={24} style={{ color: t.signal }} />}
        title={copy.indexTitle}
        subtitle={copy.indexSubtitle}
      >
        <Link
          href={PRACTICE_PATH[OTHER[mode]]}
          className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
          style={{ background: t.inkRaised, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
        >
          {mode === "reading" ? <Headphones size={15} /> : <BookOpen size={15} />}
          {copy.switchLabel}
        </Link>
      </ReadingHero>

      <section className="px-5 sm:px-8 py-14">
        <div className="max-w-5xl mx-auto grid gap-5 md:grid-cols-3">
          {READING_PROFESSIONS.map((p) => {
            const Icon = CATEGORY_ICON[p.category];
            const accent = CATEGORY_COLOR[p.category];
            const levels = [...new Set(p.stories.map((s) => s.level))].join(" · ");
            return (
              <Link
                key={p.slug}
                href={practiceProfessionPath(mode, p.slug)}
                className="group flex flex-col p-6 transition-colors hover:bg-[#E4DCC7]"
                style={{ border: `1px solid ${t.line}`, borderTop: `3px solid ${accent}` }}
              >
                <Icon size={22} style={{ color: accent }} />
                <h2
                  className="mt-4 text-[20px] font-bold"
                  style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
                >
                  {p.nameEn}
                </h2>
                <p className="font-mono-tag text-[11px] mt-1" style={{ color: t.graphite }}>
                  {p.nameDe}
                </p>
                <p className="mt-4 text-[14px] leading-relaxed flex-1" style={{ color: t.ink }}>
                  {p.intro}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <ReadingChip>{p.stories.length} stories</ReadingChip>
                  <ReadingChip>{levels}</ReadingChip>
                </div>
                <span
                  className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold"
                  style={{ color: t.signal }}
                >
                  {copy.start}{" "}
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </Shell>
  );
}

/** `/reading/[profession]` and `/listening/[profession]`: the story list. */
export function PracticeProfessionPage({ mode, profession: p }: { mode: PracticeMode; profession: ReadingProfession }) {
  const copy = COPY[mode];
  const Icon = CATEGORY_ICON[p.category];
  const accent = CATEGORY_COLOR[p.category];

  return (
    <Shell>
      <ReadingHero
        back={{ href: PRACTICE_PATH[mode], label: `All ${mode}` }}
        eyebrow={`${copy.label} practice · ${p.nameDe}`}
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
        <Link
          href={practiceProfessionPath(OTHER[mode], p.slug)}
          className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
          style={{ background: t.inkRaised, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
        >
          {mode === "reading" ? <Headphones size={15} /> : <BookOpen size={15} />}
          {copy.switchLabel}
        </Link>
      </ReadingHero>

      <section className="px-5 sm:px-8 py-14">
        <ol className="max-w-5xl mx-auto flex flex-col gap-4">
          {p.stories.map((s, i) => (
            <li key={s.slug}>
              <Link
                href={practiceStoryPath(mode, p.slug, s.slug)}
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
                    <ReadingChip>
                      {mode === "reading"
                        ? `${wordCount(s.text)} words`
                        : `about ${Math.max(1, Math.round(wordCount(s.text) / 110))} min`}
                    </ReadingChip>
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
    </Shell>
  );
}
