"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, BadgeCheck } from "lucide-react";
import { TESTIMONIALS, t } from "./constants";

function ReportCard({ testimonial, index }: { testimonial: (typeof TESTIMONIALS)[number]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="corner-brackets flex flex-col p-7 h-full relative"
      style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color: t.signal }}
    >
      <div className="flex items-center justify-between mb-6">
        <span className="font-mono-tag text-[10.5px] uppercase flex items-center gap-1.5" style={{ color: t.signal }}>
          <BadgeCheck size={13} />
          Verified result
        </span>
        <span className="font-mono-tag text-[11px] font-bold px-2.5 py-1" style={{ background: t.signal, color: t.prose }}>
          {testimonial.score}
        </span>
      </div>

      <p className="text-[14.5px] leading-[1.8] mb-7 flex-1" style={{ color: t.ink }}>
        &ldquo;{testimonial.text}&rdquo;
      </p>

      <div className="flex items-center gap-3 mt-auto pt-5" style={{ borderTop: `1px solid ${t.line}` }}>
        <div className="w-9 h-9 flex items-center justify-center text-base" style={{ border: `1px solid ${t.line}` }}>
          {testimonial.flag}
        </div>
        <div>
          <p className="text-[13.5px] font-semibold" style={{ color: t.ink }}>
            {testimonial.name}
          </p>
          <p className="font-mono-tag text-[10.5px]" style={{ color: t.graphite }}>
            {testimonial.role}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const next = () => setCurrent((p) => (p + 1) % TESTIMONIALS.length);
  const prev = () => setCurrent((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    const id = setInterval(next, 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-28 px-5 sm:px-8 relative" style={{ background: t.paper }}>
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p className="font-mono-tag text-[11px] uppercase mb-4" style={{ color: t.signal }}>
            Field reports
          </p>
          <h2
            className="font-bold leading-[1.05]"
            style={{ fontSize: "clamp(1.9rem, 4.2vw, 2.9rem)", color: t.ink, fontFamily: "var(--font-unbounded), sans-serif", letterSpacing: "-0.02em" }}
          >
            Workers who moved
            <br />
            <span style={{ color: t.signal }}>to Germany.</span>
          </h2>
        </motion.div>

        <div className="hidden md:grid grid-cols-3 gap-5">
          {TESTIMONIALS.map((testimonial, i) => (
            <ReportCard key={testimonial.name} testimonial={testimonial} index={i} />
          ))}
        </div>

        <div className="md:hidden relative">
          <div className="overflow-hidden">
            <motion.div animate={{ x: `-${current * 100}%` }} transition={{ type: "spring", stiffness: 220, damping: 30 }} className="flex">
              {TESTIMONIALS.map((testimonial, i) => (
                <div key={testimonial.name} className="w-full flex-shrink-0 px-1">
                  <ReportCard testimonial={testimonial} index={i} />
                </div>
              ))}
            </motion.div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button type="button" aria-label="Previous story" whileTap={{ scale: 0.9 }} onClick={prev} className="w-9 h-9 flex items-center justify-center" style={{ border: `1px solid ${t.line}` }}>
              <ChevronLeft size={15} style={{ color: t.ink }} />
            </motion.button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show story ${i + 1} of ${TESTIMONIALS.length}`}
                  aria-current={current === i ? "true" : undefined}
                  onClick={() => setCurrent(i)}
                  style={{ width: current === i ? 22 : 7, height: 7, background: current === i ? t.signal : t.line, transition: "all 0.3s" }}
                />
              ))}
            </div>
            <motion.button type="button" aria-label="Next story" whileTap={{ scale: 0.9 }} onClick={next} className="w-9 h-9 flex items-center justify-center" style={{ border: `1px solid ${t.line}` }}>
              <ChevronRight size={15} style={{ color: t.ink }} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}