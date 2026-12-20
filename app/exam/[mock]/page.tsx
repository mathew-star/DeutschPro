import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { t } from "@/lib/design/tokens";
import { EXAM_PATH, MOCK_EXAMS, getMockExam, mockExamPath, sectionSummary } from "@/lib/public/exam";
import { Tx, TxAny } from "@/components/site/tx";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, PageHeader } from "@/components/public/page-header";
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
        <PageHeader
          back={{ href: EXAM_PATH, label: <Tx en="All mock exams" /> }}
          eyebrow={<Tx en="Mock exam · {level}" vars={{ level: m.level }} />}
          title={<TxAny en={m.title} />}
          description={<Tx en="Do the parts in order, like the real exam, or one at a time. Your results stay on this device." />}
        >
          <ReadingChip onInk>
            <Tx en="{n} parts" vars={{ n: m.sections.length }} />
          </ReadingChip>
          <ReadingChip onInk>
            <Tx en="{n} min in total" vars={{ n: minutes }} />
          </ReadingChip>
        </PageHeader>
        <section className="px-5 sm:px-8 py-14">
          <div className="max-w-3xl mx-auto">
            <ExamOverview
              mockSlug={m.slug}
              level={m.level}
              sections={m.sections.map((s) => ({
                id: s.id,
                title: s.title,
                titleDe: s.titleDe,
                minutes: s.minutes,
                summary: sectionSummary(s),
              }))}
            />
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
