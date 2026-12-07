import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardCheck } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { MOCK_EXAMS, mockExamPath, sectionQuestions } from "@/lib/public/exam";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, ReadingHero } from "@/components/public/reading-hero";

export const metadata: Metadata = {
  title: "Free German B1 mock exam online",
  description:
    "Practise for your German B1 exam with a timed mock exam: reading, listening, grammar and writing with AI feedback, with a result for each part. Free, no sign-up.",
  alternates: { canonical: `${SITE_URL}/exam` },
};

export default function ExamIndexPage() {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <PublicHeader />
      <main className="flex-1">
        <ReadingHero
          back={{ href: "/", label: "Home" }}
          eyebrow="Mock exams · B1"
          accent={t.signal}
          icon={<ClipboardCheck size={24} style={{ color: t.signal }} />}
          title="Practise the real exam, part by part"
          subtitle="Timed mock exams in the style of German B1 exams such as Goethe-Zertifikat B1 and telc B1. Reading, listening and grammar are marked straight away, and the AI marks your writing with corrections, with a result for each part."
        />

        <section className="px-5 sm:px-8 py-14">
          <div className="max-w-5xl mx-auto flex flex-col gap-5">
            {MOCK_EXAMS.map((m) => {
              const minutes = m.sections.reduce((n, s) => n + s.minutes, 0);
              const questions = m.sections.reduce((n, s) => n + sectionQuestions(s).length, 0);
              const tasks = m.sections.reduce((n, s) => n + (s.writing?.length ?? 0), 0);
              return (
                <Link
                  key={m.slug}
                  href={mockExamPath(m.slug)}
                  className="group flex flex-col gap-4 p-6 sm:p-8 transition-colors hover:bg-[#E4DCC7] sm:flex-row sm:items-center"
                  style={{ border: `1px solid ${t.line}`, borderTop: `3px solid ${t.signal}` }}
                >
                  <div className="flex-1">
                    <h2 className="text-[22px] font-bold" style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}>
                      {m.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-[14px] leading-relaxed" style={{ color: t.ink }}>
                      {m.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <ReadingChip>{m.level}</ReadingChip>
                      {m.sections.map((s) => (
                        <ReadingChip key={s.id}>{s.titleDe}</ReadingChip>
                      ))}
                      <ReadingChip>{questions} questions</ReadingChip>
                      {tasks > 0 ? <ReadingChip>{tasks} writing tasks</ReadingChip> : null}
                      <ReadingChip>{minutes} min</ReadingChip>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold" style={{ color: t.signal }}>
                    Open <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}

            <div className="mt-6 grid gap-6 text-[14px] leading-relaxed md:grid-cols-2" style={{ color: t.ink }}>
              <div>
                <h2 className="mb-2 font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
                  Coming next
                </h2>
                <p>Speaking practice, more B1 mocks and a nursing mock exam in the style of telc Deutsch B1·B2 Pflege.</p>
              </div>
              <div>
                <h2 className="mb-2 font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
                  Please note
                </h2>
                <p>
                  These are WortSchicht practice exams with our own texts and questions. They are not official Goethe-Institut or telc
                  exams, and the score is a guide, not a certificate.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
