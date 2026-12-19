import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { RotateCcw, BookOpen, LayoutGrid, Home } from "lucide-react";
import { getSessionResult } from "@/lib/public/test-service";
import { t } from "@/lib/design/tokens";
import { PublicHeader, PublicFooter } from "@/components/public/site-chrome";
import { PageHeader } from "@/components/public/page-header";
import { ResultSummary } from "@/components/test/result-summary";
import { AiInsightCard } from "@/components/test/ai-insight-card";
import { AnswerReview } from "@/components/test/answer-review";
import { ShareResultButton } from "@/components/test/share-result-button";
import { DownloadResultPdf } from "@/components/test/download-result-pdf";
import { ResultFeedback } from "@/components/test/result-feedback";
import { shareResultText } from "@/lib/public/share-result";
import { levelBoundNote } from "@/lib/public/test-config";
import { BASE_OPEN_GRAPH, SITE_NAME } from "@/lib/public/seo";
import { TT, TTProfession } from "@/components/test/tt";

export const dynamic = "force-dynamic";

// Deduplicates the lookup between generateMetadata and the page render.
const loadResult = cache(getSessionResult);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ token: string }>;
}): Promise<Metadata> {
  const { token } = await params;
  const view = await loadResult(token);
  if (!view) {
    return { title: "Result not found", robots: { index: false, follow: false } };
  }
  const description = shareResultText({
    cefr: view.result.cefrEstimate,
    scorePercent: view.result.scorePercent,
    professionName: view.testType === "profession" ? view.professionName : null,
    levelSuffix: levelBoundNote(view.result.cefrEstimate, view.result.levelBound)?.suffix,
  });
  return {
    title: "Your German test result",
    description,
    // Shared links get a preview card; the page itself stays out of search.
    openGraph: { ...BASE_OPEN_GRAPH, title: `German level ${view.result.cefrEstimate} | ${SITE_NAME}`, description },
    robots: { index: false, follow: false },
  };
}

export default async function TestResultPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const view = await loadResult(token);

  if (!view) notFound();

  const retakeHref =
    view.testType === "profession" && view.professionSlug
      ? `/test/${view.professionSlug}`
      : "/test/general";

  const subtitle =
    view.testType === "profession" && view.professionName ? (
      <TTProfession k="setup.profEyebrow" slug={view.professionSlug ?? ""} en={view.professionName} />
    ) : (
      <TT k="setup.generalEyebrow" />
    );

  return (
    <div className="landing-base flex min-h-screen flex-col antialiased">
      <PublicHeader />

      <main className="flex-1 relative">
        <PageHeader
          width="narrow"
          eyebrow={subtitle}
          title={<TT k="res.title" />}
          description={<TT k="res.lead" />}
        />

        {/* Paper protocol body */}
        <section
          className="px-5 sm:px-8 py-10 sm:py-12 relative"
          style={{ background: t.paper }}
        >
          <div className="absolute inset-0 blueprint-grid-paper pointer-events-none opacity-60" />
          <div className="max-w-3xl mx-auto relative z-10 flex flex-col gap-8">
            <ResultSummary
              result={view.result}
              protocolNo={token.slice(0, 8).toUpperCase()}
              subtitle={subtitle}
            />

            <ResultFeedback token={token} />

            <AiInsightCard summary={view.aiSummary} />

            <div className="flex flex-wrap gap-3">
              <ShareResultButton
                path={`/test/result/${token}`}
                cefr={view.result.cefrEstimate}
                scorePercent={view.result.scorePercent}
                levelBound={view.result.levelBound}
                profession={
                  view.testType === "profession" && view.professionName
                    ? { slug: view.professionSlug ?? "", name: view.professionName }
                    : null
                }
              />
              <DownloadResultPdf token={token} />
              <Link
                href={retakeHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold transition-transform hover:-translate-y-0.5"
                style={{ background: t.signal, color: t.prose }}
              >
                <RotateCcw size={15} />
                <TT k="act.retake" />
              </Link>
              <Link
                href={
                  view.professionSlug ? `/vocabulary/${view.professionSlug}` : "/vocabulary"
                }
                className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  background: t.paperRaised,
                  color: t.ink,
                  border: `1px solid ${t.line}`,
                }}
              >
                <BookOpen size={15} />
                <TT k="act.vocab" />
              </Link>
              <Link
                href="/test"
                className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  background: "transparent",
                  color: t.ink,
                  border: `1px solid ${t.line}`,
                }}
              >
                <LayoutGrid size={15} />
                <TT k="setup.allTests" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  background: "transparent",
                  color: t.ink,
                  border: `1px solid ${t.line}`,
                }}
              >
                <Home size={15} />
                <TT k="act.home" />
              </Link>
            </div>

            <AnswerReview questions={view.questions} answers={view.answers} />
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
