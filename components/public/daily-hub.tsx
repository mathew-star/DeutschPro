"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Flame, Layers, RotateCcw, Share2, Target, Trophy, X } from "lucide-react";
import { SpeakButton } from "@/components/public/speak-button";
import {
  CHALLENGE_SIZE,
  DAILY_PATH,
  DAILY_STEPS,
  bestStreak,
  currentStreak,
  dailyChallenge,
  dayKey,
  loadDueReviewLists,
  loadProgress,
  listName,
  saveProgress,
  shareDailyText,
  stepsDone,
  updateDay,
  wordLabel,
  wordOfTheDay,
  type DailyProgress,
  type DailyQuestion,
  type DayEntry,
  type DueList,
} from "@/lib/public/daily";
import { splitBold } from "@/lib/public/grammar";
import { SITE_URL } from "@/lib/public/site-url";
import { cn } from "@/lib/utils";

const BLUE = "#2546E8";
const LETTERS = ["A", "B", "C", "D"];
const card = "rounded-2xl border border-[#EAEAE5] bg-white p-5 sm:p-7 shadow-[0_1px_2px_rgba(25,25,25,0.05)]";

const whatsappHref = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;

function Rich({ text }: { text: string }) {
  return (
    <>
      {splitBold(text).map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>))}
    </>
  );
}

function StepLabel({ n, title, done }: { n: number; title: string; done: boolean }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-bold",
          done ? "bg-[#157A45] text-white" : "bg-[#EFF2FE] text-[#2546E8]"
        )}
        aria-hidden
      >
        {done ? <Check size={16} /> : n}
      </span>
      <h2 className="text-[19px] font-bold tracking-[-0.02em] text-[#191919]">{title}</h2>
      {done ? <span className="sr-only">(done today)</span> : null}
    </div>
  );
}

function GoalRing({ done }: { done: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const filled = (done / DAILY_STEPS) * c;
  return (
    <div className="relative h-16 w-16 shrink-0" aria-hidden>
      <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" stroke="#EAEAE5" strokeWidth="7" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke={done === DAILY_STEPS ? "#157A45" : BLUE}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${c}`}
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[15px] font-bold tabular-nums text-[#191919]">
        {done}/{DAILY_STEPS}
      </span>
    </div>
  );
}

function StatusCard({ progress, today }: { progress: DailyProgress; today: string }) {
  const streak = currentStreak(progress, today);
  const best = bestStreak(progress);
  const done = stepsDone(progress.days[today]);
  const challengeDoneToday = progress.days[today]?.score !== undefined;

  return (
    <div className={cn(card, "grid gap-5 sm:grid-cols-2")}>
      <div className="flex items-center gap-4">
        <span
          className={cn(
            "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl",
            streak > 0 ? "bg-[#FFF1E6] text-[#E8590C]" : "bg-[#F5F5F1] text-[#B8B8B3]"
          )}
          aria-hidden
        >
          <Flame size={30} />
        </span>
        <div>
          <p className="text-[28px] font-bold leading-none tabular-nums text-[#191919]">
            {streak} <span className="text-[16px] font-semibold text-[#4A4A46]">{streak === 1 ? "day" : "days"} in a row</span>
          </p>
          <p className="mt-1.5 text-[13px] text-[#686863]">
            {streak === 0
              ? "Finish today's challenge to start your streak."
              : challengeDoneToday
                ? `Great! Come back tomorrow to make it ${streak + 1}.`
                : "Do today's challenge to keep your streak."}
            {best > streak ? ` Best: ${best}.` : ""}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4 sm:border-l sm:border-[#EAEAE5] sm:pl-5">
        <GoalRing done={done} />
        <div>
          <p className="text-[16px] font-bold text-[#191919]">
            {done === DAILY_STEPS ? "Today's goal reached" : "Today's goal"}
          </p>
          <p className="mt-1 text-[13px] text-[#686863]">
            {done === DAILY_STEPS
              ? "All 3 steps done. Viel Erfolg morgen!"
              : "Word of the day, the 5-question challenge and your reviews. About 5 minutes."}
          </p>
        </div>
      </div>
    </div>
  );
}

function WordOfTheDay({ today, entry, onDone }: { today: string; entry: DayEntry | undefined; onDone: () => void }) {
  const word = wordOfTheDay(today);
  const label = wordLabel(word);
  const share = `German word of the day: ${label} = ${word.en}.\n„${word.sentenceDe}“\nLearn one job word a day, free: ${SITE_URL}${DAILY_PATH}`;

  return (
    <section className={card} aria-labelledby="wotd">
      <StepLabel n={1} title="Word of the day" done={!!entry?.word} />
      <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">{word.trade}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <p id="wotd" className="text-[34px] font-bold tracking-[-0.03em] text-[#191919]" lang="de">
          <span className="text-[#2546E8]">{word.article}</span> {word.noun}
        </p>
        <SpeakButton text={label} label={`Listen to ${label}`} color={BLUE} size={20} rate={0.8} />
      </div>
      <p className="mt-1 text-[17px] text-[#4A4A46]">{word.en}</p>

      <div className="mt-5 rounded-xl bg-[#F7F8FE] p-4">
        <div className="flex items-start gap-1">
          <p className="flex-1 text-[15px] font-semibold text-[#191919]" lang="de">
            {word.sentenceDe}
          </p>
          <SpeakButton text={word.sentenceDe} label="Listen to the example sentence" color={BLUE} size={16} />
        </div>
        <p className="mt-1 text-[14px] text-[#686863]">{word.sentenceEn}</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {entry?.word ? (
          <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#157A45]">
            <Check size={16} /> Learned today
          </span>
        ) : (
          <button
            type="button"
            onClick={onDone}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2546E8] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1C3AD2]"
          >
            <Check size={16} /> I learned it
          </button>
        )}
        <a
          href={whatsappHref(share)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#EAEAE5] px-4 text-[14px] font-semibold text-[#191919] hover:bg-[#F5F5F1]"
        >
          <Share2 size={15} /> Share on WhatsApp
        </a>
      </div>
    </section>
  );
}

function resultMessage(score: number): string {
  if (score === CHALLENGE_SIZE) return "Perfect! Sehr gut!";
  if (score >= CHALLENGE_SIZE - 1) return "Very good. Read the one you missed.";
  if (score >= 3) return "Good work. A little better every day.";
  return "Every day counts. Read the explanations and try again tomorrow.";
}

function Challenge({
  today,
  savedScore,
  streak,
  onFinish,
}: {
  today: string;
  savedScore: number | undefined;
  streak: number;
  onFinish: (score: number) => void;
}) {
  // Round 0 is the day's shared challenge; each "Practise again" brings a fresh set.
  const [round, setRound] = useState(0);
  const questions = useMemo(() => dailyChallenge(today, round), [today, round]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [playing, setPlaying] = useState(savedScore === undefined);

  const doneToday = savedScore !== undefined;
  const score = answers.filter((a, i) => a === questions[i].answer).length;
  const finished = answers.every((a) => a !== null) && index >= questions.length;

  const restart = () => {
    setRound((r) => r + 1);
    setAnswers(Array.from({ length: CHALLENGE_SIZE }, () => null));
    setIndex(0);
    setPlaying(true);
  };

  const next = () => {
    const nextIndex = index + 1;
    setIndex(nextIndex);
    // Only the first finished round of the day counts for the score and streak.
    if (nextIndex >= questions.length && !doneToday) onFinish(score);
  };

  let body: React.ReactNode;
  if (!playing && doneToday) {
    body = (
      <ResultPanel score={savedScore} streak={streak} note="New questions tomorrow." onAgain={restart} againLabel="Practise with new questions" />
    );
  } else if (finished) {
    body = (
      <ResultPanel
        score={doneToday ? savedScore : score}
        streak={streak}
        note={doneToday && score !== savedScore ? `Practice round: ${score}/${CHALLENGE_SIZE}. Your first round of the day counts.` : "New questions tomorrow."}
        onAgain={restart}
        againLabel="Practise with new questions"
      />
    );
  } else {
    body = (
      <QuestionPanel
        key={index}
        question={questions[index]}
        index={index}
        chosen={answers[index]}
        onChoose={(oi) =>
          setAnswers((prev) => (prev[index] !== null ? prev : prev.map((a, i) => (i === index ? oi : a))))
        }
        onNext={next}
        last={index === questions.length - 1}
      />
    );
  }

  return (
    <section className={card} aria-labelledby="challenge-title">
      <div id="challenge-title">
        <StepLabel n={2} title="Today's 5-question challenge" done={doneToday} />
      </div>
      {body}
    </section>
  );
}

function QuestionPanel({
  question,
  index,
  chosen,
  onChoose,
  onNext,
  last,
}: {
  question: DailyQuestion;
  index: number;
  chosen: number | null;
  onChoose: (i: number) => void;
  onNext: () => void;
  last: boolean;
}) {
  const locked = chosen !== null;
  const right = chosen === question.answer;
  const kind = question.kind === "article" ? "der, die or das?" : question.kind === "meaning" ? "Meaning" : "Grammar";

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <div className="flex flex-1 gap-1.5" aria-hidden>
          {Array.from({ length: CHALLENGE_SIZE }, (_, i) => (
            <span key={i} className={cn("h-1.5 flex-1 rounded-full", i <= index ? "bg-[#2546E8]" : "bg-[#EAEAE5]")} />
          ))}
        </div>
        <span className="text-[13px] font-semibold tabular-nums text-[#686863]">
          {index + 1} / {CHALLENGE_SIZE}
        </span>
      </div>

      <fieldset className="min-w-0">
        <legend className="w-full [overflow-wrap:anywhere]">
          <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">{kind}</span>
          <span
            className={cn(
              "mt-1.5 block font-bold text-[#191919]",
              question.kind === "article" ? "text-[28px] tracking-[-0.02em]" : "text-[17px]"
            )}
            lang={question.kind === "meaning" ? undefined : "de"}
          >
            <Rich text={question.prompt} />
          </span>
          {question.hint ? <span className="mt-1 block text-[15px] text-[#686863]">{question.hint}</span> : null}
        </legend>

        <div className={cn("mt-5 grid gap-2.5", question.kind === "article" ? "grid-cols-3" : "grid-cols-1 sm:grid-cols-2")}>
          {question.options.map((option, oi) => {
            const isAnswer = question.answer === oi;
            const selected = chosen === oi;
            let style = "border-[#EAEAE5] bg-[#FCFCFA] hover:border-[#D6D6CF] hover:bg-[#F5F5F1]";
            if (locked && isAnswer) style = "border-[#157A45] bg-[#ECF7F0]";
            else if (locked && selected) style = "border-[#C42B1C] bg-[#FCEDEB]";
            else if (locked) style = "border-[#EAEAE5] bg-[#FCFCFA] opacity-60";
            return (
              <button
                key={oi}
                type="button"
                onClick={() => onChoose(oi)}
                disabled={locked}
                aria-pressed={selected}
                className={cn(
                  "flex min-h-12 min-w-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-[15px] font-semibold text-[#191919] transition-colors disabled:cursor-default",
                  question.kind === "article" && "justify-center text-[18px]",
                  style
                )}
              >
                {question.kind !== "article" ? (
                  <span className="text-[12px] font-bold text-[#686863]" aria-hidden>
                    {LETTERS[oi]}
                  </span>
                ) : null}
                <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                  <Rich text={option} />
                </span>
                {locked && isAnswer ? <Check size={17} className="text-[#157A45]" aria-label="correct answer" /> : null}
                {locked && selected && !isAnswer ? <X size={17} className="text-[#C42B1C]" aria-label="your answer" /> : null}
              </button>
            );
          })}
        </div>
      </fieldset>

      {locked ? (
        <div className={cn("mt-5 rounded-xl p-4", right ? "bg-[#ECF7F0]" : "bg-[#FCEDEB]")} aria-live="polite">
          <p className={cn("text-[15px] font-bold", right ? "text-[#157A45]" : "text-[#C42B1C]")}>
            {right ? "Richtig!" : "Not quite."}
          </p>
          <p className="mt-1 text-[14px] leading-relaxed text-[#2E2E2B]">
            <Rich text={question.explanation} />
          </p>
          {question.learnMore ? (
            <Link href={question.learnMore.href} className="mt-2 inline-block text-[13px] font-semibold text-[#2546E8] underline-offset-2 hover:underline">
              Read more: {question.learnMore.label}
            </Link>
          ) : null}
        </div>
      ) : null}

      {locked ? (
        <button
          type="button"
          onClick={onNext}
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2546E8] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1C3AD2]"
        >
          {last ? "See my score" : "Next question"} <ArrowRight size={16} />
        </button>
      ) : null}
    </div>
  );
}

function ResultPanel({
  score,
  streak,
  note,
  onAgain,
  againLabel,
}: {
  score: number;
  streak: number;
  note: string;
  onAgain: () => void;
  againLabel: string;
}) {
  const share = shareDailyText(score, streak, `${SITE_URL}${DAILY_PATH}`);
  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
      <span className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-[#EFF2FE] text-[#2546E8]">
        <Trophy size={20} aria-hidden />
        <span className="mt-1 text-[22px] font-bold tabular-nums">
          {score}/{CHALLENGE_SIZE}
        </span>
      </span>
      <div className="flex-1">
        <p className="text-[18px] font-bold text-[#191919]">{resultMessage(score)}</p>
        <p className="mt-1 text-[14px] text-[#686863]">{note}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={whatsappHref(share)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2546E8] px-5 text-[14px] font-semibold text-white hover:bg-[#1C3AD2]"
          >
            <Share2 size={15} /> Share my score
          </a>
          <button
            type="button"
            onClick={onAgain}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#EAEAE5] px-4 text-[14px] font-semibold text-[#191919] hover:bg-[#F5F5F1]"
          >
            <RotateCcw size={15} /> {againLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

function Reviews({ due, entry, onOpen }: { due: DueList[]; entry: DayEntry | undefined; onOpen: () => void }) {
  const total = due.reduce((sum, l) => sum + l.due, 0);
  return (
    <section className={card} aria-labelledby="reviews-title">
      <div id="reviews-title">
        <StepLabel n={3} title={total > 0 ? "Words to review today" : "Learn new words"} done={!!entry?.review} />
      </div>
      {total > 0 ? (
        <>
          <p className="mb-4 text-[15px] text-[#4A4A46]">
            <strong className="text-[#191919]">{total}</strong> flashcard {total === 1 ? "word is" : "words are"} due. Reviewing at the right time is how words stay in your head.
          </p>
          <ul className="flex flex-col gap-2.5">
            {due.map((list) => (
              <li key={list.href}>
                <Link
                  href={`${list.href}#flashcards`}
                  onClick={onOpen}
                  className="flex min-h-12 items-center gap-3 rounded-xl border border-[#EAEAE5] px-4 py-3 hover:border-[#D6D6CF] hover:bg-[#F5F5F1]"
                >
                  <Layers size={17} className="text-[#2546E8]" aria-hidden />
                  <span className="flex-1 text-[15px] font-semibold text-[#191919]">{listName(list.href)}</span>
                  <span className="rounded-full bg-[#FFF1E6] px-2.5 py-0.5 text-[12px] font-bold text-[#E8590C]">{list.due} due</span>
                  <ArrowRight size={15} className="text-[#686863]" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <p className="mb-4 text-[15px] text-[#4A4A46]">
            No words are due right now. Open the word list for your job and do 10 flashcards. WortSchicht remembers them and brings each word back just before you forget it.
          </p>
          <Link
            href="/vocabulary"
            onClick={onOpen}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2546E8] px-5 text-[14px] font-semibold text-white hover:bg-[#1C3AD2]"
          >
            <Target size={16} /> Choose my word list
          </Link>
        </>
      )}
    </section>
  );
}

/** The interactive part of /today; everything here depends on the learner's own date and browser. */
export function DailyHub() {
  const [state, setState] = useState<{ today: string; progress: DailyProgress; due: DueList[] } | null>(null);

  useEffect(() => {
    const now = new Date();
    /* eslint-disable-next-line react-hooks/set-state-in-effect -- the date and localStorage are only known after mount */
    setState({ today: dayKey(now), progress: loadProgress(), due: loadDueReviewLists(now.getTime()) });
  }, []);

  if (!state) {
    return (
      <div className="flex flex-col gap-5" aria-busy="true">
        {[120, 320, 360].map((h) => (
          <div key={h} className="animate-pulse rounded-2xl bg-[#F0F0EB]" style={{ height: h }} />
        ))}
      </div>
    );
  }

  const { today, progress, due } = state;
  const entry = progress.days[today];
  const mark = (patch: DayEntry) => {
    const next = updateDay(progress, today, patch);
    saveProgress(next);
    setState({ ...state, progress: next });
  };

  return (
    <div className="flex flex-col gap-5">
      <StatusCard progress={progress} today={today} />
      <WordOfTheDay today={today} entry={entry} onDone={() => mark({ word: true })} />
      <Challenge
        today={today}
        savedScore={entry?.score}
        streak={currentStreak(progress, today)}
        onFinish={(score) => mark({ score })}
      />
      <Reviews due={due} entry={entry} onOpen={() => mark({ review: true })} />
    </div>
  );
}
