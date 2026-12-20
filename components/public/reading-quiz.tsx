"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, GraduationCap, Layers, RotateCcw, X } from "lucide-react";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { professionName as localProfessionName } from "@/lib/public/profession-names";
import {
  scoreReading,
  type KeyWord,
  type ReadingAnswers,
  type ReadingQuestion,
  type ReadingScore,
} from "@/lib/public/reading";
import { SpeakButton } from "@/components/public/speak-button";
import { cn } from "@/lib/utils";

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
  /** For the profession's name in the learner's language. */
  professionSlug?: string;
}

const LETTERS = ["A", "B", "C", "D"];

function scoreMessage({ correct, total }: ReadingScore): Phrase {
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
  professionSlug,
}: ReadingQuizProps) {
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  const name = localProfessionName(professionSlug ?? "", professionName, lang);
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
    <div lang={lang === "en" ? undefined : lang}>
      <div id="reading-result" className="scroll-mt-24">
        {score ? (
          <div
            className="mb-8 rounded-2xl bg-[#2546E8] p-6 sm:p-7 text-white shadow-[0_12px_32px_-16px_rgba(22,45,158,0.45)]"
            role="status"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-[#D5DDFC]">
              {tx("Your result")}
            </p>
            <p
              className="mt-1.5 font-bold tabular-nums tracking-[-0.03em]"
              style={{ fontSize: "clamp(1.65rem, 4vw, 2.25rem)" }}
            >
              {tx("{n} / {total} correct", { n: score.correct, total: score.total })}
            </p>
            <p className="mt-1.5 text-[14px] text-[#D5DDFC]">
              {tx(scoreMessage(score))}
            </p>
          </div>
        ) : null}
      </div>

      <ol id="reading-questions" className="flex flex-col gap-5 scroll-mt-24">
        {questions.map((q, qi) => {
          const result = score?.results[qi];
          return (
            <li key={qi}>
              <fieldset className="rounded-2xl border border-[#EAEAE5] bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(25,25,25,0.04)]">
                <legend className="sr-only">{tx("Question {n}", { n: qi + 1 })}</legend>
                <p className="mb-4 flex items-baseline gap-3 text-[15px] font-semibold text-[#191919]">
                  <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-[#F5F5F1] px-1.5 text-[12px] font-bold tabular-nums text-[#686863]">
                    {String(qi + 1).padStart(2, "0")}
                  </span>
                  <span>{q.prompt}</span>
                </p>

                <div className="flex flex-col gap-2.5">
                  {q.options.map((option, oi) => {
                    const selected = answers[qi] === oi;
                    const isAnswer = q.answer === oi;

                    let cardStyle = "border-[#EAEAE5] bg-[#FCFCFA] hover:border-[#D6D6CF] hover:bg-[#F5F5F1]";
                    let badgeStyle = "bg-white border-[#EAEAE5] text-[#686863]";

                    if (score && isAnswer) {
                      cardStyle = "border-[#157A45] bg-[#ECF7F0]";
                      badgeStyle = "bg-[#157A45] border-[#157A45] text-white";
                    } else if (score && selected) {
                      cardStyle = "border-[#C42B1C] bg-[#FDEEEC]";
                      badgeStyle = "bg-[#C42B1C] border-[#C42B1C] text-white";
                    } else if (selected) {
                      cardStyle = "border-[#2546E8] bg-[#EFF2FE]";
                      badgeStyle = "bg-[#2546E8] border-[#2546E8] text-white";
                    } else if (score) {
                      cardStyle = "border-[#EAEAE5] bg-white opacity-75";
                    }

                    return (
                      <label
                        key={oi}
                        className={cn(
                          "flex min-h-12 items-center gap-3 rounded-xl border-[1.5px] px-3.5 py-2.5 text-[14px] text-[#191919] transition-colors",
                          !score && "cursor-pointer",
                          cardStyle
                        )}
                      >
                        <input
                          type="radio"
                          name={`q${qi}`}
                          className="sr-only"
                          checked={selected}
                          disabled={score !== null}
                          onChange={() => choose(qi, oi)}
                        />
                        <span
                          className={cn(
                            "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-[11px] font-bold",
                            badgeStyle
                          )}
                        >
                          {LETTERS[oi]}
                        </span>
                        <span className="flex-1 leading-snug">{option}</span>
                        {score && isAnswer ? (
                          <Check size={16} className="shrink-0 text-[#157A45]" aria-label="Correct answer" />
                        ) : null}
                        {score && selected && !isAnswer ? (
                          <X size={16} className="shrink-0 text-[#C42B1C]" aria-label="Your answer, not correct" />
                        ) : null}
                      </label>
                    );
                  })}
                </div>

                {score ? (
                  <p className={cn("mt-3 text-[13px] font-medium", result ? "text-[#157A45]" : "text-[#C42B1C]")}>
                    {result ? tx("Correct.") : tx("Not quite.")}
                    {q.reason ? <span className="font-normal text-[#4A4A46]"> {q.reason}</span> : null}
                  </p>
                ) : null}
              </fieldset>
            </li>
          );
        })}
      </ol>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        {score ? (
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#D6D6CF] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#191919] shadow-[0_1px_2px_rgba(25,25,25,0.06)] transition-colors hover:bg-[#F5F5F1]"
          >
            <RotateCcw size={15} aria-hidden />
            {tx("Try again")}
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={check}
              disabled={!allAnswered}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#2546E8] px-6 py-2.5 text-[14px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_1px_2px_rgba(22,45,158,0.28)] transition-colors hover:bg-[#1C3AD2] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Check size={15} aria-hidden />
              {tx("Check answers")}
            </button>
            <span className="text-[13px] font-medium tabular-nums text-[#686863]">
              {tx("{n} / {total} answered", { n: answered, total: questions.length })}
            </span>
          </>
        )}
      </div>

      {score ? (
        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <section className="rounded-2xl border border-[#EAEAE5] bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(25,25,25,0.04)]">
            {transcript ? (
              <div className="mb-6 pb-6 border-b border-[#EAEAE5]">
                <h3 className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#686863]">
                  {tx("What you heard")}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#191919]" lang="de">
                  {transcript}
                </p>
              </div>
            ) : null}
            <h3 className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#686863]">
              {tx("English translation")}
            </h3>
            <p className="text-[15px] leading-relaxed text-[#4A4A46]">
              {textEn}
            </p>
          </section>

          <section className="rounded-2xl border border-[#EAEAE5] bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(25,25,25,0.04)]">
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.08em] text-[#686863]">
              {tx("Key words")}
            </h3>
            <ul className="divide-y divide-[#EAEAE5]">
              {keyWords.map((k) => (
                <li key={k.de} className="flex items-center justify-between gap-3 py-2.5 text-[14px]">
                  <span className="inline-flex items-center gap-1 min-w-0">
                    <span className="font-semibold text-[#191919]" lang="de">
                      {k.de}
                    </span>
                    <SpeakButton
                      text={k.de}
                      label={tx("Listen to {word}", { word: k.de })}
                      color="#2546E8"
                      size={14}
                      rate={0.82}
                    />
                  </span>
                  <span className="shrink-0 text-right text-[#4A4A46]">
                    {k.en}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      ) : null}

      {score ? (
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {next ? (
            <Link
              href={next.href}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2546E8] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_1px_2px_rgba(22,45,158,0.28)] transition-colors hover:bg-[#1C3AD2]"
            >
              {tx("Next story: {title}", { title: next.title })}
              <ArrowRight size={15} aria-hidden />
            </Link>
          ) : (
            <Link
              href={listHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2546E8] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_1px_2px_rgba(22,45,158,0.28)] transition-colors hover:bg-[#1C3AD2]"
            >
              {tx("All {name} stories", { name: lang === "en" ? name.toLowerCase() : name })}
              <ArrowRight size={15} aria-hidden />
            </Link>
          )}
          <Link
            href={testHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#191919] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#242424]"
          >
            <GraduationCap size={15} aria-hidden />
            {tx("Take the {name} test", { name })}
          </Link>
          <Link
            href={vocabHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#D6D6CF] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#191919] shadow-[0_1px_2px_rgba(25,25,25,0.06)] transition-colors hover:bg-[#F5F5F1]"
          >
            <Layers size={15} aria-hidden />
            {tx("{name} vocabulary", { name })}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
