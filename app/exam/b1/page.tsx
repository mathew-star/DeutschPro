import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { EXAM_PATH, MOCK_EXAMS, mockExamPath, sectionQuestions } from "@/lib/public/exam";
import { B1_FAQ, B1_FORMATS, B1_GUIDE_PATH, GOETHE_B1_PRACTICE_URL, TELC_URL } from "@/lib/public/exam/b1-guide";
import { SITE_URL } from "@/lib/public/site-url";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { PageHeader, ReadingChip } from "@/components/public/page-header";

export const metadata: Metadata = {
  title: "Free German B1 mock test online: Goethe & telc format, AI feedback",
  description:
    "Two free full German B1 mock exams: reading, listening, Sprachbausteine, writing and speaking, with instant marking and AI feedback on writing and speaking. No sign-up. Plus Goethe vs telc B1 format and pass marks.",
  alternates: { canonical: `${SITE_URL}${B1_GUIDE_PATH}` },
};

const B1_MOCKS = MOCK_EXAMS.filter((m) => m.level === "B1");

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: B1_FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const heading = { color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" } as const;

export default function B1GuidePage() {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(FAQ_JSON_LD) }} />
      <PublicHeader />
      <main className="flex-1">
        <PageHeader
          back={{ href: EXAM_PATH, label: "All mock exams" }}
          eyebrow="German B1 · free mock test"
          title="Free German B1 mock test online"
          description={`WortSchicht has ${B1_MOCKS.length} free, full German B1 mock exams in the style of Goethe and telc: reading, listening, Sprachbausteine, writing and speaking. Reading, listening and grammar are marked straight away; an AI marks your writing and speaking with corrections. No sign-up.`}
        />

        <section className="px-5 sm:px-8 py-12">
          <div className="max-w-5xl mx-auto flex flex-col gap-5">
            {B1_MOCKS.map((m) => {
              const minutes = m.sections.reduce((n, s) => n + s.minutes, 0);
              const questions = m.sections.reduce((n, s) => n + sectionQuestions(s).length, 0);
              return (
                <Link
                  key={m.slug}
                  href={mockExamPath(m.slug)}
                  className="group flex flex-col gap-4 p-6 sm:p-8 transition-colors hover:bg-[#E4DCC7] sm:flex-row sm:items-center"
                  style={{ border: `1px solid ${t.line}`, borderTop: `3px solid ${t.signal}` }}
                >
                  <div className="flex-1">
                    <h2 className="text-[22px] font-bold" style={heading}>
                      {m.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-[14px] leading-relaxed" style={{ color: t.ink }}>
                      {m.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {m.sections.map((s) => (
                        <ReadingChip key={s.id}>{s.titleDe}</ReadingChip>
                      ))}
                      <ReadingChip>{questions} questions</ReadingChip>
                      <ReadingChip>{minutes} min</ReadingChip>
                    </div>
                  </div>
                  <span
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold"
                    style={{ color: t.signal }}
                  >
                    Start <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="px-5 sm:px-8 pb-12">
          <div className="max-w-5xl mx-auto text-[15px] leading-relaxed" style={{ color: t.ink }}>
            <h2 className="mb-2 text-[22px] font-bold" style={heading}>
              Goethe B1 vs telc B1: format and pass marks
            </h2>
            <p className="mb-6 max-w-3xl">
              Both exams test the same B1 level, but they are built differently. Pick the format of the exam you will
              take, and check the provider&apos;s website for the current rules before you book.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {B1_FORMATS.map((f) => (
                <div key={f.name} className="p-6" style={{ border: `1px solid ${t.line}` }}>
                  <h3 className="mb-3 text-[17px] font-bold">{f.name}</h3>
                  <table className="w-full text-[14px]">
                    <tbody>
                      {f.parts.map((p) => (
                        <tr key={p.name} style={{ borderTop: `1px solid ${t.line}` }}>
                          <td className="py-2 pr-3">{p.name}</td>
                          <td className="py-2 text-right whitespace-nowrap">{p.minutes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="mt-3 text-[14px]">
                    <strong>Pass:</strong> {f.pass}.
                  </p>
                  <p className="mt-1 text-[14px]" style={{ color: t.graphite }}>
                    {f.note}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-[14px]">
              Our B1 mocks follow the telc layout, with a Sprachbausteine part, and also prepare you for Goethe: the
              reading, listening, writing and speaking tasks are the same kinds of tasks. For official sample papers,
              see the{" "}
              <a href={GOETHE_B1_PRACTICE_URL} className="underline" rel="noopener" target="_blank">
                Goethe-Institut B1 practice materials
              </a>{" "}
              and{" "}
              <a href={TELC_URL} className="underline" rel="noopener" target="_blank">
                telc
              </a>
              .
            </p>
          </div>
        </section>

        <section className="px-5 sm:px-8 pb-16">
          <div className="max-w-5xl mx-auto" style={{ color: t.ink }}>
            <h2 className="mb-4 text-[22px] font-bold" style={heading}>
              Questions about the German B1 exam
            </h2>
            <div className="flex flex-col gap-5">
              {B1_FAQ.map(({ q, a }) => (
                <div key={q}>
                  <h3 className="text-[16px] font-bold">{q}</h3>
                  <p className="mt-1 max-w-3xl text-[15px] leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-[14px]" style={{ color: t.graphite }}>
              Working in care? Try the{" "}
              <Link href={mockExamPath("pflege-1")} className="underline">
                Pflege B1·B2 mock exam
              </Link>{" "}
              or see{" "}
              <Link href={EXAM_PATH} className="underline">
                all mock exams from A1 to C1
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
