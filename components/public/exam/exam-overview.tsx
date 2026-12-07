"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, Headphones, NotebookPen, PenLine, RotateCcw } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { PASS_RATE, examSectionPath, percent, type ExamSectionId } from "@/lib/public/exam";
import { mockResultsStore } from "@/lib/public/exam/results-store";

const ICON: Record<ExamSectionId, typeof BookOpen> = {
  lesen: BookOpen,
  hoeren: Headphones,
  sprachbausteine: PenLine,
  schreiben: NotebookPen,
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
export function ExamOverview({ mockSlug, sections }: { mockSlug: string; sections: OverviewSection[] }) {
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
  const allPassed = allDone && sections.every((s) => results[s.id]!.correct / results[s.id]!.total >= PASS_RATE);
  const nextUp = sections.find((s) => !results[s.id]);

  return (
    <div className="flex flex-col gap-8">
      {allDone ? (
        <div className="p-6 sm:p-8" style={{ background: t.ink, color: t.prose }}>
          <p className="font-mono-tag text-[11px] uppercase" style={{ color: allPassed ? "#7FB08F" : t.signal }}>
            Your result · {allPassed ? "all parts passed" : "not all parts passed yet"}
          </p>
          <p className="mt-2 font-bold" style={{ fontSize: "clamp(1.8rem, 5vw, 2.6rem)", fontFamily: "var(--font-unbounded), sans-serif" }}>
            {total.correct} / {total.total} · {percent(total)}%
          </p>
          <p className="mt-2 text-[14px]" style={{ color: t.fog }}>
            {allPassed
              ? "Well done. You reached the pass line in every part. Try the parts again in a few weeks, or move on to B2 practice."
              : `In B1 exams each part counts on its own, so you need ${Math.round(PASS_RATE * 100)}% in every part. Practise the parts marked below and try them again.`}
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
                style={{ border: `1px solid ${t.line}`, background: t.paper }}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center" style={{ background: t.ink, color: t.signal }}>
                  <Icon size={19} aria-hidden />
                </span>
                <div className="flex-1">
                  <p className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
                    Part {i + 1} · {s.titleDe}
                  </p>
                  <h3 className="mt-1 text-[18px] font-bold" style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}>
                    {s.title}
                  </h3>
                  <p className="mt-1 text-[13px]" style={{ color: t.graphite }}>
                    {s.summary} · {s.minutes} minutes{s.id === "schreiben" ? " · marked by AI" : ""}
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
                        ? { background: t.paperRaised, color: t.ink, border: `1px solid ${t.line}` }
                        : nextUp?.id === s.id
                          ? { background: t.signal, color: t.prose }
                          : { background: t.ink, color: t.prose }
                    }
                  >
                    {r ? <RotateCcw size={14} aria-hidden /> : null}
                    {r ? "Try again" : "Start"}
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
          Clear my results
        </button>
      ) : null}
    </div>
  );
}
