"use client";

import { motion } from "framer-motion";
import { t } from "@/lib/design/tokens";
import { useSiteLang } from "@/lib/public/site-lang";
import { levelBoundText, testText, type TestKey } from "@/lib/public/test-text";
import type { TestResult } from "@/lib/public/test-types";
import { StampSeal, TickGauge } from "@/components/test/protocol-visuals";

interface ResultSummaryProps {
  result: TestResult;
  protocolNo?: string;
  subtitle?: React.ReactNode;
}

export function ResultSummary({
  result,
  protocolNo,
  subtitle,
}: ResultSummaryProps) {
  const ref = protocolNo ?? result.totalCount.toString().padStart(5, "0");
  const lang = useSiteLang();
  const bound = levelBoundText(result.cefrEstimate, result.levelBound, lang);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
      lang={lang === "en" ? undefined : lang}
    >
      <div className="protocol-sheet relative">
        <div
          className="px-6 sm:px-7 py-4 flex items-center justify-between"
          style={{ borderBottom: `1px solid ${t.line}` }}
        >
          <span className="font-mono-tag text-[10.5px] uppercase" style={{ color: t.graphite }}>
            {testText("res.protocol", lang)}
          </span>
          <span className="font-mono-tag text-[10.5px]" style={{ color: t.graphite }}>
            {testText("res.no", lang, { n: ref })}
          </span>
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4 mb-8">
            <div>
              <p className="font-mono-tag text-[10.5px] uppercase mb-2" style={{ color: t.graphite }}>
                {testText("res.estimated", lang)}
              </p>
              <div className="flex items-baseline gap-3 flex-wrap">
                <span
                  className="font-bold"
                  style={{
                    fontSize: "clamp(2.4rem, 6vw, 3rem)",
                    color: t.ink,
                    fontFamily: "var(--font-unbounded), sans-serif",
                    lineHeight: 1,
                  }}
                >
                  {result.cefrEstimate}
                </span>
                {bound ? (
                  <span className="text-[15px] font-semibold" style={{ color: t.ink }}>
                    {bound.suffix}
                  </span>
                ) : null}
                <span className="text-[13px] font-medium" style={{ color: t.graphite }}>
                  {testText(`cefr.${result.cefrEstimate}` as TestKey, lang)}
                </span>
              </div>
              {bound ? (
                <p className="mt-2 max-w-sm text-[12.5px] leading-snug" style={{ color: t.signalDark }}>
                  {bound.hint}
                </p>
              ) : null}
              {subtitle ? (
                <p className="font-mono-tag text-[10.5px] mt-2" style={{ color: t.graphite }}>
                  {subtitle}
                </p>
              ) : null}
              <p className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span
                  className="font-bold"
                  style={{
                    fontSize: "clamp(1.6rem, 4.5vw, 2.1rem)",
                    color: t.signal,
                    fontFamily: "var(--font-unbounded), sans-serif",
                    lineHeight: 1,
                  }}
                >
                  {result.scorePercent}%
                </span>
                <span className="text-[15px] font-semibold" style={{ color: t.ink }}>
                  {testText("res.correct", lang, { n: result.correctCount, total: result.totalCount })}
                </span>
              </p>
            </div>
            <StampSeal level={result.cefrEstimate} />
          </div>

          {result.skillBreakdown.length > 0 ? (
            <div className="flex flex-col gap-5 mb-7">
              {result.skillBreakdown.map((skill, i) => (
                <TickGauge
                  key={skill.skill}
                  label={testText(`skill.${skill.skill}` as TestKey, lang)}
                  score={skill.percent}
                  index={i}
                />
              ))}
            </div>
          ) : null}

          <div className="tear-edge" />
        </div>
      </div>
      <div className="protocol-sheet-offset" aria-hidden />
    </motion.div>
  );
}
