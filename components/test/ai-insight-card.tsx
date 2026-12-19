"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { useSiteLang } from "@/lib/public/site-lang";
import { testText } from "@/lib/public/test-text";

export function AiInsightCard({ summary }: { summary: string }) {
  if (!summary) return null;
  return <AnimatedInsight key={summary} summary={summary} />;
}

function AnimatedInsight({ summary }: { summary: string }) {
  const lang = useSiteLang();
  const [visible, setVisible] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setVisible(summary.slice(0, i));
      if (i >= summary.length) {
        window.clearInterval(id);
        setDone(true);
      }
    }, 12);
    return () => window.clearInterval(id);
  }, [summary]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      className="relative p-6 sm:p-7 overflow-hidden"
      style={{ background: t.ink, border: `1px solid ${t.cobalt}` }}
    >
      <div
        className="absolute top-0 left-0 h-full w-[3px]"
        style={{ background: t.cobalt }}
      />
      <div
        className="absolute -right-8 -top-8 h-32 w-32 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${t.cobalt}33 0%, transparent 70%)`,
        }}
      />
      <div className="flex items-center gap-2 mb-4 relative">
        <Sparkles size={16} style={{ color: t.signalOnInk }} />
        <span
          className="font-mono-tag text-[11px] uppercase tracking-[0.08em]"
          style={{ color: t.signalOnInk }}
        >
          <span lang={lang === "en" ? undefined : lang}>{testText("ai.label", lang)}</span>
        </span>
      </div>
      {lang !== "en" ? (
        <p lang={lang} className="relative -mt-2 mb-3 text-[12.5px]" style={{ color: t.fog }}>
          {testText("ai.english", lang)}
        </p>
      ) : null}
      <p
        lang="en"
        className="text-[15px] leading-[1.8] relative"
        style={{ color: t.prose, fontFamily: "var(--font-plex-sans), sans-serif" }}
      >
        {visible}
        {!done ? (
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.6, repeat: Infinity }}
            className="inline-block w-[2px] h-[1em] ml-0.5 align-middle"
            style={{ background: t.signal }}
          />
        ) : null}
      </p>
    </motion.div>
  );
}
