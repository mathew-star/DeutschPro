"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { HOW_STEPS, t } from "./constants";

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let ctx: any;
    let scrollTriggerInstance: any;
    (async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      scrollTriggerInstance = ScrollTrigger;

      ctx = gsap.context(() => {
        if (lineRef.current) {
          gsap.fromTo(
            lineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              transformOrigin: "top",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 55%",
                end: "bottom 75%",
                scrub: true,
              },
            }
          );
        }
        stepRefs.current.forEach((el) => {
          if (!el) return;
          gsap.fromTo(
            el,
            { opacity: 0.32, x: 0 },
            {
              opacity: 1,
              scrollTrigger: { trigger: el, start: "top 78%", end: "top 45%", scrub: true },
            }
          );
        });
      }, sectionRef.current ?? undefined);
    })();

    // Keep ScrollTrigger in sync with Lenis's rAF-driven scroll
    const onLenis = () => scrollTriggerInstance?.update?.();
    window.addEventListener("lenis-scroll", onLenis);

    return () => {
      window.removeEventListener("lenis-scroll", onLenis);
      ctx?.revert?.();
    };
  }, []);

  return (
    <section id="how-it-works" ref={sectionRef} className="py-28 px-5 sm:px-8 relative" style={{ background: t.ink }}>
      <div className="absolute inset-0 blueprint-grid-ink pointer-events-none opacity-60" />

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-16"
        >
          <p className="font-mono-tag text-[11px] uppercase mb-4" style={{ color: t.signal }}>
            Procedure · 3 steps
          </p>
          <h2
            className="font-bold leading-[1.05]"
            style={{ fontSize: "clamp(1.9rem, 4.2vw, 2.9rem)", color: t.prose, fontFamily: "var(--font-unbounded), sans-serif", letterSpacing: "-0.02em" }}
          >
            From landing page to
            <br />
            <span style={{ color: t.signal }}>CEFR level, in one sitting</span>
          </h2>
        </motion.div>

        {/* Docket checklist with scroll-filled rule */}
        <div className="relative pl-12">
          <div className="absolute left-[5px] top-1 bottom-1 w-[2px]" style={{ background: t.lineOnInk }} />
          <div ref={lineRef} className="absolute left-[5px] top-1 bottom-1 w-[2px]" style={{ background: t.signal, transformOrigin: "top" }} />

          <div className="flex flex-col gap-14">
            {HOW_STEPS.map((step, i) => (
              <div key={step.step} ref={(el) => { stepRefs.current[i] = el; }} className="relative">
                <span
                  className="absolute -left-12 top-0 w-3 h-3 flex items-center justify-center"
                  style={{ background: t.ink, border: `2px solid ${t.signal}` }}
                />
                <div className="flex items-baseline gap-3 mb-2.5">
                  <span className="font-mono-tag text-[12px]" style={{ color: t.signal }}>
                    {step.step}
                  </span>
                  <span className="font-mono-tag text-[10px] uppercase px-2 py-0.5" style={{ color: t.fog, border: `1px solid ${t.lineOnInk}` }}>
                    {step.field}
                  </span>
                </div>
                <h3 className="font-semibold text-[19px] mb-2.5" style={{ color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}>
                  {step.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed max-w-md" style={{ color: t.fog }}>
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 flex justify-start pl-12"
        >
          <motion.a
            href="/test"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold group"
            style={{ background: t.signal, color: t.prose }}
          >
            <Play size={14} />
            Take your first test — it's free
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}