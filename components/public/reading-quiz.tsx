"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, GraduationCap, Layers, RotateCcw, X } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { PANEL, PANEL_MUTED, SECONDARY_BUTTON } from "./practice-styles";
import {
  scoreReading,
  type KeyWord,
  type ReadingAnswers,
  type ReadingQuestion,
  type ReadingScore,
} from "@/lib/public/reading";

interface ReadingQuizProps {
  questions: ReadingQuestion[];
  textEn: string;
  /** The German text, revealed after checking (listening practice hides it until then). */
  transcript?: string;
  keyWords: KeyWord[];
  next: { href: string; title: string } | null;
  listHref: string;
  testHref: string;
  vocabHref: string;
  professionName: string;
}

const LETTERS = ["a", "b", "c", "d"];

function scoreMessage({ correct, total }: ReadingScore): string {
  if (correct === total) return "Perfect. You understood the whole story.";
  if (correct >= total - 1) return "Very good. Check the one you missed below.";
  if (correct >= Math.ceil(total / 2)) return "Good start. Read the story again and look at the answers below.";
  return "This one was hard. Listen to the story, read the English, then try again.";
}

export function ReadingQuiz({
  questions,
  textEn,
  transcript,
  keyWords,
  next,
  listHref,
  testHref,
  vocabHref,
  professionName,
}: ReadingQuizProps) {
  const [answers, setAnswers] = useState<ReadingAnswers>(() => questions.map(() => null));
  const [score, setScore] = useState<ReadingScore | null>(null);

  const answered = answers.filter((a) => a !== null).length;
  const allAnswered = answered === questions.length;

  const choose = (qi: number, oi: number) => {
    if (score) return;
    setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)));
  };

  const check = () => {
    setScore(scoreReading(questions, answers));
    document.getElementById("reading-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const reset = () => {
    setAnswers(questions.map(() => null));
    setScore(null);
    document.getElementById("reading-questions")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      <div id="reading-result" className="scroll-mt-24">
        {score ? (
          <div
            className="mb-8 p-5 sm:p-6 flex flex-col gap-2"
            style={PANEL}
            role="status"
          >
            <p className="font-mono-tag text-[11px] uppercase" style={{ color: PANEL_MUTED }}>
              Your result
            </p>
            <p
              className="font-bold"
              style={{ fontSize: "clamp(1.6rem, 4vw, 2.2rem)", fontFamily: "var(--font-unbounded), sans-serif" }}
            >
              {score.correct} / {score.total} correct
            </p>
            <p className="text-[14px]" style={{ color: PANEL_MUTED }}>
              {scoreMessage(score)}
            </p>
          </div>
        ) : null}
      </div>

      <ol id="reading-questions" className="flex flex-col gap-6 scroll-mt-24">
        {questions.map((q, qi) => {
          const result = score?.results[qi];
          return (
            <li key={qi}>
              <fieldset className="p-5" style={{ border: `1px solid ${t.line}`, background: t.paper }}>
                <legend className="sr-only">Question {qi + 1}</legend>
                <p className="mb-4 text-[15px] font-semibold flex gap-3" style={{ color: t.ink }}>
                  <span className="font-mono-tag text-[12px] pt-0.5" style={{ color: t.graphite }}>
                    {qi + 1}.
                  </span>
                  <span>{q.prompt}</span>
                </p>
                <div className="flex flex-col gap-2">
                  {q.options.map((option, oi) => {
                    const selected = answers[qi] === oi;
                    const isAnswer = q.answer === oi;
                    let border: string = t.line;
                    let background: string = "transparent";
                    if (score && isAnswer) {
                      border = t.moss;
                      background = `${t.moss}1f`;
                    } else if (score && selected) {
                      border = t.signal;
                      background = `${t.signal}14`;
                    } else if (selected) {
                      border = t.ink;
                      background = t.paperRaised;
                    }
                    return (
                      <label
                        key={oi}
                        className={`flex items-center gap-3 px-4 py-3 text-[14px] ${score ? "" : "cursor-pointer"}`}
                        style={{ border: `1.5px solid ${border}`, background, color: t.ink, minHeight: 44 }}
                      >
                        <input
                          type="radio"
                          name={`q${qi}`}
                          className="sr-only"
                          checked={selected}
                          disabled={score !== null}
                          onChange={() => choose(qi, oi)}
                        />
                        <span className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
                          {LETTERS[oi]}
                        </span>
                        <span className="flex-1">{option}</span>
                        {score && isAnswer ? <Check size={16} style={{ color: t.moss }} aria-label="Correct answer" /> : null}
                        {score && selected && !isAnswer ? (
                          <X size={16} style={{ color: t.signal }} aria-label="Your answer, not correct" />
                        ) : null}
                      </label>
                    );
                  })}
                </div>
                {score ? (
                  <p className="mt-3 text-[13px]" style={{ color: result ? t.moss : t.signalDark }}>
                    {result ? "Correct." : "Not quite."}
                    {q.reason ? <span style={{ color: t.graphite }}> {q.reason}</span> : null}
                  </p>
                ) : null}
              </fieldset>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        {score ? (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold"
            style={{ background: t.paperRaised, color: t.ink, border: `1px solid ${t.line}` }}
          >
            <RotateCcw size={15} />
            Try again
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={check}
              disabled={!allAnswered}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: t.signal, color: t.prose }}
            >
              <Check size={15} />
              Check answers
            </button>
            <span className="font-mono-tag text-[11px]" style={{ color: t.graphite }}>
              {answered} / {questions.length} answered
            </span>
          </>
        )}
      </div>

      {score ? (
        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <section>
            {transcript ? (
              <>
                <h3 className="mb-3 font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
                  What you heard
                </h3>
                <p className="mb-8 text-[15px] leading-relaxed" style={{ color: t.ink }} lang="de">
                  {transcript}
                </p>
              </>
            ) : null}
            <h3 className="mb-3 font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
              English translation
            </h3>
            <p className="text-[15px] leading-relaxed" style={{ color: t.ink }}>
              {textEn}
            </p>
          </section>
          <section>
            <h3 className="mb-3 font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
              Key words
            </h3>
            <ul className="flex flex-col" style={{ borderTop: `1px solid ${t.line}` }}>
              {keyWords.map((k) => (
                <li
                  key={k.de}
                  className="flex justify-between gap-4 py-2 text-[14px]"
                  style={{ borderBottom: `1px solid ${t.line}` }}
                >
                  <span className="font-semibold" style={{ color: t.ink }}>
                    {k.de}
                  </span>
                  <span className="text-right" style={{ color: t.graphite }}>
                    {k.en}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      ) : null}

      {score ? (
        <div className="mt-12 flex flex-wrap items-center gap-3">
          {next ? (
            <Link
              href={next.href}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold"
              style={{ background: t.signal, color: t.prose }}
            >
              Next story: {next.title}
              <ArrowRight size={15} />
            </Link>
          ) : (
            <Link
              href={listHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold"
              style={{ background: t.signal, color: t.prose }}
            >
              All {professionName.toLowerCase()} stories
              <ArrowRight size={15} />
            </Link>
          )}
          <Link
            href={testHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold"
            style={SECONDARY_BUTTON}
          >
            <GraduationCap size={15} />
            Take the {professionName} test
          </Link>
          <Link
            href={vocabHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold"
            style={{ background: t.paperRaised, color: t.ink, border: `1px solid ${t.line}` }}
          >
            <Layers size={15} />
            {professionName} vocabulary
          </Link>
        </div>
      ) : null}
    </div>
  );
}
