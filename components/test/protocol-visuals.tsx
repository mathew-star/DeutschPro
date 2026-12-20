"use client";

import { motion } from "framer-motion";
import { t } from "@/lib/design/tokens";
import { useSiteLang } from "@/lib/public/site-lang";
import { testText } from "@/lib/public/test-text";

interface StampSealProps {
  level: string;
  animate?: boolean;
}

/** Rubber-stamp CEFR seal — the signature mark on every result protocol. */
export function StampSeal({ level, animate = true }: StampSealProps) {
  const content = (
    <>
      <svg viewBox="0 0 104 104" className="absolute inset-0" aria-hidden>
        <circle cx="52" cy="52" r="48" fill="none" stroke={t.signal} strokeWidth="2" />
        <circle
          cx="52"
          cy="52"
          r="40"
          fill="none"
          stroke={t.signal}
          strokeWidth="1"
          strokeDasharray="3 4"
        />
      </svg>
      <div className="flex flex-col items-center text-center">
        <span
          className="font-mono-tag font-bold text-[12px] leading-none"
          style={{ color: t.signal }}
        >
          GEPRÜFT
        </span>
        <span
          className="font-bold leading-none mt-1"
          style={{
            fontSize: "1.55rem",
            color: t.signal,
            fontFamily: "var(--font-unbounded), sans-serif",
          }}
        >
          {level}
        </span>
        <span className="font-mono-tag text-[7.5px] mt-1" style={{ color: t.signal }}>
          WORTSCHICHT
        </span>
      </div>
    </>
  );

  if (!animate) {
    return (
      <div
        className="relative w-[104px] h-[104px] shrink-0 flex items-center justify-center"
        style={{ transform: "rotate(-9deg)" }}
      >
        {content}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ scale: 2.2, rotate: -16, opacity: 0 }}
      animate={{ scale: 1, rotate: -9, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1.2, 0.4, 1] }}
      className="relative w-[104px] h-[104px] shrink-0 flex items-center justify-center"
      style={{ transform: "rotate(-9deg)" }}
    >
      {content}
    </motion.div>
  );
}

interface TickGaugeProps {
  label: string;
  score: number;
  index?: number;
  dark?: boolean;
}

/** Calibrated tick meter — reads like an inspection gauge, not a generic bar. */
export function TickGauge({ label, score, index = 0, dark = false }: TickGaugeProps) {
  const lang = useSiteLang();
  const total = 20;
  const filled = Math.round((score / 100) * total);
  const ink = dark ? t.prose : t.ink;
  const muted = dark ? t.fog : t.graphite;
  const line = dark ? t.lineOnInk : t.line;

  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-[12.5px] font-semibold" style={{ color: ink }}>
          {label}
        </span>
        <span className="font-mono-tag text-[12px] font-semibold" style={{ color: t.signal }}>
          {score}%
        </span>
      </div>
      <div className="flex gap-[3px]">
        {Array.from({ length: total }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0.2 }}
            animate={{ opacity: i < filled ? 1 : 0.22 }}
            transition={{ duration: 0.25, delay: 0.15 + index * 0.06 + i * 0.012 }}
            className="h-[10px] flex-1"
            style={{ background: i < filled ? t.signal : line }}
          />
        ))}
      </div>
      <span className="font-mono-tag text-[9px] mt-1 block" style={{ color: muted }}>
        {testText("res.ticks", lang, { n: filled, total })}
      </span>
    </div>
  );
}

/** Full-screen overlay while grading + Groq insight runs server-side. */
export function AnalysingOverlay() {
  const lang = useSiteLang();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      lang={lang === "en" ? undefined : lang}
      className="fixed inset-0 z-[100] flex items-center justify-center px-6"
      style={{ background: "rgba(21,23,27,0.94)", backdropFilter: "blur(8px)" }}
    >
      <div className="max-w-md w-full text-center">
        <div className="relative mx-auto mb-8 h-16 w-16">
          <motion.span
            className="absolute inset-0 border-2"
            style={{ borderColor: t.signal }}
            animate={{ rotate: 360 }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
          />
          <span
            className="absolute inset-2 flex items-center justify-center font-mono-tag text-[11px] font-bold"
            style={{ color: t.signal }}
          >
            AI
          </span>
        </div>
        <p
          className="font-mono-tag text-[11px] uppercase mb-3 protocol-scan-line"
          style={{ color: t.signal }}
        >
          {testText("overlay.form", lang)}
        </p>
        <h2
          className="font-bold mb-3"
          style={{
            fontSize: "clamp(1.4rem, 4vw, 1.9rem)",
            color: t.prose,
            fontFamily: "var(--font-unbounded), sans-serif",
          }}
        >
          {testText("overlay.title", lang)}
        </h2>
        <p className="text-[14px] leading-relaxed" style={{ color: t.fog }}>
          {testText("overlay.text", lang)}
        </p>
      </div>
    </motion.div>
  );
}
