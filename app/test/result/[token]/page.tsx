import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { RotateCcw, BookOpen, LayoutGrid } from "lucide-react";
import { getSessionResult } from "@/lib/public/test-service";
import { t } from "@/lib/design/tokens";
import { PublicHeader, PublicFooter } from "@/components/public/site-chrome";
import { ResultSummary } from "@/components/test/result-summary";
import { AiInsightCard } from "@/components/test/ai-insight-card";
import { AnswerReview } from "@/components/test/answer-review";
import { ShareResultButton } from "@/components/test/share-result-button";
import { DownloadResultPdf } from "@/components/test/download-result-pdf";
import { ResultFeedback } from "@/components/test/result-feedback";
import { shareResultText } from "@/lib/public/share-result";
import { levelBoundNote } from "@/lib/public/test-config";
import { BASE_OPEN_GRAPH, SITE_NAME } from "@/lib/public/seo";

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
    view.testType === "profession" && view.professionName
      ? `Profession: ${view.professionName}`
      : "General German proficiency";

  return (
    <div className="landing-base flex min-h-screen flex-col antialiased">
      <PublicHeader />

      <main className="flex-1 relative">
        {/* Ink hero strip */}
        <section
          className="px-5 sm:px-8 pt-10 pb-16 relative"
          style={{ background: t.ink }}
        >
          <div className="absolute inset-0 blueprint-grid-ink pointer-events-none opacity-40" />
          <div className="max-w-3xl mx-auto relative z-10">
            <p className="font-mono-tag text-[11px] uppercase mb-3" style={{ color: t.signalOnInk }}>
              Form DP-02 · Result protocol
            </p>
            <h1
              className="font-bold"
              style={{
                fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)",
                color: t.prose,
                fontFamily: "var(--font-unbounded), sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              Your results are in.
            </h1>
            <p className="mt-3 max-w-xl text-[15px]" style={{ color: t.fog }}>
              CEFR estimate, skill breakdown, and a written coach note based on the answers you
              gave — not generic textbook advice.
            </p>
          </div>
        </section>

        {/* Paper protocol body */}
        <section
          className="px-5 sm:px-8 py-12 relative -mt-8"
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
                text={shareResultText({
                  cefr: view.result.cefrEstimate,
                  scorePercent: view.result.scorePercent,
                  professionName: view.testType === "profession" ? view.professionName : null,
                  levelSuffix: levelBoundNote(view.result.cefrEstimate, view.result.levelBound)?.suffix,
                })}
              />
              <DownloadResultPdf token={token} />
              <Link
                href={retakeHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold transition-transform hover:-translate-y-0.5"
                style={{ background: t.signal, color: t.prose }}
              >
                <RotateCcw size={15} />
                Take another test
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
                Study vocabulary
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
                All tests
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
