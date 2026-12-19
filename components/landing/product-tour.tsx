"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Link from "next/link";
import { Check, ChevronDown, Clock3, Sparkles } from "lucide-react";
import { CEFR_SCALE } from "@/lib/design/tokens";
import type { CefrLevel } from "@/lib/admin/types";
import { HOW_STEPS, RESULT_FEATURES, SAMPLE_SKILLS } from "./constants";

const weakest = Math.min(...SAMPLE_SKILLS.map((s) => s.score));

export interface TourProfession {
  slug: string;
  en: string;
  de: string;
}

/** The real start of a profession test: pick a trade and a level, then open that test with the level preselected. */
function SetupScreen({ professions }: { professions: TourProfession[] }) {
  const id = useId();
  const [slug, setSlug] = useState(() => (professions.find((p) => p.slug === "nurse") ?? professions[0])?.slug ?? "");
  const [level, setLevel] = useState<CefrLevel>("B1");
  const current = professions.find((p) => p.slug === slug);
  const href = current ? `/test/${current.slug}?level=${level}` : "/test";

  return (
    <div className="lp-app lp-screen">
      <div className="lp-screen__bar">
        <span className="lp-h3">Profession test</span>
        <span className="lp-tag">Free</span>
      </div>
      <div className="lp-field">
        <label htmlFor={`${id}-profession`} className="lp-field__label">Profession</label>
        <div className="lp-select lp-select--live">
          <span>
            {current ? current.en : "Choose a profession"}{" "}
            {current ? <span className="lp-small" lang="de">{current.de}</span> : null}
          </span>
          <ChevronDown size={18} aria-hidden />
          <select id={`${id}-profession`} value={slug} onChange={(e) => setSlug(e.target.value)}>
            {professions.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.en} ({p.de})
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="lp-field">
        <span id={`${id}-level`} className="lp-field__label">Your level</span>
        <div className="lp-levels" role="group" aria-labelledby={`${id}-level`}>
          {CEFR_SCALE.map((lvl) => (
            <button
              key={lvl}
              type="button"
              className="lp-level"
              data-on={lvl === level}
              aria-pressed={lvl === level}
              onClick={() => setLevel(lvl)}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>
      <div className="lp-actions">
        <Link href={href} className="lp-btn lp-btn--primary">Start the test</Link>
      </div>
    </div>
  );
}

function QuestionScreen() {
  return (
    <div className="lp-app lp-screen">
      <div className="lp-screen__bar">
        <span className="lp-small lp-num">Question 7 of 25</span>
        <span className="lp-timer lp-num"><Clock3 size={16} aria-hidden /> 03:12</span>
      </div>
      <div className="lp-progress" aria-hidden="true">
        <div className="lp-progress__bar" style={{ "--lp-p": 7 / 25 } as CSSProperties} />
      </div>
      <p className="lp-trial__prompt" lang="de">Der Patient klagt über starke Schmerzen. Was fragen Sie zuerst?</p>
      <ul className="lp-options">
        {["Seit wann haben Sie die Schmerzen?", "Wie heißen Sie mit Nachnamen?", "Möchten Sie etwas trinken?"].map((o, i) => (
          <li key={o}>
            <span className="lp-option" data-state={i === 0 ? "correct" : "idle"} lang="de">
              <span className="lp-kbd" aria-hidden="true">{i + 1}</span>
              <span className="lp-option__text">{o}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ResultScreen() {
  return (
    <div className="lp-app lp-screen">
      <div className="lp-screen__bar">
        <span className="lp-small">Sample result, nurse test</span>
        <span className="lp-tag lp-num">Score 76%</span>
      </div>
      <div className="lp-result-top">
        <span className="lp-grade">B2</span>
        <div>
          <p className="lp-h3">Upper-intermediate</p>
          <p className="lp-small">Weighted across 25 questions</p>
        </div>
      </div>
      <ul className="lp-meters">
        {SAMPLE_SKILLS.map((s) => (
          <li key={s.label} className={s.score === weakest ? "lp-meter--weak" : undefined}>
            <div className="lp-meter__row"><span>{s.label}</span><span className="lp-num">{s.score}%</span></div>
            <div className="lp-progress"><div className="lp-progress__bar" style={{ "--lp-p": s.score / 100 } as CSSProperties} /></div>
          </li>
        ))}
      </ul>
      <div className="lp-insight">
        <Sparkles size={16} aria-hidden />
        <p>
          Your medical vocabulary is strong, but separable verbs trip you up in patient instructions: “Bitte nehmen Sie die
          Tablette <strong lang="de">ein</strong>”. Drill this pattern for two weeks and you will clear B2.
        </p>
      </div>
      <ul className="lp-checks">
        {RESULT_FEATURES.map((f) => (
          <li key={f}><Check size={15} strokeWidth={2.5} aria-hidden />{f}</li>
        ))}
      </ul>
    </div>
  );
}

/** Three steps as tabs; each panel is the real screen, built small. Arrow keys move between steps. */
export function ProductTour({ professions }: { professions: TourProfession[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = HOW_STEPS.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };


  return (
    <div className="lp-tour">
      <div className="lp-steps" role="tablist" aria-label="How it works" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {HOW_STEPS.map((s, i) => (
          <button
            key={s.step}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tour-tab-${i}`}
            aria-selected={i === active}
            aria-controls="tour-panel"
            tabIndex={i === active ? 0 : -1}
            className="lp-step"
            onClick={() => setActive(i)}
          >
            <span className="lp-step__num" aria-hidden="true">{i + 1}</span>
            <span className="lp-step__title">{s.title}</span>
            <span className="lp-step__body">{s.body}</span>
          </button>
        ))}
      </div>
      <div className="lp-stage">
        <div key={active} role="tabpanel" id="tour-panel" aria-labelledby={`tour-tab-${active}`} tabIndex={0}>
          {active === 0 ? <SetupScreen professions={professions} /> : active === 1 ? <QuestionScreen /> : <ResultScreen />}
        </div>
      </div>
    </div>
  );
}
