import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SITE_URL } from "@/lib/public/site-url";
import { CHALLENGES, CHALLENGE_PATH, challengePath, findChallenge, wordPieces } from "@/lib/public/challenge";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, PageHeader } from "@/components/public/page-header";
import { SayItChallengeRunner } from "@/components/public/say-it-challenge";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";
import { Tx, TxTrade } from "@/components/site/tx";

export const dynamicParams = false;

export function generateStaticParams() {
  return CHALLENGES.map((c) => ({ word: c.slug }));
}

type Props = { params: Promise<{ word: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { word } = await params;
  const c = findChallenge(word);
  if (!c) return {};
  return {
    title: `Can you say „${c.word}“? German pronunciation challenge`,
    description: `${c.word} means ${c.en}. Build it step by step, listen, record yourself and get a pronunciation score. Free, no sign-up.`,
    alternates: { canonical: `${SITE_URL}${challengePath(c.slug)}` },
  };
}

export default async function ChallengeWordPage({ params }: Props) {
  const { word } = await params;
  const challenge = findChallenge(word);
  if (!challenge) notFound();
  const others = CHALLENGES.filter((c) => c.slug !== challenge.slug);

  return (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <PageHeader
          back={{ href: CHALLENGE_PATH, label: <Tx en="All challenges" /> }}
          eyebrow={<TxTrade trade={challenge.trade} />}
          title={
            <span lang="de">
              {wordPieces(challenge).map((piece, i) => (
                <span key={i}>
                  {i > 0 ? <wbr /> : null}
                  {piece}
                </span>
              ))}
            </span>
          }
          description={<Tx en="= {meaning}. Build it step by step, then say it yourself and get your score." vars={{ meaning: challenge.en }} />}
        >
          <ReadingChip onInk>
            <Tx en="{n} steps" vars={{ n: challenge.steps.length }} />
          </ReadingChip>
          <ReadingChip onInk>
            <Tx en="2 levels" />
          </ReadingChip>
        </PageHeader>
        <section className="px-5 sm:px-8 py-10 sm:py-12">
          <div className="max-w-3xl mx-auto">
            <SayItChallengeRunner challenge={challenge} />
            {others.length ? (
              <div className="mt-10">
                <h2 className="mb-3 text-[17px] font-bold text-[#191919]">
                  <Tx en="Next challenge" />
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {others.slice(0, 2).map((c) => (
                    <Link
                      key={c.slug}
                      href={challengePath(c.slug)}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-[#EAEAE5] bg-white p-4 transition-all hover:border-[#D6D6CF]"
                    >
                      <span className="min-w-0">
                        <span className="block text-[16px] font-bold text-[#191919] [overflow-wrap:anywhere]" lang="de">
                          {c.word}
                        </span>
                        <span className="block text-[13px] text-[#686863]">{c.en}</span>
                      </span>
                      <ArrowRight size={18} className="shrink-0 text-[#2546E8]" aria-hidden />
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
