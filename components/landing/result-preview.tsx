"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { RESULT_FEATURES, SKILLS, t } from "./constants";

// ─── Rubber-stamp seal — drops onto the protocol like a real inspection mark */
function StampSeal() {
  return (
    <motion.div
      initial={{ scale: 2.2, rotate: -16, opacity: 0 }}
      whileInView={{ scale: 1, rotate: -9, opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1.2, 0.4, 1] }}
      className="relative w-[104px] h-[104px] shrink-0 flex items-center justify-center"
      style={{ transform: "rotate(-9deg)" }}
    >
      <svg viewBox="0 0 104 104" className="absolute inset-0">
        <circle cx="52" cy="52" r="48" fill="none" stroke={t.signal} strokeWidth="2" />
        <circle cx="52" cy="52" r="40" fill="none" stroke={t.signal} strokeWidth="1" strokeDasharray="3 4" />
      </svg>
      <div className="flex flex-col items-center text-center">
        <span className="font-mono-tag font-bold text-[12px] leading-none" style={{ color: t.signal }}>
          GEPRÜFT
        </span>
        <span className="font-bold leading-none mt-1" style={{ fontSize: "1.55rem", color: t.signal, fontFamily: "var(--font-unbounded), sans-serif" }}>
          B2
        </span>
        <span className="font-mono-tag text-[7.5px] mt-1" style={{ color: t.signal }}>
          DEUTSCHPRO
        </span>
      </div>
    </motion.div>
  );
}

// ─── Tick-gauge skill bar — reads like a calibrated meter, not a progress bar */
function TickGauge({ label, score, index }: { label: string; score: number; index: number }) {
  const total = 20;
  const filled = Math.round((score / 100) * total);
  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <span className="text-[12.5px] font-semibold" style={{ color: t.ink }}>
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
            initial={{ opacity: 0.25 }}
            whileInView={{ opacity: i < filled ? 1 : 0.22 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: 0.3 + index * 0.08 + i * 0.012 }}
            className="h-[10px] flex-1"
            style={{ background: i < filled ? t.signal : t.line }}
          />
        ))}
      </div>
    </div>
  );
}

export default function ResultPreview() {
  return (
    <section className="py-28 px-5 sm:px-8 overflow-hidden" style={{ background: t.paper }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono-tag text-[11px] uppercase mb-4" style={{ color: t.signal }}>
              Form DP-02 · Result protocol
            </p>
            <h2
              className="font-bold leading-[1.05] mb-6"
              style={{ fontSize: "clamp(1.9rem, 4.2vw, 2.9rem)", color: t.ink, fontFamily: "var(--font-unbounded), sans-serif", letterSpacing: "-0.02em" }}
            >
              A result that tells
              <br />
              <span style={{ color: t.signal }}>you what to fix</span>
            </h2>
            <p className="text-[15px] leading-relaxed mb-9" style={{ color: t.graphite, maxWidth: "34rem" }}>
              Generic "improve your grammar" feedback is useless. DeutschPro reads your specific
              mistakes and writes exactly what's blocking you — in the context of your trade.
            </p>
            <div className="flex flex-col gap-4">
              {RESULT_FEATURES.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-center gap-3 text-[14px]"
                  style={{ color: t.ink }}
                >
                  <span className="w-5 h-5 flex items-center justify-center shrink-0" style={{ border: `1.5px solid ${t.signal}` }}>
                    <Check size={11} style={{ color: t.signal }} strokeWidth={3} />
                  </span>
                  {item}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — the inspection protocol */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div
              className="relative"
              style={{ background: t.paperRaised, border: `1px solid ${t.line}`, boxShadow: "0 30px 60px -20px rgba(21,23,27,0.18)" }}
            >
              {/* Docket header */}
              <div className="px-7 py-4 flex items-center justify-between" style={{ borderBottom: `1px solid ${t.line}` }}>
                <span className="font-mono-tag text-[10.5px] uppercase" style={{ color: t.graphite }}>
                  Inspection protocol
                </span>
                <span className="font-mono-tag text-[10.5px]" style={{ color: t.graphite }}>
                  No. 00482
                </span>
              </div>

              <div className="p-7">
                {/* Header row: level + stamp */}
                <div className="flex items-start justify-between mb-8 gap-4">
                  <div>
                    <p className="font-mono-tag text-[10.5px] uppercase mb-2" style={{ color: t.graphite }}>
                      Estimated level
                    </p>
                    <div className="flex items-baseline gap-3">
                      <span className="font-bold" style={{ fontSize: "2.6rem", color: t.ink, fontFamily: "var(--font-unbounded), sans-serif", lineHeight: 1 }}>
                        B2
                      </span>
                      <span className="text-[13px] font-medium" style={{ color: t.graphite }}>
                        Upper-intermediate
                      </span>
                    </div>
                    <p className="font-mono-tag text-[10.5px] mt-2" style={{ color: t.graphite }}>
                      Profession: Nurse · Score: 76%
                    </p>
                  </div>
                  <StampSeal />
                </div>

                {/* Tick gauges */}
                <div className="flex flex-col gap-5 mb-8">
                  {SKILLS.map((skill, i) => (
                    <TickGauge key={skill.label} label={skill.label} score={skill.score} index={i} />
                  ))}
                </div>

                {/* Tear edge */}
                <div className="tear-edge mb-7" />

                {/* Analysis */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="p-5"
                  style={{ border: `1px solid ${t.line}` }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-1.5 h-1.5" style={{ background: t.signal }} />
                    <p className="font-mono-tag text-[10.5px] uppercase font-semibold" style={{ color: t.signal }}>
                      Written analysis
                    </p>
                  </div>
                  <p className="text-[13px] leading-[1.75]" style={{ color: t.graphite }}>
                    Your medical vocabulary is strong, but you're struggling with separable verbs
                    in patient instructions — "Bitte nehmen Sie die Tablette{" "}
                    <strong style={{ color: t.ink }}>ein</strong>" vs. "einnehmen." This is a
                    classic B2 hurdle for nurses. Focus on this pattern for two weeks and you'll
                    clear it.
                  </p>
                </motion.div>

                {/* Buttons */}
                <div className="flex gap-3 mt-6">
                  <motion.a
                    href="#"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 text-[12.5px] font-semibold"
                    style={{ background: t.signal, color: t.prose }}
                  >
                    Share protocol
                  </motion.a>
                  <motion.a
                    href="/test"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 text-[12.5px] font-semibold"
                    style={{ border: `1px solid ${t.line}`, color: t.ink }}
                  >
                    Retake test
                  </motion.a>
                </div>
              </div>
            </div>

            {/* Filed-copy offset sheet behind, like carbon-copy paperwork */}
            <div
              className="absolute inset-0 -z-10 translate-x-3 translate-y-3"
              style={{ background: t.paperRaised, border: `1px solid ${t.line}`, opacity: 0.5 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}