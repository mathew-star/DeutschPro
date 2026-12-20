import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { t } from "@/lib/design/tokens";
import { allExamSectionParams, examSectionPath, getExamSection, mockExamPath, sectionSummary } from "@/lib/public/exam";
import { Tx, TxAny, TxSummary } from "@/components/site/tx";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, PageHeader } from "@/components/public/page-header";
import { ExamSectionRunner } from "@/components/public/exam/exam-section-runner";
import { WritingRunner } from "@/components/public/exam/writing-runner";
import { SpeakingRunner } from "@/components/public/exam/speaking-runner";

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
    description: found.section.speaking
      ? `Timed German ${found.mock.level} speaking practice in exam format: answer out loud and get AI marks on what you said.`
      : found.section.writing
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
        <PageHeader
          back={{ href: mockExamPath(m.slug), label: <TxAny en={m.title} /> }}
          eyebrow={<Tx en="Mock exam {level} · Part {i} of {n}" vars={{ level: m.level, i: index + 1, n: m.sections.length }} />}
          title={
            <>
              <TxAny en={s.title} /> · <span lang="de">{s.titleDe}</span>
            </>
          }
        >
          <ReadingChip onInk>
            <Tx en="{n} minutes" vars={{ n: s.minutes }} />
          </ReadingChip>
          <ReadingChip onInk>
            <TxSummary summary={sectionSummary(s)} />
          </ReadingChip>
          {s.writing || s.speaking ? (
            <ReadingChip onInk>
              <Tx en="Marked by AI" />
            </ReadingChip>
          ) : null}
        </PageHeader>
        <section className="px-5 sm:px-8 py-12">
          {s.speaking ? (
            <SpeakingRunner mockSlug={m.slug} mockTitle={m.title} level={m.level} section={s} />
          ) : s.writing ? (
            <WritingRunner mockSlug={m.slug} mockTitle={m.title} level={m.level} section={s} />
          ) : (
            <ExamSectionRunner
              mockSlug={m.slug}
              mockTitle={m.title}
              level={m.level}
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
