import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_URL } from "@/lib/public/site-url";
import { CHALLENGES, CHALLENGE_PATH, challengePath, wordPieces } from "@/lib/public/challenge";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { PageHeader } from "@/components/public/page-header";
import { TodayChallengeCard } from "@/components/public/today-challenge-card";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";
import { Tx, TxAny } from "@/components/site/tx";

export const metadata: Metadata = {
  title: "German pronunciation challenge: can you say these long words?",
  description:
    "A new long German work word every day. Krankenversicherungskarte, Arbeitsunfähigkeitsbescheinigung… Build long German work words step by step, record yourself and get a pronunciation score. Free, no sign-up.",
  alternates: { canonical: `${SITE_URL}${CHALLENGE_PATH}` },
};

const cardLink =
  "group flex items-center justify-between gap-4 rounded-2xl border border-[#EAEAE5] bg-white p-5 shadow-[0_1px_2px_rgba(25,25,25,0.04)] transition-all hover:border-[#D6D6CF] hover:shadow-[0_10px_28px_-10px_rgba(25,25,25,0.12)]";

export default function ChallengeIndexPage() {
  return (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <PageHeader
          back={{ href: "/", label: <Tx en="Home" /> }}
          eyebrow={<Tx en="Say-it challenge · pronunciation" />}
          title={<Tx en="German is easy, right? 🇩🇪" />}
          description={
            <Tx en="Long German work words, built up one piece at a time. Listen, say it, and let your browser score your pronunciation. 99% of learners get stuck on the last step. Can you do it?" />
          }
        />
        <section className="px-5 sm:px-8 py-10 sm:py-12">
          <div className="max-w-3xl mx-auto mb-8">
            <TodayChallengeCard />
            <h2 className="mt-10 text-[19px] font-bold tracking-[-0.02em] text-[#191919]">
              <Tx en="All challenges ({n})" vars={{ n: CHALLENGES.length }} />
            </h2>
          </div>
          <ul className="max-w-3xl mx-auto grid gap-4">
            {CHALLENGES.map((c) => (
              <li key={c.slug}>
                <Link href={challengePath(c.slug)} className={cardLink}>
                  <div className="min-w-0">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">
                      <TxAny en={c.trade} /> · <Tx en="{n} steps" vars={{ n: c.steps.length }} />
                      {c.badge ? (
                        <span className="ml-2 whitespace-nowrap rounded-full bg-[#FFF1EC] px-2 py-0.5 text-[#D9482A] normal-case tracking-normal">
                          <TxAny en={c.badge} />
                        </span>
                      ) : null}
                    </p>
                    <p
                      className="mt-1 text-[22px] [overflow-wrap:anywhere] font-bold tracking-[-0.02em] text-[#191919] sm:text-[26px]"
                      lang="de"
                    >
                      {wordPieces(c).map((piece, i) => (
                        <span key={i}>
                          {i > 0 ? <wbr /> : null}
                          {piece}
                        </span>
                      ))}
                    </p>
                    <p className="text-[15px] text-[#4A4A46]">{c.en}</p>
                  </div>
                  <ArrowRight
                    size={20}
                    className="shrink-0 text-[#2546E8] transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
