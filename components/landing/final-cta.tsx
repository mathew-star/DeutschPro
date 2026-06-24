"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Globe2, Users, TrendingUp, BookOpen } from "lucide-react";
import { t } from "./constants";

const features = [
  { icon: Globe2, label: "A1 to C2 covered" },
  { icon: Users, label: "20+ professions" },
  { icon: TrendingUp, label: "AI-powered feedback" },
  { icon: BookOpen, label: "Community blog" },
];

export default function FinalCTA() {
  return (
    <section className="py-32 px-5 sm:px-8 overflow-hidden relative" style={{ background: t.paper }}>
      {/* Aurora-style background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Primary glow */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full"
          style={{
            background: `radial-gradient(circle, ${t.signal}12 0%, transparent 70%)`,
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            filter: "blur(60px)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Secondary accent */}
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background: `radial-gradient(circle, ${t.cobalt}08 0%, transparent 70%)`,
            left: "30%",
            top: "40%",
            filter: "blur(80px)",
          }}
          animate={{
            x: [0, 60, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `linear-gradient(${t.line} 1px, transparent 1px), linear-gradient(90deg, ${t.line} 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.2em] mb-6 font-semibold" style={{ color: t.signal }}>
            Start now · No sign-up
          </p>

          <h2
            className="font-extrabold leading-tight mb-7"
            style={{
              fontSize: "clamp(2.2rem, 5.5vw, 4rem)",
              color: t.ink,
              fontFamily: "var(--font-unbounded), sans-serif",
              letterSpacing: "-0.03em",
            }}
          >
            Your CEFR level,<br />
            <span style={{ color: t.signal }}>in the next 5 minutes.</span>
          </h2>

          <p className="text-lg mb-12 max-w-lg mx-auto" style={{ color: t.graphite }}>
            No account. No email. No payment. Just pick your profession and start — it's that simple.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="/test/general"
              whileHover={{ scale: 1.04, boxShadow: `0 0 60px ${t.signal}30` }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-9 py-4.5 rounded-2xl font-bold text-[15px] group relative overflow-hidden"
              style={{ background: t.signal, color: t.prose }}
              id="final-cta-primary"
            >
              <span className="relative z-10">Take the general German test</span>
              <ArrowRight size={17} className="relative z-10 transition-transform group-hover:translate-x-1" />
              {/* Shimmer */}
              <motion.div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)",
                }}
                animate={{ x: ["-200%", "200%"] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 4 }}
              />
            </motion.a>

            <motion.a
              href="/test"
              whileHover={{ scale: 1.04, borderColor: t.graphite }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-9 py-4.5 rounded-2xl font-bold text-[15px] group transition-all duration-300"
              style={{
                background: t.paperRaised,
                border: `1px solid ${t.line}`,
                color: t.ink,
              }}
              id="final-cta-secondary"
            >
              Pick my profession
              <ChevronRight size={17} className="transition-transform group-hover:translate-x-1" />
            </motion.a>
          </div>

          {/* Feature chips */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-14 flex flex-wrap items-center justify-center gap-3"
          >
            {features.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                whileHover={{ scale: 1.05, borderColor: t.graphite }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-default"
                style={{
                  background: t.paperRaised,
                  border: `1px solid ${t.line}`,
                  color: t.graphite,
                }}
              >
                <Icon size={14} style={{ color: t.signal }} />
                {label}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
