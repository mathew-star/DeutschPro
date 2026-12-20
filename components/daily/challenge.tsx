"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Loader2, RotateCcw, Share2, Trophy, X } from "lucide-react";
import { DailyApiError, postAnswer } from "@/lib/daily/client";
import type { AnsweredQuestion, AnswerResponse, DailySetView } from "@/lib/daily/schemas";
import { DAILY_PATH, shareDailyText } from "@/lib/public/daily";
import { SITE_URL } from "@/lib/public/site-url";
import { cn } from "@/lib/utils";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { anyPhrase } from "@/lib/public/phrases";
import type { SiteLang } from "@/lib/public/site-langs";
import { Rich, StepLabel, card, primaryButton, secondaryButton, whatsappHref } from "@/components/daily/ui";

const LETTERS = ["A", "B", "C", "D"];

function resultMessage(score: number, total: number): Phrase {
  if (score === total) return "Perfect! Sehr gut!";
  if (score >= total - 1) return "Very good. Read the one you missed.";
  if (score >= 3) return "Good work. A little better every day.";
  return "Every day counts. Read the explanations and try again tomorrow.";
}


type Tx = (en: Phrase, vars?: Record<string, string | number>) => string;

/** Prompts and explanations are built in English on the server; the known patterns are put in the learner's language here. */
function localize(text: string, lang: SiteLang, tx: Tx): string {
  if (lang === "en") return text;
  const meaning = /^What does „(.+)“ mean\?$/.exec(text);
  if (meaning) return tx("What does „{word}“ mean?", { word: meaning[1] });
  const article = /^It's \*\*(.+?)\*\*\. ([\s\S]*)$/.exec(text);
  if (article) return tx("It's **{word}**. {sentence}", { word: article[1], sentence: article[2] });
  return text;
}

type Mode = "play" | "result";

/**
 * The 5-question challenge. Each tap is checked on the server, so answers are
 * never in the page before the learner commits. Signed-in answers are stored
 * (the first one counts); anonymous scores are kept in the browser.
 */
export function Challenge({
  set,
  initialAnswers,
  savedScore,
  streak,
  signedIn,
  onAnswered,
  onFinished,
}: {
  set: DailySetView;
  initialAnswers: (AnsweredQuestion | null)[];
  /** The day's first finished score (server for accounts, browser otherwise). */
  savedScore: number | null;
  streak: number;
  signedIn: boolean;
  onAnswered: (response: AnswerResponse) => void;
  /** Called once when an anonymous learner finishes their first round of the day. */
  onFinished: (score: number) => void;
}) {
  const questions = set.questions;
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  const total = questions.length;
  const [answers, setAnswers] = useState<(AnsweredQuestion | null)[]>(() =>
    questions.map((_, i) => initialAnswers[i] ?? null)
  );
  const firstOpen = answers.findIndex((a) => a === null);
  const [index, setIndex] = useState(firstOpen === -1 ? 0 : firstOpen);
  const [mode, setMode] = useState<Mode>(savedScore !== null || firstOpen === -1 ? "result" : "play");
  const [pending, setPending] = useState<number | null>(null);
  const [error, setError] = useState<{ message: string; choice: number } | null>(null);

  if (total === 0) {
    return (
      <section className={card} aria-labelledby="challenge-title" lang={lang === "en" ? undefined : lang}>
        <StepLabel id="challenge-title" n={2} title={tx("Today's 5-question challenge")} done={false} />
        <p className="text-[15px] text-[#4A4A46]">{tx("Today's questions aren't ready yet. Please check back soon.")}</p>
      </section>
    );
  }

  const roundScore = answers.filter((a) => a?.correct).length;

  const choose = async (choice: number) => {
    if (pending !== null || answers[index]) return;
    setPending(choice);
    setError(null);
    try {
      const response = await postAnswer(set.id, index, choice);
      setAnswers((prev) => prev.map((a, i) => (i === index ? { choice, ...response.feedback } : a)));
      onAnswered(response);
    } catch (e) {
      setError({ message: e instanceof DailyApiError ? e.message : tx("Something went wrong."), choice });
    } finally {
      setPending(null);
    }
  };

  const next = () => {
    if (index + 1 < total) {
      setIndex(index + 1);
      return;
    }
    setMode("result");
    if (!signedIn && savedScore === null) onFinished(roundScore);
  };

  const replay = () => {
    setAnswers(questions.map(() => null));
    setIndex(0);
    setError(null);
    setMode("play");
  };

  const done = savedScore !== null;

  return (
    <section className={card} aria-labelledby="challenge-title" lang={lang === "en" ? undefined : lang}>
      <StepLabel id="challenge-title" n={2} title={tx("Today's 5-question challenge")} done={done} />
      {mode === "result" ? (
        <ResultPanel
          score={savedScore ?? roundScore}
          total={total}
          streak={streak}
          note={
            savedScore !== null && answers.every(Boolean) && roundScore !== savedScore
              ? tx("This round: {score}/{total}. Your first round of the day counts.", { score: roundScore, total })
              : tx("New questions tomorrow.")
          }
          signedIn={signedIn}
          onAgain={replay}
        />
      ) : (
        <QuestionPanel
          key={index}
          question={questions[index]}
          index={index}
          total={total}
          answered={answers[index]}
          pending={pending}
          error={error}
          onChoose={choose}
          onNext={next}
        />
      )}
    </section>
  );
}

function QuestionPanel({
  question,
  index,
  total,
  answered,
  pending,
  error,
  onChoose,
  onNext,
}: {
  question: DailySetView["questions"][number];
  index: number;
  total: number;
  answered: AnsweredQuestion | null;
  pending: number | null;
  error: { message: string; choice: number } | null;
  onChoose: (choice: number) => void;
  onNext: () => void;
}) {
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  const isArticle = question.kind === "article";

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <div className="flex flex-1 gap-1.5" aria-hidden>
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={cn("h-1.5 flex-1 rounded-full", i <= index ? "bg-[#2546E8]" : "bg-[#EAEAE5]")} />
          ))}
        </div>
        <span className="text-[13px] font-semibold tabular-nums text-[#686863]">
          {index + 1} / {total}
        </span>
      </div>

      <fieldset className="min-w-0">
        <legend className="w-full [overflow-wrap:anywhere]">
          <span
            className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]"
            lang={isArticle ? "de" : undefined}
          >
            {anyPhrase(question.label, lang)}
          </span>
          <span
            className={cn("mt-1.5 block font-bold text-[#191919]", isArticle ? "text-[28px] tracking-[-0.02em]" : "text-[17px]")}
            lang={question.promptIsGerman ? "de" : lang === "en" ? undefined : lang}
          >
            <Rich text={localize(question.prompt, lang, tx)} />
          </span>
          {question.hint ? <span className="mt-1 block text-[15px] text-[#686863]">{question.hint}</span> : null}
        </legend>

        <div className={cn("mt-5 grid gap-2.5", isArticle ? "grid-cols-3" : "grid-cols-1 sm:grid-cols-2")}>
          {question.options.map((option, oi) => {
            const isAnswer = answered?.correctIndex === oi;
            const selected = answered?.choice === oi || pending === oi;
            let style = "border-[#EAEAE5] bg-[#FCFCFA] hover:border-[#D6D6CF] hover:bg-[#F5F5F1] active:bg-[#EDEDE8]";
            if (answered && isAnswer) style = "border-[#157A45] bg-[#ECF7F0]";
            else if (answered && selected) style = "border-[#C42B1C] bg-[#FCEDEB]";
            else if (answered) style = "border-[#EAEAE5] bg-[#FCFCFA] opacity-60";
            else if (pending === oi) style = "border-[#2546E8] bg-[#EFF2FE]";
            return (
              <button
                key={oi}
                type="button"
                onClick={() => onChoose(oi)}
                disabled={answered !== null || pending !== null}
                aria-pressed={selected}
                className={cn(
                  "flex min-h-12 min-w-0 touch-manipulation items-center gap-3 rounded-xl border px-4 py-3 text-left text-[16px] font-semibold text-[#191919] transition-colors disabled:cursor-default",
                  isArticle && "justify-center text-[18px]",
                  style
                )}
              >
                {!isArticle ? (
                  <span className="text-[12px] font-bold text-[#686863]" aria-hidden>
                    {LETTERS[oi]}
                  </span>
                ) : null}
                <span className={cn("min-w-0 [overflow-wrap:anywhere]", !isArticle && "flex-1")} lang={question.kind === "meaning" ? undefined : "de"}>
                  <Rich text={option} />
                </span>
                {pending === oi ? <Loader2 size={17} className="animate-spin text-[#2546E8]" aria-label={tx("checking")} /> : null}
                {answered && isAnswer ? <Check size={17} className="text-[#157A45]" aria-label={tx("correct answer")} /> : null}
                {answered && selected && !isAnswer ? <X size={17} className="text-[#C42B1C]" aria-label={tx("your answer")} /> : null}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div aria-live="polite">
        {error ? (
          <div className="mt-5 rounded-xl bg-[#FCEDEB] p-4">
            <p className="text-[15px] font-semibold text-[#C42B1C]">{error.message}</p>
            <button type="button" onClick={() => onChoose(error.choice)} className={cn(secondaryButton, "mt-3")}>
              <RotateCcw size={15} aria-hidden /> {tx("Try again")}
            </button>
          </div>
        ) : null}
        {answered ? (
          <div className={cn("mt-5 rounded-xl p-4", answered.correct ? "bg-[#ECF7F0]" : "bg-[#FCEDEB]")}>
            <p className={cn("text-[15px] font-bold", answered.correct ? "text-[#157A45]" : "text-[#C42B1C]")}>
              {answered.correct ? <span lang="de">Richtig!</span> : tx("Not quite.")}
            </p>
            {answered.explanation ? (
              <p className="mt-1 text-[15px] leading-relaxed text-[#2E2E2B]">
                <Rich text={localize(answered.explanation, lang, tx)} />
              </p>
            ) : null}
            {answered.learnMore ? (
              <Link
                href={answered.learnMore.href}
                className="mt-1 inline-flex min-h-11 items-center text-[14px] font-semibold text-[#2546E8] underline-offset-2 hover:underline"
              >
                {tx("Read more: {label}", { label: anyPhrase(answered.learnMore.label, lang) })}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>

      {answered ? (
        <div className="sticky bottom-[calc(env(safe-area-inset-bottom)+12px)] mt-5 sm:static">
          <button type="button" onClick={onNext} className={cn(primaryButton, "w-full sm:w-auto")}>
            {tx(index === total - 1 ? "See my score" : "Next question")} <ArrowRight size={16} aria-hidden />
          </button>
        </div>
      ) : null}
    </div>
  );
}

function ResultPanel({
  score,
  total,
  streak,
  note,
  signedIn,
  onAgain,
}: {
  score: number;
  total: number;
  streak: number;
  note: string;
  signedIn: boolean;
  onAgain: () => void;
}) {
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  const share = shareDailyText(score, streak, `${SITE_URL}${DAILY_PATH}`);
  return (
    <div>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <span className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-[#EFF2FE] text-[#2546E8]">
          <Trophy size={20} aria-hidden />
          <span className="mt-1 text-[22px] font-bold tabular-nums">
            {score}/{total}
          </span>
        </span>
        <div className="flex-1">
          <p className="text-[18px] font-bold text-[#191919]" role="status">
            {tx(resultMessage(score, total))}
          </p>
          <p className="mt-1 text-[14px] text-[#686863]">{note}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
        <a href={whatsappHref(share)} target="_blank" rel="noopener noreferrer" className={primaryButton}>
          <Share2 size={15} aria-hidden /> {tx("Share my score")}
        </a>
        <button type="button" onClick={onAgain} className={secondaryButton}>
          <RotateCcw size={15} aria-hidden /> {tx("Practise again")}
        </button>
      </div>
      {!signedIn ? (
        <p className="mt-4 rounded-xl bg-[#FFF8F2] p-3 text-[14px] text-[#4A4A46]">
          {tx("This score is only saved in this browser.")}{" "}
          <Link
            href={`/signup?next=${encodeURIComponent(DAILY_PATH)}`}
            className="font-semibold text-[#E8590C] underline underline-offset-2"
          >
            {tx("Create a free account")}
          </Link>{" "}
          {tx("to keep it and your streak on every phone.")}
        </p>
      ) : null}
    </div>
  );
}
