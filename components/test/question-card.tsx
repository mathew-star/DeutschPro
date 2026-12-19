"use client";

import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { useSiteLang } from "@/lib/public/site-lang";
import { testText, type TestKey } from "@/lib/public/test-text";
import type { SanitizedQuestion } from "@/lib/public/test-types";

const OPTION_LABELS = ["A", "B", "C", "D"];

interface QuestionCardProps {
  question: SanitizedQuestion;
  selected: number | null;
  onSelect: (option: number) => void;
  /** Tapping the chosen answer again clears it. */
  onClear?: () => void;
  index: number;
  total: number;
}

export function QuestionCard({
  question,
  selected,
  onSelect,
  onClear,
  index,
  total,
}: QuestionCardProps) {
  const lang = useSiteLang();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [question.id]);
  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2">
          <span
            className="font-mono-tag text-[10px] uppercase px-2 py-0.5"
          style={{ color: t.signalOnInk, border: `1px solid ${t.signalOnInk}55` }}
          >
            {question.cefrLevel}
          </span>
          <span className="font-mono-tag text-[10px] uppercase" style={{ color: t.fog }}>
            {testText(`skill.${question.skillTag}` as TestKey, lang)}
          </span>
        </div>
        <span className="font-mono-tag text-[10px]" style={{ color: t.fog }}>
          Q{String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
        </span>
      </div>

      <h2
        id={`question-${question.id}`}
        ref={heading}
        tabIndex={-1}
        className="font-semibold mb-7 leading-snug outline-none"
        style={{
          fontSize: "clamp(1.15rem, 2.6vw, 1.65rem)",
          color: t.prose,
          fontFamily: "var(--font-onest), sans-serif",
          letterSpacing: "-0.01em",
        }}
      >
        {question.questionText}
      </h2>

      {/* Radio semantics so assistive tech announces which answer is selected. */}
      <div
        role="radiogroup"
        aria-labelledby={`question-${question.id}`}
        className="flex flex-col gap-2.5"
      >
        {question.options.map((option, optionIndex) => {
          const active = selected === optionIndex;
          return (
            <motion.button
              key={optionIndex}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active || selected === null && optionIndex === 0 ? 0 : -1}
              onKeyDown={(event) => {
                const delta = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
                if (!delta && event.key !== "Home" && event.key !== "End") return;
                event.preventDefault();
                event.stopPropagation();
                const next = event.key === "Home" ? 0 : event.key === "End" ? question.options.length - 1 : (optionIndex + delta + question.options.length) % question.options.length;
                onSelect(next);
                event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role='radio']")[next]?.focus();
              }}
              aria-label={`${OPTION_LABELS[optionIndex]}: ${option}`}
              onClick={() => (active && onClear ? onClear() : onSelect(optionIndex))}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.985 }}
              className="group flex w-full items-center gap-3 rounded-xl p-3.5 text-left"
              style={{
                background: active ? t.signal : t.ink,
                border: `1px solid ${active ? t.signal : t.lineOnInk}`,
              }}
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center font-mono-tag text-[12px] font-semibold transition-colors"
                style={{
                  background: active ? t.prose : "transparent",
                  color: active ? t.signal : t.fog,
                  border: `1px solid ${active ? t.prose : t.lineOnInk}`,
                }}
              >
                {active ? <Check size={14} /> : OPTION_LABELS[optionIndex]}
              </span>
              <span className="text-[16px] flex-1" style={{ color: t.prose }}>
                {option}
              </span>
              <span
                className="hidden sm:inline font-mono-tag text-[9px] uppercase opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: t.fog }}
              >
                {testText("q.key", lang, { n: optionIndex + 1 })}
              </span>
            </motion.button>
          );
        })}
      </div>
      {onClear && selected !== null ? (
        <p className="mt-3 text-[12.5px]" style={{ color: t.fog }}>
          {testText("q.clear", lang)}
        </p>
      ) : null}
    </div>
  );
}
