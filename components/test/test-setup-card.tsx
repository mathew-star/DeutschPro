"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { ArrowRight, Loader2, Timer, AlertTriangle } from "lucide-react";
import { t } from "@/lib/design/tokens";
import {
  DEFAULT_QUESTION_COUNT,
  DIFFICULTY_OPTIONS,
  MIN_QUESTION_COUNT,
  PER_QUESTION_TIMER_OPTIONS,
  QUESTION_COUNT_OPTIONS,
  SKILL_FOCUS_OPTIONS,
  TOTAL_TIMER_OPTIONS,
} from "@/lib/public/test-config";
import type {
  SkillFocus,
  TestDifficulty,
  TestType,
  TimerMode,
} from "@/lib/public/test-types";

interface TestSetupCardProps {
  testType: TestType;
  professionSlug: string | null;
  professionName: string | null;
  availabilityByDifficulty: Record<string, number>;
}

const TIMER_MODES: { value: TimerMode; label: string }[] = [
  { value: "none", label: "No timer" },
  { value: "total", label: "Whole test" },
  { value: "perQuestion", label: "Per question" },
];

export function TestSetupCard({
  testType,
  professionSlug,
  professionName,
  availabilityByDifficulty,
}: TestSetupCardProps) {
  const router = useRouter();

  const [difficulty, setDifficulty] = useState<TestDifficulty>("mixed");
  const [questionCount, setQuestionCount] = useState<number>(DEFAULT_QUESTION_COUNT);
  const [timerMode, setTimerMode] = useState<TimerMode>("total");
  const [totalSeconds, setTotalSeconds] = useState<number>(900);
  const [perQuestionSeconds, setPerQuestionSeconds] = useState<number>(45);
  const [skillFocus, setSkillFocus] = useState<SkillFocus>("all");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const available = availabilityByDifficulty[difficulty] ?? 0;
  const effectiveCount = Math.min(questionCount, available);
  const notEnough = available > 0 && available < questionCount;

  const totalAvailable = useMemo(
    () => Object.values(availabilityByDifficulty).reduce((max, n) => Math.max(max, n), 0),
    [availabilityByDifficulty]
  );

  async function handleStart() {
    if (available === 0) return;
    setSubmitting(true);
    setError(null);

    const timerSeconds =
      timerMode === "total"
        ? totalSeconds
        : timerMode === "perQuestion"
          ? perQuestionSeconds
          : null;

    const countToSend = Math.max(
      MIN_QUESTION_COUNT,
      Math.min(questionCount, available)
    );

    try {
      const res = await fetch("/api/test/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          testType,
          professionSlug,
          difficulty,
          questionCount: countToSend,
          timerMode,
          timerSeconds,
          skillFocus,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(
          data?.code === "NO_QUESTIONS"
            ? "There aren't enough questions for these settings yet. Try a different difficulty."
            : (data?.error ?? "Could not start the test. Please try again.")
        );
        setSubmitting(false);
        return;
      }

      router.push(`/test/session/${data.token}`);
    } catch {
      setError("Network error. Please check your connection and try again.");
      setSubmitting(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="corner-brackets relative"
      style={{ background: t.inkRaised, border: `1px solid ${t.lineOnInk}` }}
    >
      <div
        className="px-6 py-3 flex items-center justify-between"
        style={{ borderBottom: `1px solid ${t.lineOnInk}` }}
      >
        <span className="font-mono-tag text-[10px] uppercase" style={{ color: t.fog }}>
          Work order · Test configuration
        </span>
        <span className="font-mono-tag text-[10px]" style={{ color: t.fog }}>
          {testType === "general" ? "GEN-01" : "PRO-01"}
        </span>
      </div>

      <div className="p-6 sm:p-8">
        <p className="font-mono-tag text-[11px] uppercase mb-2" style={{ color: t.signalOnInk }}>
          {testType === "general"
            ? "General German proficiency"
            : `Profession test · ${professionName ?? ""}`}
        </p>
        <h1
          className="font-bold mb-1"
          style={{
            fontSize: "clamp(1.5rem, 3.5vw, 2.1rem)",
            color: t.prose,
            fontFamily: "var(--font-unbounded), sans-serif",
            letterSpacing: "-0.02em",
          }}
        >
          Configure your test
        </h1>
        <p className="text-[13px] mb-8" style={{ color: t.fog }}>
          {totalAvailable} questions in the bank · no sign-up · results in ~5 min
        </p>

        <Field label="Difficulty">
          <div className="grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2">
            {DIFFICULTY_OPTIONS.map((opt) => {
              const count = availabilityByDifficulty[opt.value] ?? 0;
              const active = difficulty === opt.value;
              const disabled = count === 0;
              return (
                <motion.button
                  key={opt.value}
                  type="button"
                  disabled={disabled}
                  whileHover={disabled ? undefined : { y: -2 }}
                  whileTap={disabled ? undefined : { scale: 0.98 }}
                  onClick={() => setDifficulty(opt.value)}
                  className="text-left p-3 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                  style={{
                    background: active ? t.signal : t.ink,
                    border: `1px solid ${active ? t.signal : t.lineOnInk}`,
                  }}
                >
                  <span className="block text-[14px] font-semibold" style={{ color: t.prose }}>
                    {opt.label}
                  </span>
                  <span
                    className="block font-mono-tag text-[10px] mt-0.5"
                    style={{ color: active ? "rgba(244,241,233,0.85)" : t.fog }}
                  >
                    {opt.description}
                  </span>
                  <span
                    className="block font-mono-tag text-[10px] mt-1"
                    style={{ color: active ? "rgba(244,241,233,0.75)" : t.graphite }}
                  >
                    {count} available
                  </span>
                </motion.button>
              );
            })}
          </div>
        </Field>

        <Field label="Number of questions">
          <div className="flex flex-wrap gap-2">
            {QUESTION_COUNT_OPTIONS.map((n) => {
              const active = questionCount === n;
              return (
                <motion.button
                  key={n}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setQuestionCount(n)}
                  className="px-4 py-2 text-[13px] font-semibold"
                  style={{
                    background: active ? t.signal : t.ink,
                    color: t.prose,
                    border: `1px solid ${active ? t.signal : t.lineOnInk}`,
                  }}
                >
                  {n}
                </motion.button>
              );
            })}
          </div>
          {notEnough ? (
            <p className="mt-2 font-mono-tag text-[11px]" style={{ color: t.ochre }}>
              Only {available} available — your test will use {available}.
            </p>
          ) : null}
        </Field>

        <Field label="Timer">
          <div className="flex flex-wrap gap-2 mb-3">
            {TIMER_MODES.map((mode) => {
              const active = timerMode === mode.value;
              return (
                <button
                  key={mode.value}
                  type="button"
                  onClick={() => setTimerMode(mode.value)}
                  className="px-4 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5"
                  style={{
                    background: active ? t.signal : t.ink,
                    color: t.prose,
                    border: `1px solid ${active ? t.signal : t.lineOnInk}`,
                  }}
                >
                  {mode.value !== "none" ? <Timer size={13} /> : null}
                  {mode.label}
                </button>
              );
            })}
          </div>
          {timerMode === "total" ? (
            <DurationPicker options={TOTAL_TIMER_OPTIONS} value={totalSeconds} onChange={setTotalSeconds} />
          ) : null}
          {timerMode === "perQuestion" ? (
            <DurationPicker
              options={PER_QUESTION_TIMER_OPTIONS}
              value={perQuestionSeconds}
              onChange={setPerQuestionSeconds}
            />
          ) : null}
        </Field>

        <Field label="Focus">
          <div className="flex flex-wrap gap-2">
            {SKILL_FOCUS_OPTIONS.map((opt) => {
              const active = skillFocus === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSkillFocus(opt.value)}
                  className="px-3.5 py-1.5 text-[12px] font-semibold"
                  style={{
                    background: active ? t.signal : t.ink,
                    color: t.prose,
                    border: `1px solid ${active ? t.signal : t.lineOnInk}`,
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </Field>

        {available === 0 ? (
          <AlertBox tone="warn">
            No questions for this difficulty yet. Pick another difficulty above, or try the general
            test.
          </AlertBox>
        ) : null}

        {error ? <AlertBox tone="error">{error}</AlertBox> : null}

        <motion.button
          type="button"
          onClick={handleStart}
          disabled={submitting || available === 0}
          whileHover={{ y: submitting ? 0 : -2 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-semibold disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          style={{ background: t.signal, color: t.prose }}
        >
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Preparing your test…
            </>
          ) : (
            <>
              Start test
              <ArrowRight size={16} />
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <p className="font-mono-tag text-[11px] uppercase mb-2.5" style={{ color: t.fog }}>
        {label}
      </p>
      {children}
    </div>
  );
}

function DurationPicker({
  options,
  value,
  onChange,
}: {
  options: { seconds: number | null; label: string }[];
  value: number;
  onChange: (s: number) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = value === opt.seconds;
        return (
          <button
            key={opt.label}
            type="button"
            onClick={() => opt.seconds != null && onChange(opt.seconds)}
            className="px-3.5 py-1.5 text-[12px] font-semibold"
            style={{
              background: active ? t.cobalt : t.ink,
              color: t.prose,
              border: `1px solid ${active ? t.cobalt : t.lineOnInk}`,
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function AlertBox({
  tone,
  children,
}: {
  tone: "warn" | "error";
  children: React.ReactNode;
}) {
  const color = tone === "warn" ? t.ochre : t.signal;
  return (
    <div
      className="flex items-start gap-2.5 p-3 mb-5"
      style={{ background: t.ink, border: `1px solid ${color}55` }}
    >
      <AlertTriangle size={16} style={{ color }} className="mt-0.5 shrink-0" />
      <p className="text-[13px]" style={{ color: t.fog }}>
        {children}
      </p>
    </div>
  );
}
