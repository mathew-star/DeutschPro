"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { t } from "@/lib/design/tokens";
import { useSiteLang } from "@/lib/public/site-lang";
import { testText } from "@/lib/public/test-text";

const TICK_COUNT = 24;

// Countdowns round up so the display starts at the full time and reads 0:00
// exactly when time runs out (matching the per-question ring).
export function formatTimer(seconds: number): string {
  const safe = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatTimerVerbose(seconds: number): string {
  const safe = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  if (m === 0) return `${s}s`;
  if (s === 0) return `${m}m`;
  return `${m}m ${s}s`;
}

type TimerPhase = "comfortable" | "warning" | "critical" | "expired";

function getPhase(remaining: number, total: number): TimerPhase {
  if (remaining <= 0) return "expired";
  const pct = total > 0 ? remaining / total : 0;
  if (remaining <= 10 || pct <= 0.12) return "critical";
  if (pct <= 0.3) return "warning";
  return "comfortable";
}

const PHASE_COLOR: Record<TimerPhase, string> = {
  comfortable: t.moss,
  warning: t.ochre,
  critical: t.error,
  expired: t.error,
};

interface TimerBarProps {
  remaining: number;
  total: number;
  label: string;
  /** Whole-test countdown vs per-question stopwatch */
  variant?: "total" | "perQuestion";
}

export function TimerBar({
  remaining,
  total,
  label,
  variant = "total",
}: TimerBarProps) {
  const reducedMotion = useReducedMotion();
  const lang = useSiteLang();
  const phase = getPhase(remaining, total);
  const color = PHASE_COLOR[phase];
  const pct = total > 0 ? Math.max(0, Math.min(100, (remaining / total) * 100)) : 0;
  const filledTicks = Math.round((pct / 100) * TICK_COUNT);
  const isCritical = phase === "critical" || phase === "expired";

  if (variant === "perQuestion") {
    return (
      <PerQuestionTimer
        remaining={remaining}
        total={total}
        label={label}
        color={color}
        pct={pct}
        phase={phase}
        isCritical={isCritical}
        reducedMotion={reducedMotion}
      />
    );
  }

  return (
    <motion.div
      className="relative overflow-hidden px-4 py-3"
      style={{
        background: t.ink,
        border: `1px solid ${isCritical ? color : t.lineOnInk}`,
      }}
      animate={
        isCritical && !reducedMotion
          ? { boxShadow: [`0 0 0 0 ${color}00`, `0 0 0 1px ${color}55`, `0 0 0 0 ${color}00`] }
          : undefined
      }
      transition={isCritical ? { duration: 1.2, repeat: Infinity } : undefined}
    >
      {/* Subtle scan line on critical */}
      {isCritical && !reducedMotion ? (
        <motion.span
          className="absolute inset-x-0 top-0 h-[1px] pointer-events-none"
          style={{ background: color, opacity: 0.6 }}
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
        />
      ) : null}

      <div className="flex items-center justify-between gap-4 mb-3">
        <div>
          <p className="font-mono-tag text-[9px] uppercase" style={{ color: t.fog }}>
            {label}
          </p>
          <p className="font-mono-tag text-[10px] mt-0.5" style={{ color: t.graphite }}>
            {testText("timer.allocated", lang, { n: formatTimerVerbose(total) })}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ArcRing pct={pct} color={color} size={44} stroke={3} />
          <div className="text-right">
            <motion.span
              key={Math.floor(remaining)}
              initial={reducedMotion ? false : { opacity: 0.6, y: -2 }}
              animate={{ opacity: 1, y: 0 }}
              className="block font-bold tabular-nums leading-none"
              style={{
                fontSize: "1.65rem",
                color,
                fontFamily: "var(--font-unbounded), sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              {formatTimer(remaining)}
            </motion.span>
            <span className="font-mono-tag text-[9px] uppercase" style={{ color: t.fog }}>
              {testText("timer.left", lang, { n: Math.round(pct) })}
            </span>
          </div>
        </div>
      </div>

      <TickGaugeRow filled={filledTicks} color={color} phase={phase} reducedMotion={reducedMotion} />
    </motion.div>
  );
}

function PerQuestionTimer({
  remaining,
  total,
  label,
  color,
  pct,
  phase,
  isCritical,
  reducedMotion,
}: {
  remaining: number;
  total: number;
  label: string;
  color: string;
  pct: number;
  phase: TimerPhase;
  isCritical: boolean;
  reducedMotion: boolean | null;
}) {
  const filledTicks = Math.round((pct / 100) * TICK_COUNT);

  return (
    <motion.div
      className="flex items-center gap-4 px-4 py-3"
      style={{
        background: t.ink,
        border: `1px solid ${isCritical ? color : t.lineOnInk}`,
      }}
      animate={
        isCritical && !reducedMotion ? { scale: [1, 1.008, 1] } : undefined
      }
      transition={{ duration: 0.8, repeat: Infinity }}
    >
      <div className="relative shrink-0">
        <ArcRing pct={pct} color={color} size={56} stroke={4} />
        <span
          className="absolute inset-0 flex items-center justify-center font-bold tabular-nums"
          style={{
            fontSize: "1.1rem",
            color,
            fontFamily: "var(--font-unbounded), sans-serif",
          }}
        >
          {remaining <= 0 ? "0" : Math.ceil(remaining)}
        </span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-2 mb-2">
          <p className="font-mono-tag text-[9px] uppercase truncate" style={{ color: t.fog }}>
            {label}
          </p>
          <span
            className="font-mono-tag text-[11px] font-semibold tabular-nums shrink-0"
            style={{ color }}
          >
            {formatTimer(remaining)}
          </span>
        </div>
        <TickGaugeRow
          filled={filledTicks}
          color={color}
          phase={phase}
          reducedMotion={reducedMotion}
          compact
        />
      </div>
    </motion.div>
  );
}

function ArcRing({
  pct,
  color,
  size,
  stroke,
}: {
  pct: number;
  color: string;
  size: number;
  stroke: number;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <svg width={size} height={size} className="shrink-0 -rotate-90" aria-hidden>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={t.lineOnInk}
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="butt"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 0.35s linear, stroke 0.3s ease" }}
      />
    </svg>
  );
}

function TickGaugeRow({
  filled,
  color,
  phase,
  reducedMotion,
  compact = false,
}: {
  filled: number;
  color: string;
  phase: TimerPhase;
  reducedMotion: boolean | null;
  compact?: boolean;
}) {
  const ticks = useMemo(() => Array.from({ length: TICK_COUNT }), []);

  return (
    <div className={`flex gap-[2px] ${compact ? "" : "mt-0.5"}`}>
      {ticks.map((_, i) => {
        const active = i < filled;
        const isEdge = i === filled - 1 && phase !== "comfortable";
        return (
          <motion.span
            key={i}
            className={compact ? "h-[6px] flex-1" : "h-[8px] flex-1"}
            animate={{
              background: active ? color : t.lineOnInk,
              opacity: active ? 1 : 0.45,
              scaleY: isEdge && !reducedMotion ? [1, 1.35, 1] : 1,
            }}
            transition={{
              background: { duration: 0.2 },
              scaleY: isEdge ? { duration: 0.6, repeat: Infinity } : { duration: 0.2 },
            }}
          />
        );
      })}
    </div>
  );
}
