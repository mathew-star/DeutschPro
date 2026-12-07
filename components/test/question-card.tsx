"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { SKILL_LABEL } from "@/lib/public/test-config";
import type { SanitizedQuestion } from "@/lib/public/test-types";

const OPTION_LABELS = ["A", "B", "C", "D"];

interface QuestionCardProps {
  question: SanitizedQuestion;
  selected: number | null;
  onSelect: (option: number) => void;
  index: number;
  total: number;
}

export function QuestionCard({
  question,
  selected,
  onSelect,
  index,
  total,
}: QuestionCardProps) {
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
            {SKILL_LABEL[question.skillTag]}
          </span>
        </div>
        <span className="font-mono-tag text-[10px]" style={{ color: t.fog }}>
          Q{String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
        </span>
      </div>

      <h2
        id={`question-${question.id}`}
        className="font-semibold mb-7 leading-snug"
        style={{
          fontSize: "clamp(1.15rem, 2.6vw, 1.65rem)",
          color: t.prose,
          fontFamily: "var(--font-unbounded), sans-serif",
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
              aria-label={`${OPTION_LABELS[optionIndex]}: ${option}`}
              onClick={() => onSelect(optionIndex)}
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
              <span className="text-[14px] flex-1" style={{ color: t.prose }}>
                {option}
              </span>
              <span
                className="hidden sm:inline font-mono-tag text-[9px] uppercase opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: t.fog }}
              >
                key {optionIndex + 1}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
