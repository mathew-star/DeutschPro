import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, GraduationCap, Target } from "lucide-react";
import { SITE_URL } from "@/lib/public/site-url";
import { LEVEL_FOR_GOAL, ROADMAP, ROADMAP_PATH, levelAnchor, roadmapItemIds } from "@/lib/public/roadmap";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { PageHeader } from "@/components/public/page-header";
import { RoadmapChecklist, RoadmapProgress } from "@/components/public/roadmap-checklist";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";
import { Tx, TxAny } from "@/components/site/tx";

export const metadata: Metadata = {
  title: "German roadmap A1 to C1: what to learn at each level",
  description:
    "A free step-by-step German learning roadmap from A1 to C1: what you can do at each level, the grammar and vocabulary to learn, the exams, and the level you need for nursing, Ausbildung and work in Germany.",
  alternates: { canonical: `${SITE_URL}${ROADMAP_PATH}` },
};

const h3 = "text-[13px] font-bold uppercase tracking-[0.08em] text-[#686863]";

export default function RoadmapPage() {
  return (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <PageHeader
          back={{ href: "/", label: <Tx en="Home" /> }}
          eyebrow={<Tx en="Learning roadmap · A1 to C1" />}
          title={<Tx en="Your German roadmap, from A1 to C1" />}
          description={
            <Tx en="What to learn at each level, in order: grammar, words, exams and the WortSchicht tools that help. Tick things off as you go. Your progress stays in this browser, no account needed." />
          }
        >
          <nav aria-label="Levels" className="mt-6 flex flex-wrap gap-2">
            {ROADMAP.map((l) => (
              <a
                key={l.id}
                href={`#${levelAnchor(l.id)}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#EAEAE5] bg-white px-4 text-[14px] font-semibold text-[#191919] hover:border-[#D6D6CF]"
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: l.color }} aria-hidden />
                {l.id}
              </a>
            ))}
          </nav>
        </PageHeader>

        <section className="px-5 sm:px-8 py-10 sm:py-12">
          <div className="max-w-3xl mx-auto grid gap-8">
            <Link
              href="/test/general"
              className="group flex items-center justify-between gap-4 rounded-2xl bg-[#2546E8] p-5 text-white shadow-[0_18px_40px_-16px_rgba(37,70,232,0.6)] sm:p-6"
            >
              <span>
                <span className="block text-[18px] font-bold">
                  <Tx en="Not sure where you are?" />
                </span>
                <span className="block text-[15px] text-[#DCE3FF]">
                  <Tx en="Take the free level test first, then start at your level." />
                </span>
              </span>
              <ArrowRight size={22} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>

            {ROADMAP.map((level, index) => (
              <article
                key={level.id}
                id={levelAnchor(level.id)}
                className="scroll-mt-24 rounded-3xl border border-[#EAEAE5] bg-white p-5 shadow-[0_1px_2px_rgba(25,25,25,0.04)] sm:p-7"
              >
                <header className="flex items-start gap-4">
                  <span
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[20px] font-bold text-white"
                    style={{ background: level.color }}
                  >
                    {level.id}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-bold uppercase tracking-[0.1em]" style={{ color: level.color }}>
                      <Tx en="Step {n} · {name}" vars={{ n: index + 1 }} tvars={{ name: level.name }} />
                    </p>
                    <h2 className="mt-0.5 text-[22px] font-bold leading-snug tracking-[-0.02em] text-[#191919]">
                      <TxAny en={level.tagline} />
                    </h2>
                    <p className="mt-1 flex items-center gap-1.5 text-[14px] text-[#686863]">
                      <Clock size={15} aria-hidden />{" "}
                      <Tx
                        en="About {from}–{to} hours of study in total from zero"
                        vars={{ from: level.hours[0], to: level.hours[1] }}
                      />
                    </p>
                  </div>
                </header>

                <div className="mt-5">
                  <RoadmapProgress ids={roadmapItemIds(level)} color={level.color} />
                </div>

                <div className="mt-6 grid gap-6">
                  <div>
                    <h3 className={h3}>
                      <Tx en="After {level} you can" vars={{ level: level.id }} />
                    </h3>
                    <ul className="mt-2 grid gap-1.5 pl-5 text-[15px] leading-relaxed text-[#4A4A46] list-disc">
                      {level.canDo.map((c) => (
                        <li key={c}>
                          <TxAny en={c} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className={h3}>
                      <Tx en="Grammar to learn" />
                    </h3>
                    <div className="mt-2">
                      <RoadmapChecklist items={level.grammar} />
                    </div>
                  </div>

                  <div>
                    <h3 className={h3}>
                      <Tx en="Words and topics" />
                    </h3>
                    <div className="mt-2">
                      <RoadmapChecklist items={level.vocabulary} lessons={false} />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <h3 className={cn(h3, "flex items-center gap-1.5")}>
                        <GraduationCap size={15} aria-hidden /> <Tx en="Exams at this level" />
                      </h3>
                      <ul className="mt-2 grid gap-1.5 text-[15px] text-[#4A4A46]">
                        {level.exams.map((e) => (
                          <li key={e}>
                            <TxAny en={e} />
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className={h3}>
                        <Tx en="Practise on WortSchicht" />
                      </h3>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {level.tools.map((t) => (
                          <li key={t.label}>
                            <Link
                              href={t.href}
                              className="inline-flex min-h-9 items-center gap-1 rounded-full bg-[#EFF2FE] px-3 text-[14px] font-semibold text-[#2546E8] hover:bg-[#DCE3FC]"
                            >
                              <TxAny en={t.label} />
                              <ArrowRight size={14} aria-hidden />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            <div className="rounded-3xl border border-[#EAEAE5] bg-white p-5 sm:p-7">
              <h2 className="flex items-center gap-2 text-[22px] font-bold tracking-[-0.02em] text-[#191919]">
                <Target size={22} className="text-[#FF633D]" aria-hidden /> <Tx en="Which level do you need?" />
              </h2>
              <ul className="mt-4 grid gap-3">
                {LEVEL_FOR_GOAL.map((x) => (
                  <li key={x.goal} className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0 rounded-lg bg-[#FFF1EC] px-2 py-1 text-[14px] font-bold text-[#D9482A]">
                      {x.level}
                    </span>
                    <span>
                      <span className="block text-[16px] font-semibold text-[#191919]">
                        <TxAny en={x.goal} />
                      </span>
                      <span className="block text-[14px] text-[#686863]">
                        <TxAny en={x.note} />
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13px] text-[#8A8A84]">
                <Tx en="A rough guide only. Requirements differ by federal state, employer and school, so always check with the office or school you are applying to." />
              </p>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
