import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { t } from "@/lib/design/tokens";
import { allExamSectionParams, examSectionPath, getExamSection, mockExamPath, sectionSummary } from "@/lib/public/exam";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, ReadingHero } from "@/components/public/reading-hero";
import { ExamSectionRunner } from "@/components/public/exam/exam-section-runner";
import { WritingRunner } from "@/components/public/exam/writing-runner";

export const dynamicParams = false;

export function generateStaticParams() {
  return allExamSectionParams();
}

type Props = { params: Promise<{ mock: string; section: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { mock, section } = await params;
  const found = getExamSection(mock, section);
  if (!found) return {};
  return {
    title: `${found.mock.title}: ${found.section.title} (${found.section.titleDe})`,
    description: found.section.writing
      ? `Timed German ${found.mock.level} writing practice in exam format, with AI marks and corrections.`
      : `Timed German ${found.mock.level} ${found.section.title.toLowerCase()} practice in exam format, marked automatically.`,
    alternates: { canonical: `${SITE_URL}${examSectionPath(found.mock.slug, found.section.id)}` },
  };
}

export default async function ExamSectionPage({ params }: Props) {
  const { mock, section } = await params;
  const found = getExamSection(mock, section);
  if (!found) notFound();
  const { mock: m, section: s } = found;
  const index = m.sections.findIndex((x) => x.id === s.id);
  const next = m.sections[index + 1] ?? null;

  return (
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <PublicHeader />
      <main className="flex-1">
        <ReadingHero
          back={{ href: mockExamPath(m.slug), label: m.title }}
          eyebrow={`Mock exam ${m.level} · Part ${index + 1} of ${m.sections.length}`}
          accent={t.signal}
          title={`${s.title} · ${s.titleDe}`}
        >
          <ReadingChip onInk>{s.minutes} minutes</ReadingChip>
          <ReadingChip onInk>{sectionSummary(s)}</ReadingChip>
          {s.writing ? <ReadingChip onInk>Marked by AI</ReadingChip> : null}
        </ReadingHero>
        <section className="px-5 sm:px-8 py-12">
          {s.writing ? (
            <WritingRunner mockSlug={m.slug} mockTitle={m.title} section={s} />
          ) : (
            <ExamSectionRunner
              mockSlug={m.slug}
              mockTitle={m.title}
              section={s}
              next={next ? { id: next.id, title: next.title } : null}
            />
          )}
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
