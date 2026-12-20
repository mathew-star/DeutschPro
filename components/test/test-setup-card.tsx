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
import { useSiteLang } from "@/lib/public/site-lang";
import { testText, type TestKey } from "@/lib/public/test-text";

interface TestSetupCardProps {
  testType: TestType;
  professionSlug: string | null;
  availabilityByDifficulty: Record<string, number>;
}

const TIMER_MODES: { value: TimerMode; label: TestKey }[] = [
  { value: "none", label: "timer.none" },
  { value: "total", label: "timer.total" },
  { value: "perQuestion", label: "timer.perQuestion" },
];
const startResponse = z.object({ token: z.uuid() });
const errorResponse = z.object({ error: z.string(), code: z.string().optional() });
// Put the recommended placement test first, then let learners choose a band.
const difficulties = [...DIFFICULTY_OPTIONS].sort((a, b) => Number(b.value === "mixed") - Number(a.value === "mixed"));

export function TestSetupCard({ testType, professionSlug, availabilityByDifficulty }: TestSetupCardProps) {
  const router = useRouter();
  const id = useId();
  const lang = useSiteLang();
  const tx = (key: TestKey, vars?: Record<string, string | number>) => testText(key, lang, vars);
  const textLang = lang === "en" ? undefined : lang;
  const durationLabel = (seconds: number) =>
    seconds >= 60 ? tx("card.minutes", { n: seconds / 60 }) : tx("card.seconds", { n: seconds });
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
        throw new Error(failure.success ? failure.data.error : tx("card.errStart"));
      }
      const parsed = startResponse.safeParse(data);
      if (!parsed.success) throw new Error(tx("card.errPrepare"));
      router.push(`/test/session/${parsed.data.token}`);
    } catch (caught) {
      setError(caught instanceof TypeError ? tx("card.errNetwork") : caught instanceof Error ? caught.message : tx("card.errStart"));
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
    <form className="test-setup" onSubmit={handleStart} aria-label={tx("card.settings")} aria-busy={submitting} lang={textLang}>
      <fieldset disabled={submitting} className="test-setup__fields">
        <legend className="sr-only">{tx("card.settings")}</legend>
        <fieldset className="test-setup__field">
          <legend>{tx("card.chooseLevel")}</legend>
          <div className="test-setup__levels">
            {difficulties.map((option) => (
              <label key={option.value} className="test-setup__level">
                <input className="sr-only" type="radio" name={`${id}-difficulty`} value={option.value} checked={difficulty === option.value}
                  disabled={(availabilityByDifficulty[option.value] ?? 0) === 0} onChange={() => setDifficulty(option.value)} />
                <span className="test-setup__radio" aria-hidden />
                <span><strong>{option.value === "mixed" ? tx("card.findLevel") : tx(`diff.${option.value}`)}</strong><small>{tx(`diff.${option.value}.desc`)}</small></span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="test-setup__field">
          <legend>{tx("card.count")}</legend>
          <div className="test-setup__chips">
            {QUESTION_COUNT_OPTIONS.map((n) => chip("count", n, questionCount, String(n), setQuestionCount))}
          </div>
          {available > 0 && available < questionCount ? <p className="test-setup__hint" role="status">{tx("card.fewer", { n: available })}</p> : null}
        </fieldset>
        <details className="test-setup__advanced">
          <summary><SlidersHorizontal size={17} aria-hidden /><span>{tx("card.advanced")}<small>{timerMode === "none" ? tx("timer.none") : timerMode === "total" ? tx("card.minutes", { n: totalSeconds / 60 }) : tx("card.perQ", { n: perQuestionSeconds })} · {tx(`skill.${skillFocus}`)}</small></span><ChevronDown size={17} aria-hidden /></summary>
          <div className="test-setup__advanced-body">
            <fieldset className="test-setup__field">
              <legend>{tx("card.timer")}</legend>
              <div className="test-setup__chips">{TIMER_MODES.map((m) => chip("timer", m.value, timerMode, tx(m.label), setTimerMode))}</div>
            </fieldset>
            {timerMode !== "none" ? (
              <fieldset className="test-setup__field">
                <legend>{timerMode === "total" ? tx("card.duration") : tx("card.perQuestionTime")}</legend>
                <div className="test-setup__chips">{(timerMode === "total" ? TOTAL_TIMER_OPTIONS : PER_QUESTION_TIMER_OPTIONS).map((o) => o.seconds !== null ? chip("duration", o.seconds, timerMode === "total" ? totalSeconds : perQuestionSeconds, durationLabel(o.seconds), timerMode === "total" ? setTotalSeconds : setPerQuestionSeconds) : null)}</div>
              </fieldset>
            ) : null}
            <fieldset className="test-setup__field">
              <legend>{tx("card.focus")}</legend>
              <div className="test-setup__chips">{SKILL_FOCUS_OPTIONS.map((o) => chip("focus", o.value, skillFocus, tx(`skill.${o.value}`), setSkillFocus))}</div>
            </fieldset>
          </div>
        </details>
      </fieldset>
      <div className="test-setup__actions">
        {available === 0 ? <p role="status" className="test-setup__hint">{tx("card.unavailable")}<button type="button" className="underline underline-offset-2" onClick={() => router.refresh()}>{tx("card.reload")}</button>.</p> : null}
        {error ? <p role="alert" className="test-setup__error">{error}</p> : null}
        <button type="submit" disabled={submitting || available === 0} className="lp-btn lp-btn--primary">
          {submitting ? <><Loader2 size={18} className="animate-spin" aria-hidden /> {tx("card.preparing")}</> : <>{tx("card.start")} <ArrowRight size={18} aria-hidden /></>}
        </button>
        <p className="test-setup__hint">{available > 0 ? `${tx("card.questions", { n: effectiveCount })} · ${timerMode === "none" ? tx("card.takeTime") : timerMode === "total" ? tx("card.limit", { n: totalSeconds / 60 }) : tx("card.perQ", { n: perQuestionSeconds })} · ` : `${tx("card.free")} · `}{tx("card.noAccount")}</p>
      </div>
    </form>
  );
}
