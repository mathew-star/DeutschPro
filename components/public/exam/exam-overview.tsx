"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, Headphones, Mic, NotebookPen, PenLine, RotateCcw } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { PANEL, PANEL_MUTED, SECONDARY_BUTTON, TINT } from "../practice-styles";
import { PASS_RATE, examSectionPath, passRule, percent, type ExamLevel, type ExamSectionId } from "@/lib/public/exam";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { anyPhrase } from "@/lib/public/phrases";
import { localSummary, withNodes } from "@/components/site/tx";
import { mockResultsStore } from "@/lib/public/exam/results-store";

const ICON: Record<ExamSectionId, typeof BookOpen> = {
  lesen: BookOpen,
  hoeren: Headphones,
  sprachbausteine: PenLine,
  schreiben: NotebookPen,
  sprechen: Mic,
};

export interface OverviewSection {
  id: ExamSectionId;
  title: string;
  titleDe: string;
  minutes: number;
  /** "15 questions" or "3 tasks". */
  summary: string;
}

/** The parts of one mock exam with this browser's results, and the total once all parts are done. */
export function ExamOverview({ mockSlug, level, sections }: { mockSlug: string; level: ExamLevel; sections: OverviewSection[] }) {
  const results = useSyncExternalStore(
    mockResultsStore.subscribe,
    () => mockResultsStore.get(mockSlug),
    mockResultsStore.getServer
  );
  const finished = sections.filter((s) => results[s.id]);
  const allDone = finished.length === sections.length;
  const total = finished.reduce(
    (acc, s) => ({ correct: acc.correct + results[s.id]!.correct, total: acc.total + results[s.id]!.total }),
    { correct: 0, total: 0 }
  );
  const byTotal = passRule(level) === "total";
  const allPassed =
    allDone &&
    (byTotal
      ? total.correct / total.total >= PASS_RATE
      : sections.every((s) => results[s.id]!.correct / results[s.id]!.total >= PASS_RATE));
  const nextUp = sections.find((s) => !results[s.id]);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  return (
    <div className="flex flex-col gap-8" lang={lang === "en" ? undefined : lang}>
      {allDone ? (
        <div className="p-6 sm:p-8" style={PANEL}>
          <p className="font-mono-tag text-[11px] uppercase" style={{ color: PANEL_MUTED }}>
            {byTotal
              ? tx(allPassed ? "Your result · passed" : "Your result · not passed yet")
              : tx(allPassed ? "Your result · all parts passed" : "Your result · not all parts passed yet")}
          </p>
          <p className="mt-2 font-bold" style={{ fontSize: "clamp(1.8rem, 5vw, 2.6rem)", fontFamily: "var(--font-unbounded), sans-serif" }}>
            {total.correct} / {total.total} · {percent(total)}%
          </p>
          <p className="mt-2 text-[14px]" style={{ color: PANEL_MUTED }}>
            {allPassed
              ? byTotal
                ? tx("Well done. You reached the pass line overall. Try the parts again in a few weeks, or move on to the next level.")
                : tx("Well done. You reached the pass line in every part. Try the parts again in a few weeks, or move on to the next level.")
              : byTotal
                ? tx("In {level} exams the total score counts, so you need {n}% overall. Practise the parts marked below and try them again.", {
                    level,
                    n: Math.round(PASS_RATE * 100),
                  })
                : tx("In {level} exams each part counts on its own, so you need {n}% in every part. Practise the parts marked below and try them again.", {
                    level,
                    n: Math.round(PASS_RATE * 100),
                  })}
          </p>
        </div>
      ) : null}

      <ol className="flex flex-col gap-4">
        {sections.map((s, i) => {
          const r = results[s.id];
          const Icon = ICON[s.id];
          const passed = r ? r.correct / r.total >= PASS_RATE : false;
          return (
            <li key={s.id}>
              <div
                className="flex flex-col gap-4 p-5 sm:p-6 sm:flex-row sm:items-center"
                style={{ border: `1px solid ${t.line}`, background: "#FFFFFF", borderRadius: 20 }}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center" style={{ background: TINT, color: t.signal, borderRadius: 14 }}>
                  <Icon size={19} aria-hidden />
                </span>
                <div className="flex-1">
                  <p className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
                    {withNodes(tx("Part {n} · {name}", { n: i + 1 }), { name: <span lang="de">{s.titleDe}</span> })}
                  </p>
                  <h3 className="mt-1 text-[18px] font-bold" style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}>
                    {anyPhrase(s.title, lang)}
                  </h3>
                  <p className="mt-1 text-[13px]" style={{ color: t.graphite }}>
                    {tx(s.id === "schreiben" ? "{summary} · {n} minutes · marked by AI" : "{summary} · {n} minutes", {
                      summary: localSummary(s.summary, lang),
                      n: s.minutes,
                    })}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  {r ? (
                    <span className="inline-flex items-center gap-1.5 font-mono-tag text-[12px]" style={{ color: passed ? t.moss : t.signalDark }}>
                      {passed ? <Check size={14} aria-hidden /> : null}
                      {r.correct}/{r.total} · {percent(r)}%
                    </span>
                  ) : null}
                  <Link
                    href={examSectionPath(mockSlug, s.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
                    style={
                      r
                        ? SECONDARY_BUTTON
                        : nextUp?.id === s.id
                          ? { background: t.signal, color: t.prose }
                          : SECONDARY_BUTTON
                    }
                  >
                    {r ? <RotateCcw size={14} aria-hidden /> : null}
                    {tx(r ? "Try again" : "Start")}
                    {r ? null : <ArrowRight size={14} aria-hidden />}
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {finished.length > 0 ? (
        <button
          type="button"
          onClick={() => mockResultsStore.clear(mockSlug)}
          className="self-start font-mono-tag text-[11px] uppercase underline underline-offset-4"
          style={{ color: t.graphite }}
        >
          {tx("Clear my results")}
        </button>
      ) : null}
    </div>
  );
}
