"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, Loader2, Play, RotateCcw, Send, X } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { PASS_RATE, mockExamPath, percent, type ExamSection, type WritingTask } from "@/lib/public/exam";
import { mockResultsStore } from "@/lib/public/exam/results-store";
import {
  MAX_CRITERION_SCORE,
  MAX_TASK_SCORE,
  WRITING_CRITERIA,
  WRITING_LIMITS,
  countWords,
  type WritingFeedback,
} from "@/lib/public/exam/writing";

const unbounded = { fontFamily: "var(--font-unbounded), sans-serif" };

type Phase = "intro" | "writing" | "marking" | "error" | "done";

function clock(seconds: number): string {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

interface Props {
  mockSlug: string;
  mockTitle: string;
  section: ExamSection;
}

/** The timed writing part: write the tasks, hand in, get AI marks and corrections per task. */
export function WritingRunner({ mockSlug, mockTitle, section }: Props) {
  const tasks = section.writing ?? [];
  const [phase, setPhase] = useState<Phase>("intro");
  const [texts, setTexts] = useState<string[]>(() => tasks.map(() => ""));
  const [secondsLeft, setSecondsLeft] = useState(section.minutes * 60);
  const [deadline, setDeadline] = useState(0);
  const [feedback, setFeedback] = useState<WritingFeedback[] | null>(null);
  const [error, setError] = useState("");
  const [timedOut, setTimedOut] = useState(false);

  const submit = async (byTimer: boolean) => {
    setTimedOut((was) => was || byTimer);
    setPhase("marking");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
    try {
      const res = await fetch("/api/exam/writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mock: mockSlug,
          answers: tasks.map((task, i) => ({ taskId: task.id, text: texts[i].slice(0, WRITING_LIMITS.maxChars) })),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { feedback?: WritingFeedback[]; error?: string };
      if (!res.ok || !data.feedback) {
        setError(data.error ?? "The marking could not finish. Your texts are still here; please try again.");
        setPhase("error");
        return;
      }
      const ordered = tasks.map((task) => data.feedback!.find((f) => f.taskId === task.id)!);
      setFeedback(ordered);
      setPhase("done");
      const correct = ordered.reduce((n, f) => n + f.total, 0);
      mockResultsStore.save(mockSlug, section.id, {
        correct,
        total: tasks.length * MAX_TASK_SCORE,
        finishedAt: new Date().toISOString(),
      });
    } catch {
      setError("No connection. Your texts are still here; check your internet and try again.");
      setPhase("error");
    }
  };

  // Countdown against a fixed deadline; at zero the texts are handed in.
  const submitRef = useRef(submit);
  useEffect(() => {
    submitRef.current = submit;
  });
  useEffect(() => {
    if (phase !== "writing") return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.round((deadline - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) {
        window.clearInterval(timer);
        void submitRef.current(true);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, deadline]);

  useEffect(() => {
    if (phase !== "writing" && phase !== "error") return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  const start = () => {
    setTexts(tasks.map(() => ""));
    setFeedback(null);
    setTimedOut(false);
    setSecondsLeft(section.minutes * 60);
    setDeadline(Date.now() + section.minutes * 60 * 1000);
    setPhase("writing");
    window.scrollTo({ top: 0 });
  };

  const handIn = () => {
    const empty = texts.filter((x) => countWords(x) === 0).length;
    if (empty > 0 && !window.confirm(`${empty} ${empty === 1 ? "task is" : "tasks are"} still empty. Hand in anyway?`)) return;
    void submit(false);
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
              • {tasks.length} tasks, <strong>{section.minutes} minutes</strong> in total:{" "}
              {tasks.map((x) => `${x.title} (about ${x.words} words, ${x.minutes} min)`).join(", ")}.
            </li>
            <li>• Write in German, in your own words. Cover every point of each task.</li>
            <li>• When the time is up, your texts are handed in automatically.</li>
            <li>
              • An AI examiner marks each text on task, structure, vocabulary and grammar, and shows your mistakes with
              corrections. Its marks are a guide, not an official result.
            </li>
            <li>• You need {Math.round(PASS_RATE * 100)}% to pass this part.</li>
          </ul>
          <button
            type="button"
            onClick={start}
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 text-[14px] font-semibold"
            style={{ background: t.signal, color: t.prose }}
          >
            <Play size={16} aria-hidden /> Start writing ({section.minutes} min)
          </button>
        </div>
      </div>
    );
  }

  const done = phase === "done" && feedback;
  const totalPoints = feedback ? feedback.reduce((n, f) => n + f.total, 0) : 0;
  const maxPoints = tasks.length * MAX_TASK_SCORE;
  const passed = totalPoints / maxPoints >= PASS_RATE;

  return (
    <div className="max-w-3xl mx-auto pb-28">
      {phase === "marking" ? (
        <div className="mb-10 p-6 flex items-center gap-4" style={{ background: t.ink, color: t.prose }} role="status">
          <Loader2 size={22} className="animate-spin" aria-hidden />
          <div>
            <p className="font-semibold">Marking your writing…</p>
            <p className="text-[13px]" style={{ color: t.fog }}>
              This takes about 10–20 seconds. Please keep this page open.
            </p>
          </div>
        </div>
      ) : null}

      {phase === "error" ? (
        <div className="mb-10 p-6 flex flex-col gap-3" style={{ background: t.paperRaised, border: `1.5px solid ${t.signal}` }} role="alert">
          <p className="font-semibold" style={{ color: t.ink }}>
            {error}
          </p>
          <button
            type="button"
            onClick={() => void submit(false)}
            className="self-start inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
            style={{ background: t.signal, color: t.prose }}
          >
            <Send size={14} aria-hidden /> Try marking again
          </button>
        </div>
      ) : null}

      {done ? (
        <div className="mb-10 p-6 sm:p-8 flex flex-col gap-3" style={{ background: t.ink, color: t.prose }} role="status">
          <p className="font-mono-tag text-[11px] uppercase" style={{ color: passed ? "#7FB08F" : t.signal }}>
            {passed ? "Passed" : "Not passed yet"}
            {timedOut ? " · time was up" : ""}
          </p>
          <p className="font-bold" style={{ fontSize: "clamp(1.8rem, 5vw, 2.6rem)", ...unbounded }}>
            {totalPoints} / {maxPoints} · {percent({ correct: totalPoints, total: maxPoints })}%
          </p>
          <p className="text-[14px]" style={{ color: t.fog }}>
            Marked by AI against the usual B1 criteria. Read the corrections for each task below, then compare your text
            with the improved version.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link
              href={mockExamPath(mockSlug)}
              className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
              style={{ background: t.signal, color: t.prose }}
            >
              See your full result <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
              style={{ background: t.inkRaised, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
            >
              <RotateCcw size={14} /> Write again
            </button>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-14">
        {tasks.map((task, i) => (
          <TaskBlock
            key={task.id}
            task={task}
            text={texts[i]}
            locked={phase !== "writing"}
            feedback={feedback?.[i] ?? null}
            onChange={(value) => setTexts((prev) => prev.map((x, j) => (j === i ? value : x)))}
          />
        ))}
      </div>

      {phase === "writing" ? (
        <div className="fixed bottom-0 left-0 right-0 z-40" style={{ background: "rgba(21,23,27,0.96)", borderTop: `1px solid ${t.lineOnInk}` }}>
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4 px-5 py-3">
            <div className="flex items-center gap-4">
              <span
                className="inline-flex items-center gap-2 font-mono-tag text-[15px] font-semibold"
                style={{ color: secondsLeft <= 120 ? t.signal : t.prose }}
                aria-label={`Time left ${clock(secondsLeft)}`}
              >
                <Clock size={16} aria-hidden /> {clock(secondsLeft)}
              </span>
              <span className="font-mono-tag text-[11px]" style={{ color: t.fog }}>
                {texts.map((x) => countWords(x)).join(" · ")} words
              </span>
            </div>
            <button
              type="button"
              onClick={handIn}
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
          telc exam. AI marking can be wrong; use it as a guide.
        </p>
      ) : null}
    </div>
  );
}

interface TaskBlockProps {
  task: WritingTask;
  text: string;
  locked: boolean;
  feedback: WritingFeedback | null;
  onChange: (value: string) => void;
}

function TaskBlock({ task, text, locked, feedback, onChange }: TaskBlockProps) {
  const words = countWords(text);
  const near = words >= Math.round(task.words * 0.8);
  const label = `${task.id}-text`;

  return (
    <section>
      <p className="font-mono-tag text-[11px] uppercase" style={{ color: t.signal }}>
        Schreiben · {task.title} · about {task.words} words · {task.minutes} min
      </p>
      <div className="mt-3 p-6 sm:p-7" style={{ background: t.paperRaised, borderLeft: `3px solid ${t.ink}` }} lang="de">
        {task.situation.split(/\n\s*\n/).map((para, i) => (
          <p key={i} className="mb-3 text-[16px] leading-[1.7]" style={{ color: t.ink }}>
            {para}
          </p>
        ))}
        <ul className="mt-2 flex flex-col gap-1.5">
          {task.points.map((point, i) => {
            const covered = feedback?.written ? feedback.pointsCovered[i] : null;
            return (
              <li key={i} className="flex gap-2 text-[15px]" style={{ color: t.ink }}>
                {covered === null ? (
                  <span style={{ color: t.graphite }}>–</span>
                ) : covered ? (
                  <Check size={16} className="mt-1 shrink-0" style={{ color: t.moss }} aria-label="Covered" />
                ) : (
                  <X size={16} className="mt-1 shrink-0" style={{ color: t.signal }} aria-label="Missing" />
                )}
                <span>{point}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <label htmlFor={label} className="sr-only">
        Your text for {task.title}
      </label>
      <textarea
        id={label}
        value={text}
        onChange={(e) => onChange(e.target.value)}
        readOnly={locked}
        maxLength={WRITING_LIMITS.maxChars}
        rows={task.words > 50 ? 10 : 6}
        lang="de"
        spellCheck={false}
        autoCorrect="off"
        autoCapitalize="sentences"
        placeholder={locked ? "" : "Schreiben Sie hier …"}
        className="mt-4 w-full p-4 text-[16px] leading-relaxed outline-none focus:ring-2"
        style={{ background: locked ? t.paper : "#FBF9F4", border: `1.5px solid ${t.line}`, color: t.ink }}
      />
      <p className="mt-1 font-mono-tag text-[11px]" style={{ color: near ? t.moss : t.graphite }}>
        {words} / about {task.words} words
      </p>

      {feedback ? <TaskFeedback feedback={feedback} /> : null}
    </section>
  );
}

function TaskFeedback({ feedback: f }: { feedback: WritingFeedback }) {
  return (
    <div className="mt-6 flex flex-col gap-6 p-6" style={{ background: t.paper, border: `1px solid ${t.line}` }}>
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
          AI marking
        </p>
        <p className="text-[20px] font-bold" style={{ color: t.ink, ...unbounded }}>
          {f.total} / {MAX_TASK_SCORE}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {WRITING_CRITERIA.map((c) => (
          <div key={c.key}>
            <div className="flex justify-between text-[13px]" style={{ color: t.ink }}>
              <span className="font-semibold">{c.label}</span>
              <span className="font-mono-tag">
                {f.scores[c.key]} / {MAX_CRITERION_SCORE}
              </span>
            </div>
            <div className="mt-1 flex gap-1" aria-hidden>
              {Array.from({ length: MAX_CRITERION_SCORE }, (_, i) => (
                <span key={i} className="h-1.5 flex-1" style={{ background: i < f.scores[c.key] ? t.ink : t.line }} />
              ))}
            </div>
            <p className="mt-1 text-[11px]" style={{ color: t.graphite }}>
              {c.hint}
            </p>
          </div>
        ))}
      </div>

      {f.summary ? (
        <p className="text-[15px] leading-relaxed" style={{ color: t.ink }}>
          {f.summary}
        </p>
      ) : null}

      {f.corrections.length > 0 ? (
        <div>
          <h4 className="mb-3 font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
            Corrections
          </h4>
          <ul className="flex flex-col gap-3">
            {f.corrections.map((c, i) => (
              <li key={i} className="text-[14px] leading-relaxed" style={{ color: t.ink }}>
                <span lang="de" className="line-through" style={{ color: t.signalDark }}>
                  {c.original}
                </span>{" "}
                →{" "}
                <span lang="de" className="font-semibold" style={{ color: t.moss }}>
                  {c.corrected}
                </span>
                {c.explanation ? (
                  <span className="block text-[13px]" style={{ color: t.graphite }}>
                    {c.explanation}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {f.improved ? (
        <div>
          <h4 className="mb-3 font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
            Improved version
          </h4>
          <p className="whitespace-pre-line text-[15px] leading-relaxed p-4" style={{ background: t.paperRaised, color: t.ink }} lang="de">
            {f.improved}
          </p>
        </div>
      ) : null}

      {f.tip ? (
        <p className="text-[14px]" style={{ color: t.ink }}>
          <strong>Tip: </strong>
          {f.tip}
        </p>
      ) : null}
    </div>
  );
}
