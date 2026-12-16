import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap, Globe } from "lucide-react";
import { getActiveProfessions } from "@/lib/public/content";
import { t, CATEGORY_COLOR, CATEGORY_LABEL } from "@/lib/design/tokens";
import { CATEGORY_ICON } from "@/lib/design/category-icons";
import { PublicHeader, PublicFooter } from "@/components/public/site-chrome";

// Content only changes through the admin panel, whose actions revalidate these
// pages on demand; the hourly window is just a safety net.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Take a German Test — General & Profession",
  description:
    "Test your German for free. Choose a general proficiency test or a profession-specific test, set your difficulty and timer, and get an AI-powered CEFR insight.",
  alternates: { canonical: "/test" },
};

export default async function TestHubPage() {
  let professions: Awaited<ReturnType<typeof getActiveProfessions>> = [];
  try {
    professions = await getActiveProfessions();
  } catch {
    professions = [];
  }

  return (
    <div className="landing-base flex min-h-screen flex-col antialiased" style={{ background: t.paper }}>
      <PublicHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="px-5 sm:px-8 pt-7 pb-8 sm:pt-14 sm:pb-12 relative" style={{ background: t.ink }}>
          <div className="absolute inset-0 blueprint-grid-ink pointer-events-none opacity-50" />
          <div className="max-w-5xl mx-auto relative z-10">
            <p className="font-mono-tag text-[12px] uppercase mb-3 sm:mb-4" style={{ color: t.signalOnInk }}>
              § Test your German
            </p>
            <h1
              className="font-bold leading-[1.05] max-w-3xl"
              style={{
                fontSize: "clamp(2rem, 5vw, 3rem)",
                color: t.prose,
                fontFamily: "var(--font-unbounded), sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              Find your level. <span style={{ color: t.signalOnInk }}>Free, in minutes.</span>
            </h1>
            <p className="mt-3 sm:mt-5 max-w-2xl text-[16px] leading-relaxed" style={{ color: t.fog }}>
              Pick a general proficiency test or one built around your trade. Set
              the number of questions and a timer, then get a CEFR estimate and a
              personalised AI insight at the end. No sign-up.
            </p>
          </div>
        </section>

        {/* General test */}
        <section className="px-5 sm:px-8 pt-6 pb-10 sm:py-14">
          <div className="max-w-5xl mx-auto">
            <Link href="/test/general" className="block group">
              <div
                className="corner-brackets relative flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 p-5 sm:p-8 transition-transform group-hover:-translate-y-0.5 group-active:scale-[0.99]"
                style={{ background: t.ink, border: `1px solid ${t.signal}` }}
              >
                <div
                  className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center"
                  style={{ border: `1.5px solid ${t.signal}` }}
                >
                    <Globe size={26} style={{ color: t.signalOnInk }} />
                </div>
                <div className="flex-1">
                  <p className="font-mono-tag text-[11px] uppercase mb-1" style={{ color: t.signalOnInk }}>
                    Recommended starting point
                  </p>
                  <h2
                    className="font-bold text-[20px]"
                    style={{ color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}
                  >
                    General German proficiency test
                  </h2>
                  <p className="mt-1.5 text-[14px]" style={{ color: t.fog }}>
                    Grammar, vocabulary, reading and comprehension across all CEFR levels.
                  </p>
                </div>
                <span
                  className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 px-5 py-3 text-[15px] sm:text-[13px] font-semibold shrink-0"
                  style={{ background: t.signal, color: t.prose }}
                >
                  Configure test
                  <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* Profession tests */}
        <section className="px-5 sm:px-8 pb-12 sm:pb-20">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2.5 mb-6">
              <GraduationCap size={18} style={{ color: t.ink }} />
              <h2
                className="font-bold"
                style={{
                  fontSize: "clamp(1.3rem, 3vw, 1.8rem)",
                  color: t.ink,
                  fontFamily: "var(--font-unbounded), sans-serif",
                }}
              >
                Test by profession
              </h2>
            </div>

            {professions.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-16 text-center"
                style={{ border: `1px dashed ${t.line}` }}
              >
                <p
                  className="text-base font-semibold"
                  style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
                >
                  Profession tests are on the way
                </p>
                <p className="mt-2 max-w-sm text-sm" style={{ color: t.graphite }}>
                  In the meantime, take the general German test to find your level.
                </p>
                <Link
                  href="/test/general"
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold"
                  style={{ background: t.signal, color: t.prose }}
                >
                  Start general test
                  <ArrowRight size={15} />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
                {professions.map((prof) => {
                  const color = CATEGORY_COLOR[prof.category];
                  const Icon = CATEGORY_ICON[prof.category];
                  return (
                    <Link
                      key={prof.id}
                      href={`/test/${prof.slug}`}
                      className="block h-full group"
                    >
                      <div
                        className="corner-brackets relative flex items-center gap-4 p-4 sm:flex-col sm:items-stretch sm:gap-0 sm:p-5 h-full transition-transform group-hover:-translate-y-1 group-active:scale-[0.99]"
                        style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}
                      >
                        <div className="flex shrink-0 items-start justify-between sm:mb-5">
                          <div
                            className="w-10 h-10 flex items-center justify-center"
                            style={{ border: `1.5px solid ${color}55` }}
                          >
                            <Icon size={18} style={{ color }} />
                          </div>
                          <span className="hidden sm:inline font-mono-tag text-[10px] uppercase" style={{ color: t.graphite }}>
                            {CATEGORY_LABEL[prof.category]}
                          </span>
                        </div>
                        <span className="min-w-0 flex-1 sm:flex-none">
                        <span
                          className="font-semibold text-[15px] mb-1 block"
                          style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
                        >
                          {prof.nameEn}
                        </span>
                        <span className="font-mono-tag text-[12px] sm:mb-4 block" style={{ color }}>
                          {prof.nameDe}
                        </span>
                        </span>
                        <ArrowRight size={18} aria-hidden className="shrink-0 sm:hidden" style={{ color: t.graphite }} />
                        <div
                          className="mt-auto hidden sm:flex items-center justify-between pt-3"
                          style={{ borderTop: `1px solid ${t.line}` }}
                        >
                          <span className="font-mono-tag text-[10px] uppercase" style={{ color: t.graphite }}>
                            Profession test
                          </span>
                          <span
                            className="flex items-center gap-1 text-[12px] font-semibold"
                            style={{ color: t.ink }}
                          >
                            Start
                            <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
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
