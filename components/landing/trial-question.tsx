"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { CheckCircle2, CircleCheck, CircleX, XCircle } from "lucide-react";
import type { TrialQuestion } from "./constants";

type OptionState = "idle" | "correct" | "wrong" | "muted";

function optionState(index: number, picked: number | null, answer: number): OptionState {
  if (picked === null) return "idle";
  if (index === answer) return "correct";
  return index === picked ? "wrong" : "muted";
}

/** One showcase question, marked instantly in the browser. Keys 1 to 4 answer. Remount (key) to reset. */
export function TrialQuestionCard({ question, onNext }: { question: TrialQuestion; onNext: () => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const isCorrect = picked === question.answer;

  useEffect(() => {
    if (answered) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, [contenteditable='true'], [role='dialog']")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (Number.isInteger(n) && n >= 1 && n <= question.options.length) setPicked(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answered, question.options.length]);

  const progress = { "--lp-p": answered ? 0.32 : 0.28 } as CSSProperties;

  return (
    <div className="lp-trial" role="group" aria-label="Sample question">
      <div className="lp-progress" aria-hidden="true">
        <div className="lp-progress__bar" style={progress} />
      </div>

      <p className="lp-trial__prompt" lang="de" id="trial-prompt">
        {question.before}{" "}
        <span className="lp-blank" data-filled={answered}>
          {answered ? question.options[question.answer] : " "}
        </span>
        {question.after === "." ? "." : ` ${question.after}`}
      </p>

      <ul className="lp-options" aria-labelledby="trial-prompt">
        {question.options.map((option, i) => {
          const state = optionState(i, picked, question.answer);
          return (
            <li key={option}>
              <button type="button" lang="de" className="lp-option" data-state={state} disabled={answered} onClick={() => setPicked(i)}>
                <span className="lp-kbd" aria-hidden="true">{i + 1}</span>
                <span className="lp-option__text">{option}</span>
                {state === "correct" && <CircleCheck className="lp-option__icon" size={20} aria-label="Correct answer" />}
                {state === "wrong" && <CircleX className="lp-option__icon" size={20} aria-label="Your answer" />}
              </button>
            </li>
          );
        })}
      </ul>

      <div aria-live="polite">
        {answered && (
          <div className="lp-feedback" data-ok={isCorrect}>
            {isCorrect ? <CheckCircle2 size={18} aria-hidden /> : <XCircle size={18} aria-hidden />}
            <div>
              <p className="lp-feedback__title">
                {isCorrect ? "Richtig. That’s correct." : `Not quite. The answer is “${question.options[question.answer]}”.`}
              </p>
              <p>{question.translation}</p>
            </div>
          </div>
        )}
      </div>

      <div className="lp-trial__foot">
        <Link href={`/test/${question.slug}`} className="lp-link">
          Take the full {question.trade.toLowerCase()} test
        </Link>
        {answered ? (
          <button type="button" className="lp-textbtn" onClick={onNext}>
            Try another job
          </button>
        ) : (
          <span className="lp-hint">
            Press <span className="lp-kbd">1</span> to <span className="lp-kbd">4</span>
          </span>
        )}
      </div>
    </div>
  );
}
