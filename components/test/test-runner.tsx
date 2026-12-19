"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Flag, LogOut } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { useRunnerStore } from "@/lib/stores/test-runner-store";
import { testShortcut } from "@/lib/public/test-keyboard";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import "./test-runner.css";
import { clearProgress, saveProgress } from "@/lib/stores/test-progress";
import type { SanitizedQuestion, TestSettings } from "@/lib/public/test-types";
import { QuestionCard } from "@/components/test/question-card";
import { TimerBar } from "@/components/test/timer-bar";
import { AnalysingOverlay } from "@/components/test/protocol-visuals";
import { useSiteLang } from "@/lib/public/site-lang";
import { testText, type TestKey } from "@/lib/public/test-text";
import { professionName as localProfessionName } from "@/lib/public/profession-names";

interface TestRunnerProps {
  token: string;
  questions: SanitizedQuestion[];
  settings: TestSettings;
  testType: "general" | "profession";
  professionName: string | null;
  /** For the profession name in the learner's language. */
  professionSlug?: string | null;
}

const TICK_MS = 250;

export function TestRunner({
  token,
  questions,
  settings,
  testType,
  professionName,
  professionSlug = null,
}: TestRunnerProps) {
  const router = useRouter();
  const lang = useSiteLang();
  const tx = (key: TestKey, vars?: Record<string, string | number>) => testText(key, lang, vars);
  const textLang = lang === "en" ? undefined : lang;

  const initialized = useRunnerStore((s) => s.token === token);
  const currentIndex = useRunnerStore((s) => s.currentIndex);
  const answers = useRunnerStore((s) => s.answers);
  const status = useRunnerStore((s) => s.status);
  const startedAt = useRunnerStore((s) => s.startedAt);
  const init = useRunnerStore((s) => s.init);
  const select = useRunnerStore((s) => s.select);
  const clear = useRunnerStore((s) => s.clear);
  const nextAction = useRunnerStore((s) => s.next);
  const prevAction = useRunnerStore((s) => s.prev);
  const setStatus = useRunnerStore((s) => s.setStatus);

  const lastIndex = questions.length - 1;
  const [confirming, setConfirming] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const elapsedRef = useRef<Record<string, number>>({});
  const segStartRef = useRef<number>(0);
  const activeQidRef = useRef<string>(questions[0]?.id ?? "");

  useEffect(() => {
    init(token, questions.map((q) => q.id));
    elapsedRef.current = {};
    segStartRef.current = Date.now();
    activeQidRef.current = questions[0]?.id ?? "";
  }, [token, questions, init]);

  // Persist progress so a refresh mid-test restores answers and cursor.
  useEffect(() => {
    if (!initialized || status !== "running") return;
    saveProgress(token, { currentIndex, answers, startedAt });
  }, [initialized, status, token, currentIndex, answers, startedAt]);

  const flushElapsed = useCallback(() => {
    const now = Date.now();
    const qid = activeQidRef.current;
    if (qid) {
      elapsedRef.current[qid] =
        (elapsedRef.current[qid] ?? 0) + (now - segStartRef.current);
    }
    segStartRef.current = now;
  }, []);

  useEffect(() => {
    if (!initialized) return;
    const newQid = questions[currentIndex]?.id ?? "";
    if (newQid !== activeQidRef.current) {
      flushElapsed();
      activeQidRef.current = newQid;
    }
  }, [currentIndex, initialized, questions, flushElapsed]);

  const submit = useCallback(
    async () => {
      const state = useRunnerStore.getState();
      if (state.status === "submitting" || state.status === "submitted") return;

      flushElapsed();
      setSubmitError(null);
      setStatus("submitting");

      const payload = {
        token,
        durationMs: Date.now() - state.startedAt,
        answers: questions.map((q) => ({
          questionId: q.id,
          selectedOption: state.answers[q.id] ?? null,
          elapsedMs: Math.round(elapsedRef.current[q.id] ?? 0),
        })),
      };

      try {
        const res = await fetch("/api/test/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => null);
          throw new Error(data?.error ?? "Submit failed");
        }
        setStatus("submitted");
        clearProgress(token);
        router.push(`/test/result/${token}`);
      } catch {
        setStatus("running");
        setSubmitError(testText("run.submitError", lang));
      }
    },
    [token, questions, flushElapsed, setStatus, router, lang]
  );

  const [remaining, setRemaining] = useState<number | null>(null);
  const totalDeadlineRef = useRef<number | null>(null);

  useEffect(() => {
    if (!initialized) return;
    if (settings.timerMode !== "total" || !settings.timerSeconds) return;

    totalDeadlineRef.current = startedAt + settings.timerSeconds * 1000;
    const id = setInterval(() => {
      const left = Math.max(0, ((totalDeadlineRef.current ?? 0) - Date.now()) / 1000);
      setRemaining(left);
      if (left <= 0) {
        clearInterval(id);
        void submit();
      }
    }, TICK_MS);
    return () => clearInterval(id);
  }, [initialized, settings.timerMode, settings.timerSeconds, startedAt, submit]);

  const [perQRemaining, setPerQRemaining] = useState<number | null>(null);

  useEffect(() => {
    if (!initialized) return;
    if (settings.timerMode !== "perQuestion" || !settings.timerSeconds) return;

    const deadline = Date.now() + settings.timerSeconds * 1000;
    const resetId = window.setTimeout(() => setPerQRemaining(settings.timerSeconds), 0);

    const id = setInterval(() => {
      const left = Math.max(0, (deadline - Date.now()) / 1000);
      setPerQRemaining(left);
      if (left <= 0) {
        clearInterval(id);
        if (currentIndex >= lastIndex) void submit();
        else nextAction(lastIndex);
      }
    }, TICK_MS);
    return () => {
      clearTimeout(resetId);
      clearInterval(id);
    };
  }, [
    initialized,
    settings.timerMode,
    settings.timerSeconds,
    currentIndex,
    lastIndex,
    nextAction,
    submit,
  ]);

  const answeredCount = useMemo(
    () => questions.filter((q) => answers[q.id] != null).length,
    [questions, answers]
  );
  const unanswered = questions.length - answeredCount;

  const question = questions[currentIndex];
  const isLast = currentIndex >= lastIndex;
  const submitting = status === "submitting" || status === "submitted";

  const handleSubmitClick = useCallback(() => {
    if (unanswered > 0 && !confirming) {
      setConfirming(true);
      return;
    }
    void submit();
  }, [unanswered, confirming, submit]);

  // Keyboard: 1–4 select, arrows navigate, Enter advances/submits.
  useEffect(() => {
    if (!initialized || submitting || !question) return;

    function onKeyDown(e: KeyboardEvent) {
      const interactive = e.target instanceof Element && Boolean(e.target.closest("button, a, input, textarea, select, [contenteditable='true'], [role='radio'], [role='dialog']"));
      const command = testShortcut(e.key, interactive, e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing);
      if (!command) return;
      e.preventDefault();
      if (command.type === "select") {
        if (command.option < question.options.length) select(question.id, command.option);
      } else if (command.type === "next") {
        if (isLast) handleSubmitClick();
        else {
          setConfirming(false);
          nextAction(lastIndex);
        }
      } else if (currentIndex > 0) {
        setConfirming(false);
        prevAction();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    initialized,
    submitting,
    question,
    select,
    isLast,
    handleSubmitClick,
    nextAction,
    prevAction,
    currentIndex,
    lastIndex,
  ]);

  if (!initialized || questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <motion.span
          className="h-10 w-10 border-2 border-t-transparent rounded-full"
          style={{ borderColor: t.signal, borderTopColor: "transparent" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
        />
        <p className="font-mono-tag text-[11px] uppercase" style={{ color: t.fog }}>
          {tx("run.loading")}
        </p>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence>{submitting ? <AnalysingOverlay /> : null}</AnimatePresence>

      <div className="test-runner mx-auto max-w-2xl min-w-0" lang={textLang}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h1 className="text-lg font-semibold" style={{ color: t.prose }}>{tx("run.title")}</h1>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button type="button" disabled={submitting} className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm" style={{ color: t.paperRaised }}><LogOut size={16} aria-hidden /> {tx("run.exit")}</button>
            </AlertDialogTrigger>
            <AlertDialogContent lang={textLang}>
              <AlertDialogHeader>
                <AlertDialogTitle>{tx("run.leaveTitle")}</AlertDialogTitle>
                <AlertDialogDescription>{tx("run.leaveText")}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{tx("run.keep")}</AlertDialogCancel>
                <AlertDialogAction onClick={() => router.push("/test")}>{tx("run.leave")}</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <div
          className="mb-4 px-4 py-3 flex items-center justify-between gap-4"
          style={{ border: `1px solid ${t.lineOnInk}`, background: t.inkRaised }}
        >
          <div>
              <p className="font-mono-tag text-[10px] uppercase" style={{ color: t.signalOnInk }}>
              {tx("run.active")}
            </p>
            <p className="text-[13px] font-semibold mt-0.5" style={{ color: t.prose }}>
              {testType === "profession" && professionName
                ? localProfessionName(professionSlug ?? "", professionName, lang)
                : tx("run.general")}
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono-tag text-[9px] uppercase mb-0.5" style={{ color: t.fog }}>
              {tx("run.progress")}
            </p>
            <span className="font-mono-tag text-[13px] font-bold" style={{ color: t.prose }}>
              {String(currentIndex + 1).padStart(2, "0")}
              <span style={{ color: t.fog }}> / {String(questions.length).padStart(2, "0")}</span>
            </span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex gap-[3px] mb-3">
            {questions.map((q, i) => {
              const answered = answers[q.id] != null;
              const active = i === currentIndex;
              return (
                <motion.span
                  key={q.id}
                  className="h-[6px] flex-1"
                  animate={{
                    background: active ? t.signal : answered ? t.cobalt : t.lineOnInk,
                    opacity: active ? 1 : answered ? 0.85 : 0.5,
                  }}
                  transition={{ duration: 0.2 }}
                />
              );
            })}
          </div>

          {settings.timerMode === "total" && remaining != null ? (
            <TimerBar
              remaining={remaining}
              total={settings.timerSeconds ?? 0}
              label={tx("run.timeRemaining")}
              variant="total"
            />
          ) : null}
        </div>

        {settings.timerMode === "perQuestion" && perQRemaining != null ? (
          <div className="mb-4">
            <TimerBar
              remaining={perQRemaining}
              total={settings.timerSeconds ?? 0}
              label={tx("run.thisQuestion")}
              variant="perQuestion"
            />
          </div>
        ) : null}

        <div
          className="corner-brackets mb-6 p-4 sm:p-8"
          style={{ background: t.inkRaised, border: `1px solid ${t.lineOnInk}` }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={question.id}
              initial={{ opacity: 0, x: 28, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -28, filter: "blur(4px)" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <QuestionCard
                question={question}
                selected={answers[question.id] ?? null}
                onSelect={(option) => select(question.id, option)}
                onClear={() => clear(question.id)}
                index={currentIndex}
                total={questions.length}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {submitError ? <p role="alert" className="mb-4 rounded-xl border p-4 text-base" style={{ color: t.prose, borderColor: t.error }}>{submitError}</p> : null}
        <div className="test-runner__actions flex items-stretch justify-between gap-3 sm:items-center">
          <button
            type="button"
            onClick={() => {
              setConfirming(false);
              prevAction();
            }}
            disabled={currentIndex === 0 || submitting}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-[13px] font-semibold transition-opacity disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
            style={{ background: t.ink, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
          >
            <ArrowLeft size={15} />
            {tx("run.back")}
          </button>

          {isLast || submitError ? (
            <motion.button
              type="button"
              onClick={handleSubmitClick}
              disabled={submitting}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold disabled:opacity-50 sm:flex-none sm:px-6"
              style={{ background: t.signal, color: t.prose }}
            >
              <Flag size={15} />
              {submitError ? tx("run.retry") : confirming ? tx("run.submitBlank", { n: unanswered }) : tx("run.finish")}
            </motion.button>
          ) : (
            <motion.button
              type="button"
              onClick={() => {
                setConfirming(false);
                nextAction(lastIndex);
              }}
              disabled={submitting}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-[13px] font-semibold disabled:opacity-50 sm:flex-none sm:px-6"
              style={{ background: t.prose, color: t.ink }}
            >
              {tx("run.next")}
              <ArrowRight size={15} />
            </motion.button>
          )}
        </div>

        <p className="mt-6 text-center font-mono-tag text-[10px]" style={{ color: t.fog }}>
          <span className="hidden sm:inline">{tx("run.keys")}</span>{tx("run.answered", { n: answeredCount, total: questions.length })}
        </p>
      </div>
    </>
  );
}
