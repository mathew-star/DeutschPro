import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClipboardCheck } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { EXAM_PATH, MOCK_EXAMS, getMockExam, mockExamPath, sectionQuestions } from "@/lib/public/exam";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, ReadingHero } from "@/components/public/reading-hero";
import { ExamOverview } from "@/components/public/exam/exam-overview";

export const dynamicParams = false;

export function generateStaticParams() {
  return MOCK_EXAMS.map((m) => ({ mock: m.slug }));
}

type Props = { params: Promise<{ mock: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { mock } = await params;
  const m = getMockExam(mock);
  if (!m) return {};
  return {
    title: `${m.title}: free German ${m.level} practice exam`,
    description: `${m.description} Timed, marked automatically, free.`,
    alternates: { canonical: `${SITE_URL}${mockExamPath(m.slug)}` },
  };
}

export default async function MockExamPage({ params }: Props) {
  const { mock } = await params;
  const m = getMockExam(mock);
  if (!m) notFound();
  const minutes = m.sections.reduce((n, s) => n + s.minutes, 0);

  return (
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <PublicHeader />
      <main className="flex-1">
        <ReadingHero
          back={{ href: EXAM_PATH, label: "All mock exams" }}
          eyebrow={`Mock exam · ${m.level}`}
          accent={t.signal}
          icon={<ClipboardCheck size={24} style={{ color: t.signal }} />}
          title={m.title}
          subtitle="Do the parts in order, like the real exam, or one at a time. Your results stay on this device."
        >
          <ReadingChip onInk>{m.sections.length} parts</ReadingChip>
          <ReadingChip onInk>{minutes} min in total</ReadingChip>
        </ReadingHero>
        <section className="px-5 sm:px-8 py-14">
          <div className="max-w-3xl mx-auto">
            <ExamOverview
              mockSlug={m.slug}
              sections={m.sections.map((s) => ({
                id: s.id,
                title: s.title,
                titleDe: s.titleDe,
                minutes: s.minutes,
                questions: sectionQuestions(s).length,
              }))}
            />
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
