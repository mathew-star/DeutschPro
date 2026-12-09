import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, SpellCheck } from "lucide-react";
import { GRAMMAR_TOPICS, grammarTopicPath } from "@/lib/public/grammar";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, ReadingHero } from "@/components/public/reading-hero";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "German grammar, simply explained",
  description:
    "German grammar in plain English: der, die, das, word order, modal verbs, Akkusativ, Dativ and Perfekt, with tables, examples from German workplaces and five check questions per topic.",
  alternates: { canonical: `${SITE_URL}/grammar` },
};

const COMING_SOON = [
  "weil, dass, wenn",
  "Separable verbs: anrufen, aufstehen",
  "in, an, auf: Akkusativ or Dativ?",
  "Adjective endings",
];

export default function GrammarIndexPage() {
  return (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <ReadingHero
          back={{ href: "/", label: "Home" }}
          eyebrow="Grammar · A1–B1"
          accent="#2546E8"
          icon={<SpellCheck size={24} />}
          title="German grammar, simply explained"
          subtitle="One rule at a time, in plain English. Each topic has a short explanation, tables, examples from German workplaces and five questions to check yourself."
        />

        <section className="px-5 sm:px-8 py-12 sm:py-14">
          <div className="max-w-5xl mx-auto grid gap-5 md:grid-cols-3">
            {GRAMMAR_TOPICS.map((t, i) => (
              <Link
                key={t.slug}
                href={grammarTopicPath(t.slug)}
                className="group flex flex-col rounded-2xl border border-[#EAEAE5] bg-white p-6 shadow-[0_1px_2px_rgba(25,25,25,0.05)] transition-all hover:border-[#D6D6CF] hover:shadow-[0_10px_28px_-10px_rgba(25,25,25,0.14)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF2FE] text-[15px] font-bold tabular-nums text-[#2546E8]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-4 text-[20px] font-bold tracking-[-0.02em] text-[#191919]">{t.title}</h2>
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

          <div className="max-w-5xl mx-auto mt-10 rounded-2xl border border-dashed border-[#D6D6CF] p-6">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">Coming soon</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {COMING_SOON.map((c) => (
                <li key={c}>
                  <ReadingChip>{c}</ReadingChip>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
