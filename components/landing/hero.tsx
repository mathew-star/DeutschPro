"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import Ticker from "./ticker";
import { CEFR_SCALE, STATS, t } from "./constants";

// ─── CEFR level ladder — the hero's signature diagram ─────────────────────
// A technical-drawing style instrument: six rungs, a connecting baseline that
// draws itself in, and a marker that drops onto the target rung. Built with
// GSAP because this is a structural, scroll-independent sequence — exactly
// the kind of orchestrated, one-time moment the brief calls for instead of
// scattered ambient effects.
function LevelLadder() {
  const svgRef = useRef<SVGSVGElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const markerRef = useRef<SVGGElement>(null);
  const target = "B2";
  const targetIndex = CEFR_SCALE.indexOf(target as (typeof CEFR_SCALE)[number]);
  const slotWidth = 92;

  useEffect(() => {
    let ctx: any;
    (async () => {
      const gsap = (await import("gsap")).default;
      if (!lineRef.current || !markerRef.current) return;
      ctx = gsap.context(() => {
        gsap.set(markerRef.current, { y: -22, opacity: 0 });
        const tl = gsap.timeline({ delay: 0.5 });
        tl.fromTo(
          lineRef.current,
          { strokeDashoffset: 560 },
          { strokeDashoffset: 0, duration: 1.1, ease: "power2.out" }
        ).to(markerRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(2.4)",
        });
      }, svgRef.current ?? undefined);
    })();
    return () => ctx?.revert?.();
  }, []);

  return (
    <svg ref={svgRef} viewBox={`0 0 ${slotWidth * 6 + 20} 92`} className="w-full max-w-[560px] h-auto overflow-visible" aria-hidden="true">
      <line
        ref={lineRef}
        x1={20}
        y1={50}
        x2={slotWidth * 6 + 0}
        y2={50}
        stroke={t.fog}
        strokeOpacity={0.4}
        strokeWidth={1.5}
        strokeDasharray="560"
      />
      {CEFR_SCALE.map((lvl, i) => {
        const x = 20 + i * slotWidth + slotWidth / 2;
        const isTarget = i === targetIndex;
        return (
          <g key={lvl}>
            <line x1={x} y1={44} x2={x} y2={56} stroke={t.fog} strokeOpacity={0.5} strokeWidth={1.5} />
            <text x={x} y={76} textAnchor="middle" fontFamily="var(--font-plex-mono), monospace" fontSize={12} fill={isTarget ? t.signal : t.fog} fontWeight={isTarget ? 700 : 500}>
              {lvl}
            </text>
            {isTarget && (
              <g ref={markerRef}>
                <path d={`M ${x} 32 L ${x - 7} 18 L ${x + 7} 18 Z`} fill={t.signal} />
                <rect x={x - 26} y={-6} width={52} height={18} fill={t.signal} />
                <text x={x} y={6.5} textAnchor="middle" fontFamily="var(--font-plex-mono), monospace" fontSize={10} fontWeight={700} fill={t.ink}>
                  YOU
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─── Dimension-line stat ────────────────────────────────────────────────
function DimensionStat({ value, label }: { value: string; label: string }) {
  const [display, setDisplay] = useState(value);
  const triggered = useRef(false);

  const handleEnter = () => {
    if (triggered.current) return;
    triggered.current = true;
    const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
    if (!match) return;
    const [, prefix, numStr, suffix] = match;
    const target = parseInt(numStr.replace(/,/g, ""), 10);
    (async () => {
      const { animate } = await import("animejs");
      const obj = { v: 0 };
      animate(obj, {
        v: target,
        duration: 1100,
        ease: "outExpo",
        onUpdate: () => {
          setDisplay(`${prefix}${Math.round(obj.v).toLocaleString("en-US")}${suffix}`);
        },
      });
    })();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      onViewportEnter={handleEnter}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center px-4"
    >
      <span className="w-px h-3" style={{ background: t.lineOnInk }} />
      <span
        className="font-semibold mt-2 mb-1.5"
        style={{ fontSize: "1.6rem", color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}
      >
        {display}
      </span>
      <span className="font-mono-tag text-[10px] uppercase text-center" style={{ color: t.fog }}>
        {label}
      </span>
    </motion.div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const leadWord = "German.";
  const midWords = ["Tested", "for", "the"];
  const accentWord = "trade";
  const tailWords = ["you're", "about", "to", "start."];

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-screen flex flex-col overflow-hidden" style={{ background: t.ink }}>
      {/* Static blueprint grid — ambient texture, not a moving glow */}
      <div className="absolute inset-0 blueprint-grid-ink pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(180deg, rgba(21,23,27,0) 40%, rgba(21,23,27,0.9) 100%)" }}
      />

      <div className="h-[68px]" />
      <div className="relative z-10">
        <Ticker />
      </div>

      <motion.div
        className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-8 py-16 lg:py-14"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        {/* Eyebrow — docket tag, not a pill badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-mono-tag inline-flex items-center gap-2 mb-9 px-4 py-2 text-[11px] uppercase"
          style={{ color: t.signal, border: `1px solid ${t.signal}55` }}
        >
          <span className="w-1.5 h-1.5" style={{ background: t.signal }} />
          Free · No sign-up · Results in 5 min
        </motion.div>

        {/* Headline */}
        <h1
          className="max-w-4xl leading-[1.04] font-bold mb-7"
          style={{ fontSize: "clamp(2.3rem, 6vw, 4.5rem)", fontFamily: "var(--font-unbounded), sans-serif", letterSpacing: "-0.02em" }}
        >
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block mr-[0.28em]"
            style={{
              color: "transparent",
              WebkitTextStroke: `1.6px ${t.prose}`,
            }}
          >
            {leadWord}
          </motion.span>
          {midWords.map((w, i) => (
            <motion.span
              key={w + i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mr-[0.28em]"
              style={{ color: t.prose }}
            >
              {w}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block mr-[0.28em]"
            style={{ color: t.signal }}
          >
            {accentWord}
          </motion.span>
          {tailWords.map((w, i) => (
            <motion.span
              key={w + i}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.56 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mr-[0.28em]"
              style={{ color: t.prose }}
            >
              {w}
            </motion.span>
          ))}
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.85 }}
          className="max-w-xl text-[16.5px] leading-relaxed mb-11"
          style={{ color: t.fog }}
        >
          Profession-specific German tests for nurses, electricians, mechanics and 20+ other
          trades. Get your CEFR level and a written analysis of exactly what to fix.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.95 }}
          className="flex flex-col sm:flex-row items-center gap-3.5 w-full max-w-md sm:max-w-none sm:w-auto mb-16"
        >
          <motion.a
            href="#"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-4 text-[15px] font-semibold group"
            style={{ background: t.signal, color: t.prose }}
            id="hero-cta-primary"
          >
            Test my German level
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </motion.a>

          <motion.a
            href="#professions"
            whileHover={{ y: -2, borderColor: t.fog }}
            whileTap={{ scale: 0.97 }}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-4 text-[15px] font-semibold transition-colors duration-300"
            style={{ border: `1px solid ${t.lineOnInk}`, color: t.prose }}
            id="hero-cta-secondary"
          >
            Browse my profession
            <ChevronRight size={17} />
          </motion.a>
        </motion.div>

        {/* Signature: level ladder instrument */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.05 }}
          className="w-full flex flex-col items-center mb-4"
        >
          <LevelLadder />
          <span className="font-mono-tag text-[10.5px] uppercase mt-2" style={{ color: t.fog }}>
            Your level, mapped — not guessed
          </span>
        </motion.div>

        {/* Stats */}
        <div className="mt-12 flex flex-wrap items-start justify-center w-full max-w-2xl" style={{ borderTop: `1px solid ${t.lineOnInk}` }}>
          {STATS.map((stat) => (
            <DimensionStat key={stat.label} {...stat} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}