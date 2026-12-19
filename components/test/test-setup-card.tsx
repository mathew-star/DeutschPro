"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, Loader2, SlidersHorizontal } from "lucide-react";
import { z } from "zod";
import {
  DEFAULT_QUESTION_COUNT,
  DIFFICULTY_OPTIONS,
  difficultyForLevel,
  PER_QUESTION_TIMER_OPTIONS,
  QUESTION_COUNT_OPTIONS,
  SKILL_FOCUS_OPTIONS,
  TOTAL_TIMER_OPTIONS,
} from "@/lib/public/test-config";
import type { SkillFocus, TestDifficulty, TestType, TimerMode } from "@/lib/public/test-types";
import "./test-setup.css";

interface TestSetupCardProps {
  testType: TestType;
  professionSlug: string | null;
  availabilityByDifficulty: Record<string, number>;
}

const TIMER_MODES: { value: TimerMode; label: string }[] = [
  { value: "none", label: "No timer" },
  { value: "total", label: "Whole test" },
  { value: "perQuestion", label: "Per question" },
];
const startResponse = z.object({ token: z.uuid() });
const errorResponse = z.object({ error: z.string(), code: z.string().optional() });
// Put the recommended placement test first, then let learners choose a band.
const difficulties = [...DIFFICULTY_OPTIONS].sort((a, b) => Number(b.value === "mixed") - Number(a.value === "mixed"));

export function TestSetupCard({ testType, professionSlug, availabilityByDifficulty }: TestSetupCardProps) {
  const router = useRouter();
  const id = useId();
  const requestInFlight = useRef(false);
  const [difficulty, setDifficulty] = useState<TestDifficulty>("mixed");
  const [questionCount, setQuestionCount] = useState<number>(DEFAULT_QUESTION_COUNT);
  const [timerMode, setTimerMode] = useState<TimerMode>("total");
  const [totalSeconds, setTotalSeconds] = useState(900);
  const [perQuestionSeconds, setPerQuestionSeconds] = useState(45);
  const [skillFocus, setSkillFocus] = useState<SkillFocus>("all");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const available = availabilityByDifficulty[difficulty] ?? 0;

  // `?level=B1` (from the homepage card) preselects that level's preset, when it has questions.
  useEffect(() => {
    const preset = difficultyForLevel(new URLSearchParams(window.location.search).get("level"));
    if (preset && (availabilityByDifficulty[preset] ?? 0) > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the query string is only readable after mount
      setDifficulty(preset);
    }
  }, [availabilityByDifficulty]);
  const effectiveCount = Math.min(questionCount, available);

  async function handleStart(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (requestInFlight.current || available === 0) return;
    requestInFlight.current = true;
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/test/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          testType, professionSlug, difficulty, questionCount: effectiveCount, timerMode, skillFocus,
          timerSeconds: timerMode === "total" ? totalSeconds : timerMode === "perQuestion" ? perQuestionSeconds : null,
        }),
      });
      const data: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const failure = errorResponse.safeParse(data);
        throw new Error(failure.success ? failure.data.error : "Could not start the test. Please try again.");
      }
      const parsed = startResponse.safeParse(data);
      if (!parsed.success) throw new Error("Could not prepare your session. Please try again.");
      router.push(`/test/session/${parsed.data.token}`);
    } catch (caught) {
      setError(caught instanceof TypeError ? "Check your connection and try again. Your settings are saved here." : caught instanceof Error ? caught.message : "Could not start the test. Please try again.");
      setSubmitting(false);
      requestInFlight.current = false;
    }
  }

  function chip<T extends string | number>(name: string, value: T, selected: T, label: string, onChange: (v: T) => void) {
    return (
      <label key={value} className="test-setup__chip">
        <input className="sr-only" type="radio" name={`${id}-${name}`} value={value} checked={selected === value} onChange={() => onChange(value)} />
        <span>{label}</span>
      </label>
    );
  }

  return (
    <form className="test-setup" onSubmit={handleStart} aria-label="Test settings" aria-busy={submitting}>
      <fieldset disabled={submitting} className="test-setup__fields">
        <legend className="sr-only">Choose your test settings</legend>
        <fieldset className="test-setup__field">
          <legend>Choose your level</legend>
          <div className="test-setup__levels">
            {difficulties.map((option) => (
              <label key={option.value} className="test-setup__level">
                <input className="sr-only" type="radio" name={`${id}-difficulty`} value={option.value} checked={difficulty === option.value}
                  disabled={(availabilityByDifficulty[option.value] ?? 0) === 0} onChange={() => setDifficulty(option.value)} />
                <span className="test-setup__radio" aria-hidden />
                <span><strong>{option.value === "mixed" ? "Find my level" : option.label}</strong><small>{option.description}</small></span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="test-setup__field">
          <legend>Number of questions</legend>
          <div className="test-setup__chips">
            {QUESTION_COUNT_OPTIONS.map((n) => chip("count", n, questionCount, String(n), setQuestionCount))}
          </div>
          {available > 0 && available < questionCount ? <p className="test-setup__hint" role="status">This level has {available} questions. Your test will use all of them.</p> : null}
        </fieldset>
        <details className="test-setup__advanced">
          <summary><SlidersHorizontal size={17} aria-hidden /><span>Timer & skill focus<small>{timerMode === "none" ? "No timer" : timerMode === "total" ? `${totalSeconds / 60} minutes` : `${perQuestionSeconds}s per question`} · {SKILL_FOCUS_OPTIONS.find((o) => o.value === skillFocus)?.label}</small></span><ChevronDown size={17} aria-hidden /></summary>
          <div className="test-setup__advanced-body">
            <fieldset className="test-setup__field">
              <legend>Timer</legend>
              <div className="test-setup__chips">{TIMER_MODES.map((m) => chip("timer", m.value, timerMode, m.label, setTimerMode))}</div>
            </fieldset>
            {timerMode !== "none" ? (
              <fieldset className="test-setup__field">
                <legend>{timerMode === "total" ? "Test duration" : "Time per question"}</legend>
                <div className="test-setup__chips">{(timerMode === "total" ? TOTAL_TIMER_OPTIONS : PER_QUESTION_TIMER_OPTIONS).map((o) => o.seconds !== null ? chip("duration", o.seconds, timerMode === "total" ? totalSeconds : perQuestionSeconds, o.label, timerMode === "total" ? setTotalSeconds : setPerQuestionSeconds) : null)}</div>
              </fieldset>
            ) : null}
            <fieldset className="test-setup__field">
              <legend>Skill focus</legend>
              <div className="test-setup__chips">{SKILL_FOCUS_OPTIONS.map((o) => chip("focus", o.value, skillFocus, o.label, setSkillFocus))}</div>
            </fieldset>
          </div>
        </details>
      </fieldset>
      <div className="test-setup__actions">
        {available === 0 ? <p role="status" className="test-setup__hint">Questions are unavailable right now. Try another level or <button type="button" className="underline underline-offset-2" onClick={() => router.refresh()}>reload the page</button>.</p> : null}
        {error ? <p role="alert" className="test-setup__error">{error}</p> : null}
        <button type="submit" disabled={submitting || available === 0} className="lp-btn lp-btn--primary">
          {submitting ? <><Loader2 size={18} className="animate-spin" aria-hidden /> Preparing your test…</> : <>Start test <ArrowRight size={18} aria-hidden /></>}
        </button>
        <p className="test-setup__hint">{available > 0 ? `${effectiveCount} questions · ${timerMode === "none" ? "Take your time" : timerMode === "total" ? `${totalSeconds / 60}-minute limit` : `${perQuestionSeconds}s per question`} · ` : "Free · "}No account needed</p>
      </div>
    </form>
  );
}
