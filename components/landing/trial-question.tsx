"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import { CheckCircle2, CircleCheck, CircleX, XCircle } from "lucide-react";
import type { TrialQuestion } from "./constants";
import { HOME_TEXT as HOME_KEYS, homeText, type HomeKey } from "./home-text";
import type { SiteLang } from "@/lib/public/site-langs";

/** "Press {1} to {4}" in the page language, with the two numbers as key caps. */
function PressHint({ lang }: { lang: SiteLang }) {
  return (
    <>
      {homeText("card.press", lang)
        .split(/(\{[14]\})/)
        .map((part, i) =>
          part === "{1}" || part === "{4}" ? (
            <span key={i} className="lp-kbd">
              {part.slice(1, 2)}
            </span>
          ) : (
            part
          )
        )}
    </>
  );
}

type OptionState = "idle" | "correct" | "wrong" | "muted";

function optionState(index: number, picked: number | null, answer: number): OptionState {
  if (picked === null) return "idle";
  if (index === answer) return "correct";
  return index === picked ? "wrong" : "muted";
}

/** One showcase question, marked instantly in the browser. Keys 1 to 4 answer. Remount (key) to reset. */
export function TrialQuestionCard({
  question,
  onNext,
  lang = "en",
  job,
}: {
  question: TrialQuestion;
  onNext: () => void;
  lang?: SiteLang;
  /** The job as the page language names it, for the "take the full test" link. */
  job?: string;
}) {
  const t = (key: HomeKey, n?: string) => homeText(key, lang, n);
  const explainKey = `card.explain.${question.slug}` as HomeKey;
  const explanation = lang !== "en" && explainKey in HOME_KEYS ? t(explainKey) : question.translation;
  const textLang = lang === "en" ? undefined : lang;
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
          <div className="lp-feedback" data-ok={isCorrect} lang={textLang}>
            {isCorrect ? <CheckCircle2 size={18} aria-hidden /> : <XCircle size={18} aria-hidden />}
            <div>
              <p className="lp-feedback__title">
                {isCorrect ? t("card.correct") : t("card.wrong", question.options[question.answer])}
              </p>
              <p>{explanation}</p>
            </div>
          </div>
        )}
      </div>

      <div className="lp-trial__foot" lang={textLang}>
        <Link href={`/test/${question.slug}`} className="lp-link">
          {t("card.full", job ?? question.trade.toLowerCase())}
        </Link>
        {answered ? (
          <button type="button" className="lp-textbtn" onClick={onNext}>
            {t("card.another")}
          </button>
        ) : (
          <span className="lp-hint">
            <PressHint lang={lang} />
          </span>
        )}
      </div>
    </div>
  );
}
