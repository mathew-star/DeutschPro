import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Globe } from "lucide-react";
import { getActiveProfessions, getGeneralVocabCount } from "@/lib/public/content";
import { t, CATEGORY_COLOR, CATEGORY_LABEL } from "@/lib/design/tokens";
import { CATEGORY_ICON } from "@/lib/design/category-icons";
import { PublicHeader, PublicFooter } from "@/components/public/site-chrome";

// Content only changes through the admin panel, whose actions revalidate these
// pages on demand; the hourly window is just a safety net.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "German Vocabulary by Profession",
  description:
    "Browse job-specific German vocabulary for nurses, electricians, mechanics and more. Real words used on the job, with pronunciation and example sentences.",
  alternates: { canonical: "/vocabulary" },
};

async function loadProfessions() {
  const [professions, generalVocabCount] = await Promise.all([
    getActiveProfessions(),
    getGeneralVocabCount(),
  ]);
  return { professions, generalVocabCount };
}

export default async function VocabularyIndexPage() {
  const { professions, generalVocabCount } = await loadProfessions();

  return (
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <PublicHeader />

      <main className="flex-1">
        <section className="px-5 sm:px-8 pt-7 pb-6 sm:pt-16 sm:pb-12">
          <div className="max-w-6xl mx-auto">
            <p className="font-mono-tag text-[12px] uppercase mb-3 sm:mb-4" style={{ color: t.signal }}>
              § Vocabulary library
            </p>
            <h1
              className="font-bold leading-[1.05] max-w-3xl"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.2rem)",
                color: t.ink,
                fontFamily: "var(--font-unbounded), sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              The German you actually <span style={{ color: t.signal }}>use at work.</span>
            </h1>
            <p className="mt-3 sm:mt-5 max-w-xl text-[16px] leading-relaxed" style={{ color: t.graphite }}>
              Start with everyday German, then dive into your trade. Every list
              includes pronunciation and example sentences. Free, no sign-up.
            </p>
          </div>
        </section>

        <section className="px-5 sm:px-8 pb-12 sm:pb-24">
          <div className="max-w-6xl mx-auto">
            {professions.length === 0 && generalVocabCount === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-24 text-center"
                style={{ border: `1px dashed ${t.line}` }}
              >
                <p
                  className="text-lg font-semibold"
                  style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
                >
                  Vocabulary is on its way
                </p>
                <p className="mt-2 max-w-sm text-sm" style={{ color: t.graphite }}>
                  Word lists are being prepared. Check back shortly.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
                <Link
                  href="/vocabulary/general"
                  className="corner-brackets group relative flex items-center gap-3.5 p-4 sm:flex-col sm:items-stretch sm:gap-0 sm:p-5 active:scale-[0.99] transition-transform"
                  style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}
                >
                  <div className="absolute top-0 left-5 right-5 h-[2px]" style={{ background: t.signal, opacity: 0.7 }} />
                  <div className="flex shrink-0 items-start justify-between sm:mb-5">
                    <div className="w-10 h-10 flex items-center justify-center" style={{ border: `1.5px solid ${t.signal}55` }}>
                      <Globe size={18} style={{ color: t.signal }} />
                    </div>
                    <span className="hidden sm:inline font-mono-tag text-[10px]" style={{ color: t.graphite }}>
                      {generalVocabCount} {generalVocabCount === 1 ? "term" : "terms"}
                    </span>
                  </div>
                  <span className="min-w-0 flex-1 sm:flex-none">
                  <span className="font-semibold text-[15px] mb-1 block" style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}>
                    General German
                  </span>
                  <span className="font-mono-tag text-[12px] sm:mb-3 block" style={{ color: t.signal }}>
                    Allgemein
                  </span>
                  <p className="hidden sm:block text-[13px] leading-relaxed mb-5 line-clamp-2" style={{ color: t.graphite }}>
                    Everyday words and phrases for life and work in Germany — not tied to a single trade.
                  </p>
                  </span>
                  <ChevronRight size={18} aria-hidden className="shrink-0 sm:hidden" style={{ color: t.graphite }} />
                  <div className="mt-auto hidden sm:flex items-center justify-between pt-3" style={{ borderTop: `1px solid ${t.line}` }}>
                    <span className="font-mono-tag text-[10px] uppercase" style={{ color: t.graphite }}>
                      General
                    </span>
                    <span className="flex items-center gap-1 text-[12px] font-semibold" style={{ color: t.ink }}>
                      Browse
                      <ChevronRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
                {professions.map((prof) => {
                  const color = CATEGORY_COLOR[prof.category];
                  const Icon = CATEGORY_ICON[prof.category];
                  return (
                    <Link
                      key={prof.id}
                      href={`/vocabulary/${prof.slug}`}
                      className="corner-brackets group relative flex items-center gap-3.5 p-4 sm:flex-col sm:items-stretch sm:gap-0 sm:p-5 active:scale-[0.99] transition-transform"
                      style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}
                    >
                      <div className="absolute top-0 left-5 right-5 h-[2px]" style={{ background: color, opacity: 0.7 }} />
                      <div className="flex shrink-0 items-start justify-between sm:mb-5">
                        <div className="w-10 h-10 flex items-center justify-center" style={{ border: `1.5px solid ${color}55` }}>
                          <Icon size={18} style={{ color }} />
                        </div>
                        <span className="hidden sm:inline font-mono-tag text-[10px]" style={{ color: t.graphite }}>
                          {prof.vocabCount} {prof.vocabCount === 1 ? "term" : "terms"}
                        </span>
                      </div>
                      <span className="min-w-0 flex-1 sm:flex-none">
                      <span className="font-semibold text-[15px] mb-1 block" style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}>
                        {prof.nameEn}
                      </span>
                      <span className="font-mono-tag text-[12px] sm:mb-3 block" style={{ color }}>
                        {prof.nameDe}
                      </span>
                      <p className="hidden sm:block text-[13px] leading-relaxed mb-5 line-clamp-2" style={{ color: t.graphite }}>
                        {prof.description}
                      </p>
                      </span>
                      <ChevronRight size={18} aria-hidden className="shrink-0 sm:hidden" style={{ color: t.graphite }} />
                      <div className="mt-auto hidden sm:flex items-center justify-between pt-3" style={{ borderTop: `1px solid ${t.line}` }}>
                        <span className="font-mono-tag text-[10px] uppercase" style={{ color: t.graphite }}>
                          {CATEGORY_LABEL[prof.category]}
                        </span>
                        <span className="flex items-center gap-1 text-[12px] font-semibold" style={{ color: t.ink }}>
                          Browse
                          <ChevronRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
