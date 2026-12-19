import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Headphones, Layers } from "lucide-react";
import { CATEGORY_COLOR } from "@/lib/design/tokens";
import { CATEGORY_ICON } from "@/lib/design/category-icons";
import {
  PRACTICE_PATH,
  PRACTICE_PROFESSIONS,
  getPracticeProfession,
  practiceProfessionPath,
  practiceStoryPath,
  wordCount,
  type PracticeMode,
  type ReadingProfession,
} from "@/lib/public/reading";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, PageHeader } from "@/components/public/page-header";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";
import { ProfName, Tx } from "@/components/site/tx";
import type { Phrase } from "@/lib/public/phrases";

/** Copy that differs between reading practice and listening practice (each has its own stories). */
const COPY: Record<
  PracticeMode,
  {
    label: string;
    eyebrow: Phrase;
    indexTitle: Phrase;
    indexSubtitle: Phrase;
    indexMetaTitle: string;
    indexMetaDescription: string;
    start: Phrase;
    switchLabel: Phrase;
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
    switchLabel: "Practise reading instead",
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
  const p = getPracticeProfession(mode, slug);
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

/** Both modes cover the same professions, so one list of slugs serves both. */
export const practiceProfessionParams = () => PRACTICE_PROFESSIONS.reading.map((p) => ({ profession: p.slug }));

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">{children}</main>
      <PublicFooter />
    </div>
  );
}

/** `/reading` and `/listening`: one card per profession. */
export function PracticeIndexPage({ mode }: { mode: PracticeMode }) {
  const copy = COPY[mode];
  return (
    <Shell>
      <PageHeader
        back={{ href: "/", label: <Tx en="Home" /> }}
        eyebrow={<Tx en={copy.eyebrow} />}
        title={<Tx en={copy.indexTitle} />}
        description={<Tx en={copy.indexSubtitle} />}
      >
        <Link
          href={PRACTICE_PATH[OTHER[mode]]}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#D6D6CF] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#191919] shadow-[0_1px_2px_rgba(25,25,25,0.06)] transition-colors hover:bg-[#F5F5F1]"
        >
          {mode === "reading" ? <Headphones size={15} /> : <BookOpen size={15} />}
          <Tx en={copy.switchLabel} />
        </Link>
      </PageHeader>

      <section className="px-5 sm:px-8 py-12 sm:py-14">
        <div className="max-w-5xl mx-auto grid gap-5 md:grid-cols-3">
          {PRACTICE_PROFESSIONS[mode].map((p) => {
            const Icon = CATEGORY_ICON[p.category];
            const accent = CATEGORY_COLOR[p.category];
            const levels = [...new Set(p.stories.map((s) => s.level))].join(" · ");
            return (
              <Link
                key={p.slug}
                href={practiceProfessionPath(mode, p.slug)}
                className="group flex flex-col rounded-2xl border border-[#EAEAE5] bg-white p-6 shadow-[0_1px_2px_rgba(25,25,25,0.05)] transition-all hover:border-[#D6D6CF] hover:shadow-[0_10px_28px_-10px_rgba(25,25,25,0.14)]"
              >
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF2FE]"
                  style={{ color: accent }}
                >
                  <Icon size={21} />
                </span>
                <h2 className="mt-4 text-[20px] font-bold tracking-[-0.02em] text-[#191919]">
                  <ProfName slug={p.slug} en={p.nameEn} />
                </h2>
                <p className="mt-0.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#686863]">
                  {p.nameDe}
                </p>
                <p className="mt-3.5 text-[14px] leading-relaxed flex-1 text-[#4A4A46]">
                  {p.intro}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <ReadingChip>
                    <Tx en="{n} stories" vars={{ n: p.stories.length }} />
                  </ReadingChip>
                  <ReadingChip>{levels}</ReadingChip>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2546E8]">
                  <Tx en={copy.start} />{" "}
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

  return (
    <Shell>
      <PageHeader
        back={{ href: PRACTICE_PATH[mode], label: <Tx en={mode === "reading" ? "All reading" : "All listening"} /> }}
        eyebrow={
          <Tx
            en={mode === "reading" ? "Reading practice · {de}" : "Listening practice · {de}"}
            vars={{ de: p.nameDe }}
          />
        }
        title={<Tx en="{name} stories" prof={{ slug: p.slug, en: p.nameEn }} />}
        description={p.intro}
      >
        <Link
          href={`/test/${p.slug}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2546E8] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_1px_2px_rgba(22,45,158,0.28)] transition-colors hover:bg-[#1C3AD2]"
        >
          <GraduationCap size={15} /> <Tx en="Take the {name} test" prof={{ slug: p.slug, en: p.nameEn }} />
        </Link>
        <Link
          href={`/vocabulary/${p.slug}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#D6D6CF] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#191919] shadow-[0_1px_2px_rgba(25,25,25,0.06)] transition-colors hover:bg-[#F5F5F1]"
        >
          <Layers size={15} /> <Tx en="{name} vocabulary" prof={{ slug: p.slug, en: p.nameEn }} />
        </Link>
        <Link
          href={practiceProfessionPath(OTHER[mode], p.slug)}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#D6D6CF] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#191919] shadow-[0_1px_2px_rgba(25,25,25,0.06)] transition-colors hover:bg-[#F5F5F1]"
        >
          {mode === "reading" ? <Headphones size={15} /> : <BookOpen size={15} />}
          <Tx en={copy.switchLabel} />
        </Link>
      </PageHeader>

      <section className="px-5 sm:px-8 py-12 sm:py-14">
        <ol className="max-w-5xl mx-auto flex flex-col gap-3.5">
          {p.stories.map((s, i) => (
            <li key={s.slug}>
              <Link
                href={practiceStoryPath(mode, p.slug, s.slug)}
                className="group flex items-center gap-4 sm:gap-5 rounded-2xl border border-[#EAEAE5] bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(25,25,25,0.04)] transition-all hover:border-[#D6D6CF] hover:shadow-[0_10px_28px_-10px_rgba(25,25,25,0.12)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F5F1] text-[13px] font-bold tabular-nums text-[#686863] group-hover:bg-[#EFF2FE] group-hover:text-[#2546E8] transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 min-w-0">
                  <h2 className="text-[18px] font-bold tracking-[-0.015em] text-[#191919] group-hover:text-[#2546E8] transition-colors">
                    {s.title}
                  </h2>
                  <p className="mt-0.5 text-[14px] text-[#4A4A46]">
                    {s.titleEn}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <ReadingChip>{s.level}</ReadingChip>
                    <ReadingChip>
                      {mode === "reading" ? (
                        <Tx en="{n} words" vars={{ n: wordCount(s.text) }} />
                      ) : (
                        <Tx en="about {n} min" vars={{ n: Math.max(1, Math.round(wordCount(s.text) / 110)) }} />
                      )}
                    </ReadingChip>
                    <ReadingChip>
                      <Tx en="{n} questions" vars={{ n: s.questions.length }} />
                    </ReadingChip>
                  </div>
                </div>
                <ArrowRight
                  size={18}
                  className="shrink-0 text-[#2546E8] transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </Shell>
  );
}
