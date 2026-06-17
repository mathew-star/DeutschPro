"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Volume2 } from "lucide-react";
import { VOCAB_ROWS, CATEGORY_COLOR, t } from "./constants";
import type { CategoryKey } from "@/lib/design/tokens";

export interface VocabPreviewRow {
  de: string;
  en: string;
  phonetic: string;
  prof: string;
  category: CategoryKey;
}

function ToolTag({ row, index }: { row: VocabPreviewRow; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const color = CATEGORY_COLOR[row.category];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="relative cursor-pointer group"
      style={{ perspective: "1000px" }}
      onClick={() => setFlipped(!flipped)}
    >
      {/* Punch hole + lanyard notch */}
      <div className="absolute -top-2 left-5 w-3 h-3 rounded-full z-10" style={{ background: t.ink, border: `1.5px solid ${color}66` }} />

      <motion.div animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.45, type: "spring", stiffness: 210, damping: 24 }} style={{ transformStyle: "preserve-3d" }} className="relative w-full">
        {/* Front */}
        <div
          className="relative flex flex-col items-start justify-between min-h-[150px] p-5 pt-6"
          style={{ backfaceVisibility: "hidden", background: t.inkRaised, border: `1px solid ${color}30` }}
        >
          <div className="flex items-center justify-between w-full">
            <span className="font-mono-tag text-[10px] uppercase" style={{ color }}>
              {row.prof}
            </span>
            <span className="font-mono-tag text-[9px]" style={{ color: t.fog }}>
              tap ↻
            </span>
          </div>
          <div>
            <span className="block text-[16px] font-semibold mb-1.5" style={{ color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}>
              {row.de}
            </span>
            <span className="font-mono-tag text-[11px]" style={{ color: t.fog }}>
              /{row.phonetic}/
            </span>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 flex flex-col items-start justify-between p-5 pt-6"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", background: color, border: `1px solid ${color}` }}
        >
          <span className="font-mono-tag text-[10px] uppercase" style={{ color: t.ink, opacity: 0.7 }}>
            English
          </span>
          <div>
            <span className="block font-bold text-[19px] mb-2" style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}>
              {row.en}
            </span>
            <div className="flex items-center gap-2">
              <Volume2 size={13} style={{ color: t.ink, opacity: 0.7 }} />
              <span className="font-mono-tag text-[11px]" style={{ color: t.ink, opacity: 0.7 }}>
                {row.phonetic}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function VocabPreview({
  items,
}: {
  items?: VocabPreviewRow[];
}) {
  const rows: VocabPreviewRow[] = items && items.length > 0 ? items : VOCAB_ROWS;

  return (
    <section id="vocabulary" className="py-28 px-5 sm:px-8 relative" style={{ background: t.ink }}>
      <div className="absolute inset-0 blueprint-grid-ink pointer-events-none opacity-50" />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-14"
        >
          <div>
            <p className="font-mono-tag text-[11px] uppercase mb-4" style={{ color: t.signal }}>
              Vocabulary library
            </p>
            <h2
              className="font-bold leading-[1.05]"
              style={{ fontSize: "clamp(1.9rem, 4.2vw, 2.9rem)", color: t.prose, fontFamily: "var(--font-unbounded), sans-serif", letterSpacing: "-0.02em" }}
            >
              2,400+ terms.
              <br />
              <span style={{ color: t.signal }}>Tap to flip.</span>
            </h2>
          </div>
          <Link href="/vocabulary" className="shrink-0 flex items-center gap-2 text-sm font-semibold group" style={{ color: t.signal }}>
            Browse full library
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-8">
          {rows.map((row, i) => (
            <ToolTag key={`${row.de}-${i}`} row={row} index={i} />
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex items-center justify-center gap-6">
          <span className="font-mono-tag text-[11px]" style={{ color: t.fog }}>
            Showing {rows.length} sample {rows.length === 1 ? "term" : "terms"}
          </span>
          <div className="w-px h-4" style={{ background: t.lineOnInk }} />
          <Link href="/vocabulary" className="flex items-center gap-1.5 text-[12.5px] font-semibold transition-colors" style={{ color: t.signal }}>
            Browse by profession <ArrowRight size={12} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}