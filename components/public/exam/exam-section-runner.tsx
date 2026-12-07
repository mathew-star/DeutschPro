"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, Play, RotateCcw, X } from "lucide-react";
import { t } from "@/lib/design/tokens";
import {
  PASS_RATE,
  examSectionPath,
  mockExamPath,
  percent,
  scoreSection,
  sectionQuestions,
  splitGapText,
  type ExamGroup,
  type ExamQuestion,
  type ExamSection,
  type SectionScore,
} from "@/lib/public/exam";
import { mockResultsStore } from "@/lib/public/exam/results-store";
import { ExamAudio } from "@/components/public/exam/exam-audio";

const unbounded = { fontFamily: "var(--font-unbounded), sans-serif" };

interface Props {
  mockSlug: string;
  mockTitle: string;
  section: ExamSection;
  next: { id: ExamSection["id"]; title: string } | null;
}

type Phase = "intro" | "running" | "done";

function clock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/** Runs one timed exam section: intro, questions with a countdown, then the marked result. */
export function ExamSectionRunner({ mockSlug, mockTitle, section, next }: Props) {
  const questions = useMemo(() => sectionQuestions(section), [section]);
  // Index of each group's first question, so numbering runs on across parts.
  const groupStarts = useMemo(() => {
    const sizes = section.parts.flatMap((p) => p.groups.map((g) => g.questions.length));
    const starts = sizes.map((_, i) => sizes.slice(0, i).reduce((a, b) => a + b, 0));
    const offsets = section.parts.map((_, pi) =>
      section.parts.slice(0, pi).reduce((n, p) => n + p.groups.length, 0)
    );
    return section.parts.map((p, pi) => p.groups.map((_, gi) => starts[offsets[pi] + gi]));
  }, [section]);
  const [phase, setPhase] = useState<Phase>("intro");
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [secondsLeft, setSecondsLeft] = useState(section.minutes * 60);
  const [score, setScore] = useState<SectionScore | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [deadline, setDeadline] = useState(0);

  const answered = answers.filter((a) => a !== null).length;

  const finish = (byTimer: boolean) => {
    const result = scoreSection(section, answers);
    setScore(result);
    setTimedOut(byTimer);
    setPhase("done");
    window.speechSynthesis?.cancel();
    mockResultsStore.save(mockSlug, section.id, {
      correct: result.correct,
      total: result.total,
      finishedAt: new Date().toISOString(),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Countdown against a fixed deadline; at zero the section is handed in automatically.
  const finishRef = useRef(finish);
  useEffect(() => {
    finishRef.current = finish;
  });
  useEffect(() => {
    if (phase !== "running") return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.round((deadline - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) {
        window.clearInterval(timer);
        finishRef.current(true);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, deadline]);

  // Warn before leaving a section that is in progress.
  useEffect(() => {
    if (phase !== "running") return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  const start = () => {
    setAnswers(questions.map(() => null));
    setSecondsLeft(section.minutes * 60);
    setDeadline(Date.now() + section.minutes * 60 * 1000);
    setScore(null);
    setTimedOut(false);
    setAttempt((n) => n + 1);
    setPhase("running");
    window.scrollTo({ top: 0 });
  };

  const submit = () => {
    const open = questions.length - answered;
    if (open > 0 && !window.confirm(`${open} ${open === 1 ? "question is" : "questions are"} not answered. Hand in anyway?`)) return;
    finish(false);
  };

  const choose = (qi: number, oi: number) => {
    if (phase !== "running") return;
    setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)));
  };

  if (phase === "intro") {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="p-6 sm:p-8" style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}>
          <h2 className="text-[20px] font-bold" style={{ color: t.ink, ...unbounded }}>
            Before you start
          </h2>
          <ul className="mt-4 flex flex-col gap-2 text-[15px] leading-relaxed" style={{ color: t.ink }}>
            <li>
              • {section.parts.length} {section.parts.length === 1 ? "part" : "parts"}, {questions.length} questions,{" "}
              <strong>{section.minutes} minutes</strong>. The timer starts when you press Start.
            </li>
            <li>• When the time is up, your answers are handed in automatically.</li>
            {section.id === "hoeren" ? (
              <li>
                • Each recording can only be played as often as in the exam (once or twice). Use headphones and read
                the questions before you press Play.
              </li>
            ) : null}
            <li>• No tutor, no translations and no hints until you hand in, just like the real exam.</li>
            <li>• You need {Math.round(PASS_RATE * 100)}% to pass this part.</li>
          </ul>
          <button
            type="button"
            onClick={start}
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 text-[14px] font-semibold"
            style={{ background: t.signal, color: t.prose }}
          >
            <Play size={16} aria-hidden /> Start {section.title.toLowerCase()} ({section.minutes} min)
          </button>
        </div>
      </div>
    );
  }

  const done = phase === "done";

  return (
    <div className="max-w-3xl mx-auto pb-28">
      {done && score ? (
        <div className="mb-10 p-6 sm:p-8 flex flex-col gap-3" style={{ background: t.ink, color: t.prose }} role="status">
          <p className="font-mono-tag text-[11px] uppercase" style={{ color: score.passed ? "#7FB08F" : t.signal }}>
            {score.passed ? "Passed" : "Not passed yet"}
            {timedOut ? " · time was up" : ""}
          </p>
          <p className="font-bold" style={{ fontSize: "clamp(1.8rem, 5vw, 2.6rem)", ...unbounded }}>
            {score.correct} / {score.total} · {percent(score)}%
          </p>
          <p className="text-[14px]" style={{ color: t.fog }}>
            {score.passed
              ? `You reached the ${Math.round(PASS_RATE * 100)}% pass line for ${section.titleDe}. Check the answers below to see what you missed.`
              : `You need ${Math.ceil(score.total * PASS_RATE)} correct answers to pass. Go through the answers below, then try again.`}
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            {next ? (
              <Link
                href={examSectionPath(mockSlug, next.id)}
                className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
                style={{ background: t.signal, color: t.prose }}
              >
                Next: {next.title} <ArrowRight size={15} />
              </Link>
            ) : null}
            <Link
              href={mockExamPath(mockSlug)}
              className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
              style={{ background: t.inkRaised, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
            >
              {next ? "All parts" : "See your full result"}
            </Link>
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
              style={{ background: t.inkRaised, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
            >
              <RotateCcw size={14} /> Try again
            </button>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-14">
        {section.parts.map((part, pi) => (
          <section key={part.title}>
            <p className="font-mono-tag text-[11px] uppercase" style={{ color: t.signal }}>
              {section.titleDe} · {part.title}
            </p>
            <p className="mt-2 mb-6 text-[15px] font-semibold" style={{ color: t.ink }}>
              {part.instructions}
            </p>
            <div className="flex flex-col gap-10">
              {part.groups.map((group, gi) => {
                return (
                  <Group
                    key={`${attempt}-${gi}`}
                    group={group}
                    firstIndex={groupStarts[pi][gi]}
                    answers={answers}
                    done={done}
                    onChoose={choose}
                    audioLabel={`${part.title}${part.groups.length > 1 ? ` · Text ${gi + 1}` : ""}`}
                  />
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {!done ? (
        <div
          className="fixed bottom-0 left-0 right-0 z-40"
          style={{ background: "rgba(21,23,27,0.96)", borderTop: `1px solid ${t.lineOnInk}` }}
        >
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4 px-5 py-3">
            <div className="flex items-center gap-4">
              <span
                className="inline-flex items-center gap-2 font-mono-tag text-[15px] font-semibold"
                style={{ color: secondsLeft <= 60 ? t.signal : t.prose }}
                aria-label={`Time left ${clock(secondsLeft)}`}
              >
                <Clock size={16} aria-hidden /> {clock(secondsLeft)}
              </span>
              <span className="font-mono-tag text-[11px]" style={{ color: t.fog }}>
                {answered} / {questions.length} answered
              </span>
            </div>
            <button
              type="button"
              onClick={submit}
              className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
              style={{ background: t.signal, color: t.prose }}
            >
              <Check size={15} aria-hidden /> Hand in
            </button>
          </div>
        </div>
      ) : null}

      {done ? (
        <p className="mt-12 text-[13px]" style={{ color: t.graphite }}>
          {mockTitle} is DeutschPro practice material in the style of B1 exams. It is not an official Goethe-Institut or
          telc exam, and the score is only a guide.
        </p>
      ) : null}
    </div>
  );
}

interface GroupProps {
  group: ExamGroup;
  firstIndex: number;
  answers: (number | null)[];
  done: boolean;
  onChoose: (qi: number, oi: number) => void;
  audioLabel: string;
}

function Group({ group, firstIndex, answers, done, onChoose, audioLabel }: GroupProps) {
  return (
    <div className="flex flex-col gap-5">
      {group.texts && group.texts.some((x) => x.label) ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {group.texts.map((text) => (
            <div key={text.label} className="p-4 text-[14px] leading-relaxed" style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color: t.ink }} lang="de">
              <span className="mr-2 font-mono-tag text-[12px] font-semibold uppercase" style={{ color: t.signal }}>
                {text.label}
              </span>
              {text.body}
            </div>
          ))}
        </div>
      ) : (
        group.texts?.map((text) => (
          <article
            key={text.title ?? text.body.slice(0, 20)}
            className="p-6 sm:p-7"
            style={{ background: t.paperRaised, borderLeft: `3px solid ${t.ink}` }}
            lang="de"
          >
            {text.title ? (
              <h3 className="mb-4 text-[18px] font-bold" style={{ color: t.ink, ...unbounded }}>
                {text.title}
              </h3>
            ) : null}
            {text.body.split(/\n\s*\n/).map((para, i) => (
              <p key={i} className="mb-3 last:mb-0 text-[16px] leading-[1.75]" style={{ color: t.ink }}>
                {para}
              </p>
            ))}
          </article>
        ))
      )}

      {group.audio ? (
        done ? (
          <details className="p-4 text-[14px]" style={{ background: t.paperRaised, border: `1px solid ${t.line}` }} open>
            <summary className="cursor-pointer font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
              Transcript · {audioLabel}
            </summary>
            <div className="mt-3 flex flex-col gap-2 leading-relaxed" style={{ color: t.ink }} lang="de">
              {group.audio.lines.map((line, i) => (
                <p key={i}>
                  {line.speaker ? <strong>{line.speaker}: </strong> : null}
                  {line.text}
                </p>
              ))}
            </div>
          </details>
        ) : (
          <ExamAudio audio={group.audio} label={audioLabel} />
        )
      ) : null}

      {group.gapText ? <GapText text={group.gapText} firstIndex={firstIndex} answers={answers} group={group} done={done} /> : null}

      <ol className="flex flex-col gap-4">
        {group.questions.map((q, i) => (
          <QuestionRow
            key={i}
            number={firstIndex + i + 1}
            question={q}
            chosen={answers[firstIndex + i]}
            done={done}
            gap={Boolean(group.gapText)}
            onChoose={(oi) => onChoose(firstIndex + i, oi)}
          />
        ))}
      </ol>
    </div>
  );
}

function GapText({
  text,
  firstIndex,
  answers,
  group,
  done,
}: {
  text: string;
  firstIndex: number;
  answers: (number | null)[];
  group: ExamGroup;
  done: boolean;
}) {
  return (
    <article
      className="p-6 sm:p-7 text-[16px] leading-[1.9] whitespace-pre-line"
      style={{ background: t.paperRaised, borderLeft: `3px solid ${t.ink}`, color: t.ink }}
      lang="de"
    >
      {splitGapText(text).map((piece, i) => {
        if (typeof piece === "string") return <span key={i}>{piece}</span>;
        const q = group.questions[piece - 1];
        const chosen = answers[firstIndex + piece - 1];
        const filled = chosen !== null && q ? q.options[chosen] : null;
        const right = done && q ? chosen === q.answer : null;
        return (
          <span
            key={i}
            className="mx-0.5 inline-flex items-center gap-1 px-2 font-mono-tag text-[13px]"
            style={{
              border: `1.5px solid ${right === null ? (filled ? t.ink : t.graphite) : right ? t.moss : t.signal}`,
              background: filled ? t.paper : "transparent",
            }}
          >
            <span style={{ color: t.graphite }}>{piece}</span>
            {filled ? <span style={{ color: t.ink }}>{filled}</span> : <span style={{ color: t.graphite }}>____</span>}
          </span>
        );
      })}
    </article>
  );
}

interface QuestionRowProps {
  number: number;
  question: ExamQuestion;
  chosen: number | null;
  done: boolean;
  gap: boolean;
  onChoose: (oi: number) => void;
}

function QuestionRow({ number, question, chosen, done, gap, onChoose }: QuestionRowProps) {
  const compact = gap || question.options.every((o) => o.length <= 8);

  const optionStyle = (oi: number) => {
    const selected = chosen === oi;
    const isAnswer = question.answer === oi;
    if (done && isAnswer) return { border: `1.5px solid ${t.moss}`, background: `${t.moss}1f` };
    if (done && selected) return { border: `1.5px solid ${t.signal}`, background: `${t.signal}14` };
    if (selected) return { border: `1.5px solid ${t.ink}`, background: t.ink, color: t.prose };
    return { border: `1.5px solid ${t.line}`, background: "transparent" };
  };

  return (
    <li>
      <fieldset className="p-4 sm:p-5" style={{ border: `1px solid ${t.line}`, background: t.paper }}>
        <legend className="sr-only">Question {number}</legend>
        <div className={compact ? "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" : ""}>
          <p className={`text-[15px] flex gap-3 ${compact ? "" : "mb-3"}`} style={{ color: t.ink }}>
            <span className="font-mono-tag text-[12px] pt-0.5" style={{ color: t.graphite }}>
              {number}.
            </span>
            <span className={gap ? "font-mono-tag" : "font-semibold"}>{gap ? `Gap ${question.prompt}` : question.prompt}</span>
          </p>
          <div className={compact ? "flex flex-wrap gap-2 shrink-0" : "flex flex-col gap-2"}>
            {question.options.map((option, oi) => (
              <label
                key={oi}
                className={`flex items-center gap-2 text-[14px] ${compact ? "px-3 py-2 min-w-11 justify-center" : "px-4 py-2.5"} ${done ? "" : "cursor-pointer"}`}
                style={{ color: t.ink, minHeight: 44, ...optionStyle(oi) }}
              >
                <input
                  type="radio"
                  name={`q${number}`}
                  className="sr-only"
                  checked={chosen === oi}
                  disabled={done}
                  onChange={() => onChoose(oi)}
                />
                {!compact ? (
                  <span className="font-mono-tag text-[11px] uppercase" style={{ color: chosen === oi && !done ? t.fog : t.graphite }}>
                    {String.fromCharCode(97 + oi)}
                  </span>
                ) : null}
                <span className={compact ? "font-semibold" : "flex-1"}>{option}</span>
                {done && question.answer === oi ? <Check size={15} style={{ color: t.moss }} aria-label="Correct answer" /> : null}
                {done && chosen === oi && question.answer !== oi ? (
                  <X size={15} style={{ color: t.signal }} aria-label="Your answer, not correct" />
                ) : null}
              </label>
            ))}
          </div>
        </div>
        {done && chosen === null ? (
          <p className="mt-2 text-[12px]" style={{ color: t.signalDark }}>
            Not answered.
          </p>
        ) : null}
      </fieldset>
    </li>
  );
}
