"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, Headphones } from "lucide-react";
import { CATEGORY_COLOR, t } from "@/lib/design/tokens";
import {
  PRACTICE_PATH,
  READING_PROFESSIONS,
  practiceProfessionPath,
  type PracticeMode,
} from "@/lib/public/reading";

const STORY_COUNT = READING_PROFESSIONS.reduce((n, p) => n + p.stories.length, 0);

const MODES: {
  mode: PracticeMode;
  Icon: typeof BookOpen;
  title: string;
  body: string;
  cta: string;
}[] = [
  {
    mode: "reading",
    Icon: BookOpen,
    title: "Reading",
    body: "Short stories from German workplaces: a ward handover, a repair at a customer's home, a busy Saturday in the kitchen. Read, answer five questions, then check the English.",
    cta: "Start reading",
  },
  {
    mode: "listening",
    Icon: Headphones,
    title: "Listening",
    body: "Hear the same stories with the text hidden, sentence by sentence and at slow speed if you need it. Answer the questions, then see what you heard.",
    cta: "Start listening",
  },
];

/** Landing section pointing to the reading and listening practice. */
export default function PracticePreview() {
  return (
    <section
      id="practice"
      className="py-28 px-5 sm:px-8 relative"
      style={{ background: t.paper, borderBottom: `1px solid ${t.line}` }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-mono-tag text-[11px] uppercase mb-4" style={{ color: t.signal }}>
            Practice for your job · A2–B1
          </p>
          <h2
            className="font-bold leading-[1.05]"
            style={{
              fontSize: "clamp(1.9rem, 4.2vw, 2.9rem)",
              color: t.ink,
              fontFamily: "var(--font-unbounded), sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            Read it. Hear it.
            <br />
            <span style={{ color: t.signal }}>Understand it at work.</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed" style={{ color: t.graphite }}>
            {STORY_COUNT} stories set in real German workplaces, free and without sign-up.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2">
          {MODES.map(({ mode, Icon, title, body, cta }, i) => (
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex flex-col p-6 sm:p-8"
              style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center"
                  style={{ background: t.ink, color: t.signal }}
                >
                  <Icon size={20} aria-hidden />
                </span>
                <h3
                  className="text-[22px] font-bold"
                  style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
                >
                  {title}
                </h3>
              </div>
              <p className="mt-5 flex-1 text-[15px] leading-relaxed" style={{ color: t.ink }}>
                {body}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {READING_PROFESSIONS.map((p) => (
                  <Link
                    key={p.slug}
                    href={practiceProfessionPath(mode, p.slug)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 font-mono-tag text-[11px] uppercase transition-colors hover:bg-[#EFEAE0]"
                    style={{ border: `1px solid ${t.line}`, color: t.ink }}
                  >
                    <span className="h-1.5 w-1.5" style={{ background: CATEGORY_COLOR[p.category] }} />
                    {p.nameEn}
                  </Link>
                ))}
              </div>
              <Link
                href={PRACTICE_PATH[mode]}
                className="mt-6 inline-flex w-fit items-center gap-2 px-5 py-2.5 text-[13px] font-semibold group"
                style={{ background: t.signal, color: t.prose }}
              >
                {cta}
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
