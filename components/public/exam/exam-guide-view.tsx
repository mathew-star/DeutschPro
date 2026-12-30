import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { EXAM_PATH, mockExamPath, sectionQuestions } from "@/lib/public/exam";
import { EXAM_GUIDES, examGuidePath, guideMocks, type ExamGuide } from "@/lib/public/exam/guides";
import { SITE_URL } from "@/lib/public/site-url";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { PageHeader, ReadingChip } from "@/components/public/page-header";

const heading = { color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" } as const;

export function examGuideMetadata(guide: ExamGuide): Metadata {
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: `${SITE_URL}${examGuidePath(guide.slug)}` },
  };
}

/** A level's guide: our mocks for it, the official formats and pass marks, and a FAQ. */
export function ExamGuideView({ guide }: { guide: ExamGuide }) {
  const mocks = guideMocks(guide);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  const otherGuides = EXAM_GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }} />
      <PublicHeader />
      <main className="flex-1">
        <PageHeader
          back={{ href: EXAM_PATH, label: "All mock exams" }}
          eyebrow={guide.eyebrow}
          title={guide.title}
          description={guide.intro.replace("{n}", String(mocks.length))}
        />

        <section className="px-5 sm:px-8 py-12">
          <div className="max-w-5xl mx-auto flex flex-col gap-5">
            {mocks.map((m) => {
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
              {guide.formatsTitle}
            </h2>
            <p className="mb-6 max-w-3xl">{guide.formatsIntro}</p>
            <div className="grid gap-6 md:grid-cols-2">
              {guide.formats.map((f) => (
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
              {guide.mocksNote} For official sample papers, see{" "}
              {guide.officialLinks.map((l, i) => (
                <span key={l.href}>
                  {i > 0 ? " and " : ""}
                  <a href={l.href} className="underline" rel="noopener" target="_blank">
                    {l.label}
                  </a>
                </span>
              ))}
              .
            </p>
          </div>
        </section>

        <section className="px-5 sm:px-8 pb-16">
          <div className="max-w-5xl mx-auto" style={{ color: t.ink }}>
            <h2 className="mb-4 text-[22px] font-bold" style={heading}>
              Questions about the exam
            </h2>
            <div className="flex flex-col gap-5">
              {guide.faq.map(({ q, a }) => (
                <div key={q}>
                  <h3 className="text-[16px] font-bold">{q}</h3>
                  <p className="mt-1 max-w-3xl text-[15px] leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-[14px]" style={{ color: t.graphite }}>
              More free mock tests:{" "}
              {otherGuides.map((g, i) => (
                <span key={g.slug}>
                  {i > 0 ? " · " : ""}
                  <Link href={examGuidePath(g.slug)} className="underline">
                    {g.title.replace("Free ", "")}
                  </Link>
                </span>
              ))}{" "}
              ·{" "}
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
