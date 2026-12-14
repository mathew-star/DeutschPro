import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, SpellCheck } from "lucide-react";
import { GRAMMAR_LEVELS, GRAMMAR_TOPICS, grammarTopicPath } from "@/lib/public/grammar";
import { ROADMAP_PATH } from "@/lib/public/roadmap";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, ReadingHero } from "@/components/public/reading-hero";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "German grammar, simply explained",
  description:
    "German grammar from A1 to C1 in plain English: articles, word order, cases, tenses, Konjunktiv, passive and formal style, with tables, examples from German workplaces and five check questions per topic.",
  alternates: { canonical: `${SITE_URL}/grammar` },
};

export default function GrammarIndexPage() {
  return (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <ReadingHero
          back={{ href: "/", label: "Home" }}
          eyebrow="Grammar · A1–C1"
          accent="#2546E8"
          icon={<SpellCheck size={24} />}
          title="German grammar, simply explained"
          subtitle={`${GRAMMAR_TOPICS.length} lessons, one rule at a time, in plain English. Each has a short explanation, tables, examples from German workplaces and five questions to check yourself.`}
        />

        <section className="px-5 sm:px-8 py-12 sm:py-14">
          <div className="max-w-5xl mx-auto">
            <nav aria-label="Levels" className="flex flex-wrap gap-2">
              {GRAMMAR_LEVELS.map((level) => (
                <a
                  key={level}
                  href={`#${level.toLowerCase()}`}
                  className="rounded-full border border-[#EAEAE5] bg-white px-4 py-2 text-[13px] font-bold text-[#2546E8] hover:border-[#2546E8]"
                >
                  {level}
                </a>
              ))}
              <Link
                href={ROADMAP_PATH}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold text-[#4A4A46] hover:text-[#2546E8]"
              >
                Follow the A1–C1 roadmap <ArrowRight size={14} />
              </Link>
            </nav>
          </div>

          {GRAMMAR_LEVELS.map((level) => {
            const topics = GRAMMAR_TOPICS.filter((t) => t.level === level);
            if (topics.length === 0) return null;
            return (
              <div key={level} id={level.toLowerCase()} className="max-w-5xl mx-auto mt-10 scroll-mt-24">
                <h2 className="text-[24px] font-bold tracking-[-0.02em] text-[#191919]">
                  {level} <span className="text-[15px] font-semibold text-[#686863]">· {topics.length} lessons</span>
                </h2>
                <div className="mt-5 grid gap-5 md:grid-cols-3">
                  {topics.map((t, i) => (
                    <Link
                      key={t.slug}
                      href={grammarTopicPath(t.slug)}
                      className="group flex flex-col rounded-2xl border border-[#EAEAE5] bg-white p-6 shadow-[0_1px_2px_rgba(25,25,25,0.05)] transition-all hover:border-[#D6D6CF] hover:shadow-[0_10px_28px_-10px_rgba(25,25,25,0.14)]"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF2FE] text-[15px] font-bold tabular-nums text-[#2546E8]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-4 text-[20px] font-bold tracking-[-0.02em] text-[#191919]">{t.title}</h3>
                      <p className="mt-0.5 text-[13px] font-semibold text-[#686863]">{t.question}</p>
                      <p className="mt-3.5 flex-1 text-[14px] leading-relaxed text-[#4A4A46]">{t.summary}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <ReadingChip>{t.level}</ReadingChip>
                        <ReadingChip>{t.questions.length} questions</ReadingChip>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#2546E8]">
                        Learn the rule{" "}
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
