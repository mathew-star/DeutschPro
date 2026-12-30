import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { MOCK_EXAMS, mockExamPath, sectionQuestions } from "@/lib/public/exam";
import { EXAM_GUIDES, examGuidePath } from "@/lib/public/exam/guides";
import { Tx, TxAny } from "@/components/site/tx";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, PageHeader } from "@/components/public/page-header";

export const metadata: Metadata = {
  title: "Free German mock exams A1, A2, B1, B2, C1 online: Goethe & telc style",
  description:
    "Free German practice exams from A1 to C1 in the style of Goethe-Zertifikat and telc: timed reading, listening, grammar and writing with AI feedback. Not an official exam. No sign-up.",
  alternates: { canonical: `${SITE_URL}/exam` },
};

export default function ExamIndexPage() {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <PublicHeader />
      <main className="flex-1">
        <PageHeader
          back={{ href: "/", label: <Tx en="Home" /> }}
          eyebrow={<Tx en="Mock exams · A1 to C1" />}
          title={<Tx en="Practise the real exam, part by part" />}
          description={
            <Tx en="Timed mock exams from A1 to C1 in the style of German exams such as Goethe-Zertifikat and telc. Reading, listening and grammar are marked straight away, and the AI marks your writing and speaking with corrections, with a result for each part." />
          }
        />

        <section className="px-5 sm:px-8 py-14">
          <div className="max-w-5xl mx-auto flex flex-col gap-5">
            <p className="text-[14px]" style={{ color: t.ink }}>
              <TxAny en="Exam guides with formats and pass marks:" />{" "}
              {EXAM_GUIDES.map((g, i) => (
                <span key={g.slug}>
                  {i > 0 ? " · " : ""}
                  <Link href={examGuidePath(g.slug)} className="font-semibold underline" style={{ color: t.signal }}>
                    {g.slug === "pflege" ? "Pflege B1·B2" : g.slug.toUpperCase()}
                  </Link>
                </span>
              ))}
            </p>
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
                      <TxAny en={m.title} />
                    </h2>
                    <p className="mt-3 max-w-2xl text-[14px] leading-relaxed" style={{ color: t.ink }}>
                      <TxAny en={m.description} />
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <ReadingChip>{m.level}</ReadingChip>
                      {m.sections.map((s) => (
                        <ReadingChip key={s.id}>{s.titleDe}</ReadingChip>
                      ))}
                      <ReadingChip>
                        <Tx en="{n} questions" vars={{ n: questions }} />
                      </ReadingChip>
                      {tasks > 0 ? (
                        <ReadingChip>
                          <Tx en={tasks === 1 ? "{n} writing task" : "{n} writing tasks"} vars={{ n: tasks }} />
                        </ReadingChip>
                      ) : null}
                      <ReadingChip>
                        <Tx en="{n} min" vars={{ n: minutes }} />
                      </ReadingChip>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold" style={{ color: t.signal }}>
                    <Tx en="Open" /> <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}

            <div className="mt-6 grid gap-6 text-[14px] leading-relaxed md:grid-cols-2" style={{ color: t.ink }}>
              <div>
                <h2 className="mb-2 font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
                  <Tx en="Coming next" />
                </h2>
                <p>
                  <Tx en="More mocks for every level and a nursing mock exam in the style of telc Deutsch B1·B2 Pflege." />
                </p>
              </div>
              <div>
                <h2 className="mb-2 font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
                  <Tx en="Please note" />
                </h2>
                <p>
                  <Tx en="These are WortSchicht practice exams with our own texts and questions. They are not official Goethe-Institut or telc exams, and the score is a guide, not a certificate." />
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
