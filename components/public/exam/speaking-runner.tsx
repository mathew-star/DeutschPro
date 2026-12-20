"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, Loader2, Mic, Play, RotateCcw, Send, Square, Volume2, X } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { BOTTOM_BAR, PANEL, PANEL_BUTTON, PANEL_MUTED } from "../practice-styles";
import {
  PASS_RATE,
  mockExamPath,
  percent,
  type ExamLevel,
  type ExamSection,
  type SpeakingTask,
} from "@/lib/public/exam";
import { mockResultsStore } from "@/lib/public/exam/results-store";
import { MAX_TASK_SCORE, countWords, type WritingFeedback } from "@/lib/public/exam/writing";
import { SPEAKING_LIMITS, turnCount } from "@/lib/public/exam/speaking";
import {
  RECOGNITION_ERRORS,
  RECOGNITION_FALLBACK_ERROR,
  canRecognise,
  recognitionCtor,
  subscribeRecognition,
  type Recognition,
} from "@/lib/public/recognition";
import { speakGerman } from "@/lib/public/speech";
import { useSiteLang } from "@/lib/public/site-lang";
import { anyPhrase, phrase, type Phrase } from "@/lib/public/phrases";
import { withNodes } from "@/components/site/tx";
import { TaskFeedback } from "./writing-runner";

const unbounded = { fontFamily: "var(--font-unbounded), sans-serif" };

type Phase = "intro" | "speaking" | "marking" | "error" | "done";
/** Which answer the microphone is filling: task index and turn index. */
type Slot = { task: number; turn: number };

function clock(seconds: number): string {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

/** Stop a recording this long after the suggested speaking time, so nobody records by accident for ever. */
const OVERTIME = 1.5;
/** What each criterion means when the answer was spoken. */
const SPEAKING_HINTS = {
  task: "All points covered, fitting answers, right register and length",
  coherence: "Logical order, linking words, reacting to what was said",
};
/** Wall-clock time, read only from event handlers and timers. */
const now = () => Date.now();

interface Props {
  mockSlug: string;
  mockTitle: string;
  level: ExamLevel;
  section: ExamSection;
}

/** The timed speaking part: listen, answer out loud, hand in, get AI marks on the transcript. */
export function SpeakingRunner({ mockSlug, mockTitle, level, section }: Props) {
  const tasks = section.speaking ?? [];
  const blank = () => tasks.map((task) => Array.from({ length: turnCount(task) }, () => ""));
  const [phase, setPhase] = useState<Phase>("intro");
  const [turns, setTurns] = useState<string[][]>(blank);
  const [secondsLeft, setSecondsLeft] = useState(section.minutes * 60);
  const [deadline, setDeadline] = useState(0);
  const [feedback, setFeedback] = useState<WritingFeedback[] | null>(null);
  const [error, setError] = useState("");
  const [micError, setMicError] = useState("");
  const [active, setActive] = useState<Slot | null>(null);
  const [interim, setInterim] = useState("");
  const [recSeconds, setRecSeconds] = useState(0);
  const supported = useSyncExternalStore(subscribeRecognition, canRecognise, () => false);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  const sessionText = useRef("");
  const rec = useRef<{ instance: Recognition; slot: Slot; stopping: boolean; startedAt: number; limit: number } | null>(
    null,
  );

  const setTurn = (slot: Slot, update: (prev: string) => string) =>
    setTurns((prev) =>
      prev.map((list, i) => (i === slot.task ? list.map((x, j) => (j === slot.turn ? update(x) : x)) : list)),
    );

  const stopRecording = () => {
    const current = rec.current;
    if (!current) return;
    current.stopping = true;
    current.instance.stop();
  };

  const startRecording = (slot: Slot, task: SpeakingTask) => {
    const Ctor = recognitionCtor();
    if (!Ctor) return;
    stopRecording();
    window.speechSynthesis?.cancel();
    const limit = Math.max(30, Math.round(task.seconds * OVERTIME));
    const listen = () => {
      const instance = new Ctor();
      instance.lang = "de-DE";
      instance.interimResults = true;
      instance.continuous = true;
      instance.maxAlternatives = 1;
      instance.onresult = (e) => {
        let done = "";
        let pending = "";
        for (const result of Array.from(e.results)) {
          const text = result[0]?.transcript ?? "";
          if (result.isFinal) done += `${text} `;
          else pending += text;
        }
        // Results of one session are cumulative, so keep the finished part and show the rest live.
        const session = rec.current;
        if (session) sessionText.current = done;
        setInterim(pending);
      };
      instance.onerror = (e) => {
        if (e.error === "aborted" || e.error === "no-speech") return;
        setMicError(RECOGNITION_ERRORS[e.error] ?? RECOGNITION_FALLBACK_ERROR);
        if (rec.current) rec.current.stopping = true;
      };
      instance.onend = () => {
        const session = rec.current;
        if (!session || session.instance !== instance) return;
        const heard = sessionText.current.trim();
        sessionText.current = "";
        if (heard)
          setTurn(session.slot, (prev) =>
            (prev ? `${prev} ${heard}` : heard).slice(0, SPEAKING_LIMITS.maxCharsPerTurn),
          );
        setInterim("");
        const elapsed = (Date.now() - session.startedAt) / 1000;
        // Browsers end a session after a pause; carry on until the learner taps stop or time runs out.
        if (!session.stopping && elapsed < session.limit) {
          try {
            session.instance = listen();
            session.instance.start();
            return;
          } catch {
            // Fall through and stop.
          }
        }
        rec.current = null;
        setActive(null);
      };
      return instance;
    };
    const instance = listen();
    rec.current = { instance, slot, stopping: false, startedAt: now(), limit };
    sessionText.current = "";
    setMicError("");
    setInterim("");
    setRecSeconds(0);
    setActive(slot);
    try {
      instance.start();
    } catch {
      rec.current = null;
      setActive(null);
      setMicError("The microphone could not start. Please try again.");
    }
  };
  // Recording clock, and the hard stop after the suggested time plus a margin.
  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => {
      const session = rec.current;
      if (!session) return;
      const elapsed = Math.round((Date.now() - session.startedAt) / 1000);
      setRecSeconds(elapsed);
      if (elapsed >= session.limit) stopRecording();
    }, 500);
    return () => window.clearInterval(timer);
  }, [active]);

  useEffect(
    () => () => {
      if (rec.current) {
        rec.current.stopping = true;
        rec.current.instance.abort();
      }
    },
    [],
  );

  const submit = async (byTimer: boolean) => {
    if (rec.current) {
      rec.current.stopping = true;
      rec.current.instance.abort();
      rec.current = null;
      setActive(null);
    }
    setPhase("marking");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
    try {
      const res = await fetch("/api/exam/speaking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mock: mockSlug,
          lang,
          answers: tasks.map((task, i) => ({
            taskId: task.id,
            turns: turns[i].map((x) => x.slice(0, SPEAKING_LIMITS.maxCharsPerTurn)),
          })),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { feedback?: WritingFeedback[]; error?: string };
      if (!res.ok || !data.feedback) {
        setError(data.error ?? "The marking could not finish. Your answers are still here; please try again.");
        setPhase("error");
        return;
      }
      const ordered = tasks.map((task) => data.feedback!.find((f) => f.taskId === task.id)!);
      setFeedback(ordered);
      setPhase("done");
      mockResultsStore.save(mockSlug, section.id, {
        correct: ordered.reduce((n, f) => n + f.total, 0),
        total: tasks.length * MAX_TASK_SCORE,
        finishedAt: new Date().toISOString(),
      });
    } catch {
      setError("No connection. Your answers are still here; check your internet and try again.");
      setPhase("error");
    }
    void byTimer;
  };

  const submitRef = useRef(submit);
  useEffect(() => {
    submitRef.current = submit;
  });
  useEffect(() => {
    if (phase !== "speaking") return;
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
    if (phase !== "speaking" && phase !== "error") return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase]);

  const start = () => {
    setTurns(blank());
    setFeedback(null);
    setSecondsLeft(section.minutes * 60);
    setDeadline(Date.now() + section.minutes * 60 * 1000);
    setPhase("speaking");
    window.scrollTo({ top: 0 });
  };

  const handIn = () => {
    const empty = turns.filter((list) => countWords(list.join(" ")) === 0).length;
    if (
      empty > 0 &&
      !window.confirm(
        tx(empty === 1 ? "{n} task is still empty. Hand in anyway?" : "{n} tasks are still empty. Hand in anyway?", {
          n: empty,
        }),
      )
    )
      return;
    void submit(false);
  };

  if (phase === "intro") {
    return (
      <div className="max-w-3xl mx-auto" lang={lang === "en" ? undefined : lang}>
        <div className="p-6 sm:p-8" style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}>
          <h2 className="text-[20px] font-bold" style={{ color: t.ink, ...unbounded }}>
            {tx("Before you start")}
          </h2>
          <ul className="mt-4 flex flex-col gap-2 text-[15px] leading-relaxed" style={{ color: t.ink }}>
            <li>
              •{" "}
              {withNodes(
                tx("{n} tasks, **{m} minutes** in total, preparation included.", { n: tasks.length }).replace(
                  /\*\*(.+?)\*\*/,
                  "{bold}",
                ),
                { bold: <strong>{tx("{n} minutes", { n: section.minutes })}</strong> },
              )}
            </li>
            <li>
              •{" "}
              {tx(
                "Find a quiet place. Tap the microphone, speak German, and tap stop when you are done. Your words appear as text.",
              )}
            </li>
            <li>• {tx("In conversations, tap play to hear the examiner first, then answer.")}</li>
            <li>
              •{" "}
              {tx(
                "If the text has a recognition mistake, you can correct it before you hand in. Don't write new answers by hand.",
              )}
            </li>
            <li>
              •{" "}
              {tx(
                "An AI examiner marks what you said on task, structure, vocabulary and grammar. It only sees the text, so pronunciation is not marked. Its marks are a guide, not an official result.",
              )}
            </li>
            <li>• {tx("You need {n}% to pass this part.", { n: Math.round(PASS_RATE * 100) })}</li>
          </ul>
          {!supported ? (
            <p
              className="mt-4 p-3 text-[14px]"
              style={{ background: t.paper, border: `1px solid ${t.signal}`, color: t.ink }}
              role="note"
            >
              {tx(
                "This browser can't turn speech into text. Open this page in Chrome, Edge or Safari to speak. Here you can only type what you would say.",
              )}
            </p>
          ) : null}
          <button
            type="button"
            onClick={start}
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 text-[14px] font-semibold"
            style={{ background: t.signal, color: t.prose }}
          >
            <Play size={16} aria-hidden /> {tx("Start speaking ({n} min)", { n: section.minutes })}
          </button>
        </div>
      </div>
    );
  }

  const done = phase === "done" && feedback;
  const totalPoints = feedback ? feedback.reduce((n, f) => n + f.total, 0) : 0;
  const maxPoints = tasks.length * MAX_TASK_SCORE;
  const passed = totalPoints / maxPoints >= PASS_RATE;
  const locked = phase !== "speaking";

  return (
    <div className="max-w-3xl mx-auto pb-28" lang={lang === "en" ? undefined : lang}>
      {phase === "marking" ? (
        <div className="mb-10 p-6 flex items-center gap-4" style={PANEL} role="status">
          <Loader2 size={22} className="animate-spin" aria-hidden />
          <div>
            <p className="font-semibold">{tx("Marking your speaking…")}</p>
            <p className="text-[13px]" style={{ color: PANEL_MUTED }}>
              {tx("This takes about 10–20 seconds. Please keep this page open.")}
            </p>
          </div>
        </div>
      ) : null}

      {phase === "error" ? (
        <div
          className="mb-10 p-6 flex flex-col gap-3"
          style={{ background: t.paperRaised, border: `1.5px solid ${t.signal}` }}
          role="alert"
        >
          <p className="font-semibold" style={{ color: t.ink }}>
            {anyPhrase(error, lang)}
          </p>
          <button
            type="button"
            onClick={() => void submit(false)}
            className="self-start inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
            style={{ background: t.signal, color: t.prose }}
          >
            <Send size={14} aria-hidden /> {tx("Try marking again")}
          </button>
        </div>
      ) : null}

      {done ? (
        <div className="mb-10 p-6 sm:p-8 flex flex-col gap-3" style={PANEL} role="status">
          <p className="font-mono-tag text-[11px] uppercase" style={{ color: PANEL_MUTED }}>
            {tx(passed ? "Passed" : "Not passed yet")}
          </p>
          <p className="font-bold" style={{ fontSize: "clamp(1.8rem, 5vw, 2.6rem)", ...unbounded }}>
            {totalPoints} / {maxPoints} · {percent({ correct: totalPoints, total: maxPoints })}%
          </p>
          <p className="text-[14px]" style={{ color: PANEL_MUTED }}>
            {tx(
              "Marked by AI against the usual {level} criteria, from the text of what you said. Read the corrections for each task below, then compare your answers with the model answer.",
              { level },
            )}
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link
              href={mockExamPath(mockSlug)}
              className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
              style={{ background: t.prose, color: t.signal }}
            >
              {tx("See your full result")} <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
              style={PANEL_BUTTON}
            >
              <RotateCcw size={14} /> {tx("Speak again")}
            </button>
          </div>
        </div>
      ) : null}

      {micError ? (
        <p
          className="mb-6 p-3 text-[14px]"
          style={{ background: t.paperRaised, border: `1px solid ${t.signal}`, color: t.ink }}
          role="alert"
        >
          {anyPhrase(micError, lang)}
        </p>
      ) : null}

      <div className="flex flex-col gap-14">
        {tasks.map((task, i) => (
          <section key={task.id}>
            <p className="font-mono-tag text-[11px] uppercase" style={{ color: t.signal }}>
              {withNodes(
                tx(
                  task.kind === "dialogue"
                    ? "Sprechen · {title} · conversation · {n} min"
                    : "Sprechen · {title} · about {s} seconds · {n} min",
                  {
                    s: task.seconds,
                    n: task.minutes,
                  },
                ).replace("Sprechen", "{de}"),
                { de: <span lang="de">Sprechen</span>, title: <span lang="de">{task.title}</span> },
              )}
            </p>
            <TaskCard task={task} feedback={feedback?.[i] ?? null} />

            <div className="mt-5 flex flex-col gap-5">
              {turns[i].map((answer, j) => {
                const slot = { task: i, turn: j };
                const recording = active?.task === i && active.turn === j;
                const line = task.kind === "dialogue" ? task.examiner?.[j] : undefined;
                return (
                  <div key={j} className="flex flex-col gap-2">
                    {line ? (
                      <div
                        className="flex items-start gap-3 p-3"
                        style={{ background: t.paper, border: `1px solid ${t.line}` }}
                      >
                        <button
                          type="button"
                          onClick={() => speakGerman(line, 0.9)}
                          className="inline-flex shrink-0 items-center gap-1.5 px-3 py-1.5 text-[12px] font-semibold"
                          style={{ background: t.ink, color: t.prose }}
                          aria-label={tx("Play what the examiner says")}
                        >
                          <Volume2 size={14} aria-hidden /> {tx("Play")}
                        </button>
                        <p className="text-[14px] leading-relaxed" style={{ color: t.graphite }} lang="de">
                          {line}
                        </p>
                      </div>
                    ) : null}
                    <div className="flex items-center gap-3">
                      {supported && !locked ? (
                        <button
                          type="button"
                          onClick={() => (recording ? stopRecording() : startRecording(slot, task))}
                          disabled={active !== null && !recording}
                          className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold disabled:opacity-40"
                          style={{ background: recording ? t.ink : t.signal, color: t.prose }}
                          aria-pressed={recording}
                        >
                          {recording ? <Square size={14} aria-hidden /> : <Mic size={14} aria-hidden />}{" "}
                          {recording ? tx("Stop") : answer ? tx("Add more") : tx("Answer")}
                        </button>
                      ) : null}
                      <span className="font-mono-tag text-[11px]" style={{ color: recording ? t.signal : t.graphite }}>
                        {recording
                          ? tx("Listening… {time} / about {s} s", { time: clock(recSeconds), s: task.seconds })
                          : tx("{n} words", { n: countWords(answer) })}
                      </span>
                    </div>
                    <label htmlFor={`${task.id}-${j}`} className="sr-only">
                      {tx("Your answer for {title}", { title: task.title })}
                    </label>
                    <textarea
                      id={`${task.id}-${j}`}
                      value={recording && interim ? `${answer} ${interim}`.trim() : answer}
                      onChange={(e) => setTurn(slot, () => e.target.value)}
                      readOnly={locked || recording}
                      maxLength={SPEAKING_LIMITS.maxCharsPerTurn}
                      rows={task.kind === "monologue" ? 7 : 3}
                      lang="de"
                      spellCheck={false}
                      placeholder={
                        locked
                          ? ""
                          : supported
                            ? tx("Tap the microphone and speak.")
                            : "Schreiben Sie, was Sie sagen würden …"
                      }
                      className="w-full p-3 text-[15px] leading-relaxed outline-none focus:ring-2"
                      style={{
                        background: locked ? t.paper : "#FBF9F4",
                        border: `1.5px solid ${recording ? t.signal : t.line}`,
                        color: t.ink,
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {feedback?.[i] ? <TaskFeedback feedback={feedback[i]} hints={SPEAKING_HINTS} /> : null}
          </section>
        ))}
      </div>

      {phase === "speaking" ? (
        <div className="fixed bottom-0 left-0 right-0 z-40" style={BOTTOM_BAR}>
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-4 px-5 py-3">
            <span
              className="inline-flex items-center gap-2 font-mono-tag text-[15px] font-semibold"
              style={{ color: secondsLeft <= 120 ? t.error : t.ink }}
              aria-label={tx("Time left {time}", { time: clock(secondsLeft) })}
            >
              <Clock size={16} aria-hidden /> {clock(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={handIn}
              className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
              style={{ background: t.signal, color: t.prose }}
            >
              <Check size={15} aria-hidden /> {tx("Hand in")}
            </button>
          </div>
        </div>
      ) : null}

      {done ? (
        <p className="mt-12 text-[13px]" style={{ color: t.graphite }}>
          {tx(
            "{title} is WortSchicht practice material in the style of {level} exams. It is not an official Goethe-Institut or telc exam. AI marking can be wrong; use it as a guide.",
            { title: anyPhrase(mockTitle, lang), level },
          )}
        </p>
      ) : null}
    </div>
  );
}

function TaskCard({ task, feedback }: { task: SpeakingTask; feedback: WritingFeedback | null }) {
  return (
    <div
      className="mt-3 p-6 sm:p-7"
      style={{ background: t.paperRaised, borderLeft: `3px solid ${t.signal}`, borderRadius: "4px 16px 16px 4px" }}
      lang="de"
    >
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
  );
}
