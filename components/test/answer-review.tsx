"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, X, Minus } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { SKILL_LABEL } from "@/lib/public/test-config";
import type { GradedAnswer, QuestionSnapshot } from "@/lib/public/test-types";

const OPTION_LABELS = ["A", "B", "C", "D"];

interface AnswerReviewProps {
  questions: QuestionSnapshot[];
  answers: GradedAnswer[];
}

export function AnswerReview({ questions, answers }: AnswerReviewProps) {
  const [filter, setFilter] = useState<"all" | "incorrect">("all");

  const answerById = useMemo(
    () => new Map(answers.map((a) => [a.questionId, a])),
    [answers]
  );

  const visible = useMemo(() => {
    if (filter === "all") return questions;
    return questions.filter((q) => !answerById.get(q.id)?.isCorrect);
  }, [filter, questions, answerById]);

  const incorrectCount = questions.filter(
    (q) => !answerById.get(q.id)?.isCorrect
  ).length;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <p className="font-mono-tag text-[10px] uppercase mb-1" style={{ color: t.signal }}>
            Appendix · Answer log
          </p>
          <h2
            className="font-bold"
            style={{
              fontSize: "clamp(1.3rem, 3vw, 1.8rem)",
              color: t.ink,
              fontFamily: "var(--font-unbounded), sans-serif",
            }}
          >
            Review every answer
          </h2>
        </div>
        <div className="flex gap-2">
          {(["all", "incorrect"] as const).map((value) => {
            const active = filter === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className="px-3.5 py-1.5 text-[12px] font-semibold transition-colors"
                style={{
                  background: active ? t.signal : t.paperRaised,
                  color: active ? t.prose : t.ink,
                  border: `1px solid ${active ? t.signal : t.line}`,
                }}
              >
                {value === "all"
                  ? `All (${questions.length})`
                  : `Incorrect (${incorrectCount})`}
              </button>
            );
          })}
        </div>
      </div>

      {visible.length === 0 ? (
        <div
          className="p-8 text-center protocol-sheet"
          style={{ border: `1px dashed ${t.line}` }}
        >
          <p className="text-[14px] font-semibold" style={{ color: t.ink }}>
            Perfect run — nothing to review
          </p>
          <p className="text-[13px] mt-1" style={{ color: t.graphite }}>
            Every answer was correct. Take a harder difficulty next time.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {visible.map((question, i) => {
            const answer = answerById.get(question.id);
            const selected = answer?.selectedOption ?? null;
            const isCorrect = answer?.isCorrect ?? false;
            const options = [
              question.optionA,
              question.optionB,
              question.optionC,
              question.optionD,
            ];

            return (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="p-5 protocol-sheet"
                style={{
                  border: `1px solid ${isCorrect ? t.line : `${t.signal}66`}`,
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <StatusBadge isCorrect={isCorrect} skipped={selected == null} />
                  <span className="font-mono-tag text-[10px] uppercase" style={{ color: t.graphite }}>
                    {question.cefrLevel} · {SKILL_LABEL[question.skillTag]}
                  </span>
                </div>

                <p className="text-[15px] font-semibold mb-4" style={{ color: t.ink }}>
                  {question.questionText}
                </p>

                <div className="flex flex-col gap-2 mb-4">
                  {options.map((option, index) => {
                    const isAnswerKey = index === question.correctOption;
                    const isChosen = index === selected;
                    const wrongChoice = isChosen && !isAnswerKey;

                    const borderColor = isAnswerKey
                      ? t.moss
                      : wrongChoice
                        ? t.signal
                        : t.line;
                    const bg = isAnswerKey
                      ? `${t.moss}18`
                      : wrongChoice
                        ? `${t.signal}15`
                        : t.paper;

                    return (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-2.5"
                        style={{ background: bg, border: `1px solid ${borderColor}` }}
                      >
                        <span
                          className="font-mono-tag text-[11px] font-semibold w-5 shrink-0"
                          style={{ color: t.graphite }}
                        >
                          {OPTION_LABELS[index]}
                        </span>
                        <span className="text-[13px] flex-1" style={{ color: t.ink }}>
                          {option}
                        </span>
                        {isAnswerKey ? (
                          <span
                            className="font-mono-tag text-[9px] uppercase px-1.5 py-0.5"
                            style={{ color: t.moss, border: `1px solid ${t.moss}66` }}
                          >
                            Correct
                          </span>
                        ) : null}
                        {wrongChoice ? (
                          <span
                            className="font-mono-tag text-[9px] uppercase px-1.5 py-0.5"
                            style={{ color: t.signal, border: `1px solid ${t.signal}66` }}
                          >
                            Yours
                          </span>
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                {question.explanation ? (
                  <div
                    className="p-3 text-[13px] leading-relaxed"
                    style={{
                      background: t.paperRaised,
                      color: t.graphite,
                      borderLeft: `2px solid ${t.cobalt}`,
                    }}
                  >
                    {question.explanation}
                  </div>
                ) : null}
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function StatusBadge({
  isCorrect,
  skipped,
}: {
  isCorrect: boolean;
  skipped: boolean;
}) {
  if (skipped) {
    return (
      <span
        className="flex h-6 w-6 items-center justify-center"
        style={{ background: t.graphite }}
      >
        <Minus size={13} style={{ color: t.prose }} />
      </span>
    );
  }
  return (
    <span
      className="flex h-6 w-6 items-center justify-center"
      style={{ background: isCorrect ? t.moss : t.signal }}
    >
      {isCorrect ? (
        <Check size={13} style={{ color: t.prose }} />
      ) : (
        <X size={13} style={{ color: t.prose }} />
      )}
    </span>
  );
}
