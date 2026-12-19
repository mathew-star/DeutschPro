"use client";

import { useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import type { GrammarQuestion } from "@/lib/public/grammar";
import type { SiteLang } from "@/lib/public/site-langs";
import { GRAMMAR_UI } from "@/lib/public/grammar-ui";
import { cn } from "@/lib/utils";

const LETTERS = ["A", "B", "C", "D"];

function scoreMessage(correct: number, total: number, lang: SiteLang): string {
  const [perfect, veryGood, goodStart, hard] = GRAMMAR_UI[lang].score;
  if (correct === total) return perfect;
  if (correct >= total - 1) return veryGood;
  if (correct >= Math.ceil(total / 2)) return goodStart;
  return hard;
}

/**
 * Five check questions; each answer is marked straight away with a short explanation.
 * With another lang the explanations and labels are translated; answers are kept when the language changes.
 */
export function GrammarQuiz({ questions, lang = "en" }: { questions: GrammarQuestion[]; lang?: SiteLang }) {
  const ui = GRAMMAR_UI[lang];
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));

  const answered = answers.filter((a) => a !== null).length;
  const correct = answers.filter((a, i) => a === questions[i].answer).length;
  const done = answered === questions.length;

  const choose = (qi: number, oi: number) => {
    setAnswers((prev) => (prev[qi] !== null ? prev : prev.map((a, i) => (i === qi ? oi : a))));
  };

  const reset = () => {
    setAnswers(questions.map(() => null));
    document.getElementById("grammar-quiz")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div id="grammar-quiz" className="scroll-mt-24">
      <ol className="flex flex-col gap-5">
        {questions.map((q, qi) => {
          const chosen = answers[qi];
          const locked = chosen !== null;
          const right = chosen === q.answer;
          return (
            <li key={qi}>
              <fieldset className="rounded-2xl border border-[#EAEAE5] bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(25,25,25,0.04)]">
                <legend className="sr-only">Question {qi + 1}</legend>
                <p className="mb-4 flex items-baseline gap-3 text-[15px] font-semibold text-[#191919]">
                  <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-[#F5F5F1] px-1.5 text-[12px] font-bold tabular-nums text-[#686863]">
                    {String(qi + 1).padStart(2, "0")}
                  </span>
                  <span>{q.prompt}</span>
                </p>

                <div className={cn("grid grid-cols-2 gap-2.5", q.options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4")}>
                  {q.options.map((option, oi) => {
                    const selected = chosen === oi;
                    const isAnswer = q.answer === oi;
                    let style = "border-[#EAEAE5] bg-[#FCFCFA] hover:border-[#D6D6CF] hover:bg-[#F5F5F1]";
                    let badge = "bg-white border-[#EAEAE5] text-[#686863]";
                    if (locked && isAnswer) {
                      style = "border-[#157A45] bg-[#ECF7F0]";
                      badge = "bg-[#157A45] border-[#157A45] text-white";
                    } else if (locked && selected) {
                      style = "border-[#C42B1C] bg-[#FDEEEC]";
                      badge = "bg-[#C42B1C] border-[#C42B1C] text-white";
                    } else if (locked) {
                      style = "border-[#EAEAE5] bg-white opacity-60";
                    }
                    return (
                      <label
                        key={oi}
                        className={cn(
                          "flex min-h-12 items-center gap-3 rounded-xl border-[1.5px] px-3.5 py-2.5 text-[15px] font-medium text-[#191919] transition-colors",
                          !locked && "cursor-pointer",
                          style
                        )}
                      >
                        <input
                          type="radio"
                          name={`g${qi}`}
                          className="sr-only"
                          checked={selected}
                          disabled={locked}
                          onChange={() => choose(qi, oi)}
                        />
                        <span
                          className={cn(
                            "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-[11px] font-bold",
                            badge
                          )}
                          aria-hidden
                        >
                          {locked && isAnswer ? <Check size={13} /> : locked && selected ? <X size={13} /> : LETTERS[oi]}
                        </span>
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>

                {locked ? (
                  <p
                    role="status"
                    lang={lang === "en" ? undefined : lang}
                    className={cn(
                      "mt-4 rounded-xl px-4 py-3 text-[14px] leading-relaxed",
                      right ? "bg-[#ECF7F0] text-[#0F5A33]" : "bg-[#FDEEEC] text-[#8E1F14]"
                    )}
                  >
                    <strong>{right ? "Richtig! " : ui.notQuite}</strong>
                    {q.explanation}
                  </p>
                ) : null}
              </fieldset>
            </li>
          );
        })}
      </ol>

      {done ? (
        <div
          className="mt-8 rounded-2xl bg-[#2546E8] p-6 sm:p-7 text-white shadow-[0_12px_32px_-16px_rgba(22,45,158,0.45)]"
          role="status"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#D5DDFC]">{ui.yourResult}</p>
          <p
            className="mt-1.5 font-bold tabular-nums tracking-[-0.03em]"
            style={{ fontSize: "clamp(1.65rem, 4vw, 2.25rem)" }}
          >
            {correct} / {questions.length} {ui.correct}
          </p>
          <p className="mt-1.5 text-[14px] text-[#D5DDFC]">{scoreMessage(correct, questions.length, lang)}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[13px] font-semibold text-[#2546E8] transition-colors hover:bg-[#EFF2FE]"
          >
            <RotateCcw size={15} aria-hidden /> {ui.tryAgain}
          </button>
        </div>
      ) : (
        <p className="mt-5 text-[13px] text-[#686863]">
          {ui.answered(answered, questions.length)}
        </p>
      )}
    </div>
  );
}
