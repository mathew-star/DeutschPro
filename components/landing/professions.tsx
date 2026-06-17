"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, type LucideIcon } from "lucide-react";
import { PROFESSIONS, CATEGORY_LABEL, CATEGORY_COLOR, t } from "./constants";
import type { CategoryKey } from "@/lib/design/tokens";
import { CATEGORY_ICON } from "@/lib/design/category-icons";

export interface ProfessionCardData {
  slug?: string;
  icon?: LucideIcon;
  en: string;
  de: string;
  category: CategoryKey;
  desc: string;
  code: string;
}

export default function ProfessionsSection({
  items,
}: {
  items?: ProfessionCardData[];
}) {
  const professions: ProfessionCardData[] =
    items && items.length > 0 ? items : PROFESSIONS;
  const total = items && items.length > 0 ? items.length : "20+";

  return (
    <section id="professions" className="py-28 px-5 sm:px-8 relative" style={{ background: t.paper }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5"
        >
          <div>
            <p className="font-mono-tag text-[11px] uppercase mb-4" style={{ color: t.signal }}>
              § Profession index — {total} available
            </p>
            <h2
              className="font-bold leading-[1.05]"
              style={{ fontSize: "clamp(1.9rem, 4.2vw, 2.9rem)", color: t.ink, fontFamily: "var(--font-unbounded), sans-serif", letterSpacing: "-0.02em" }}
            >
              Your trade.
              <br />
              <span style={{ color: t.signal }}>Your German.</span>
            </h2>
          </div>
          <motion.a href="/vocabulary" whileHover={{ x: 4 }} className="shrink-0 flex items-center gap-2 text-sm font-semibold group" style={{ color: t.ink }}>
            See all professions
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {professions.map((prof, i) => {
            const Icon = prof.icon ?? CATEGORY_ICON[prof.category];
            const color = CATEGORY_COLOR[prof.category];
            const card = (
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
                whileHover={{ y: -5 }}
                className="corner-brackets group relative flex flex-col p-5 cursor-pointer h-full"
                style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color }}
              >
                {/* Category tab */}
                <div className="absolute top-0 left-5 right-5 h-[2px]" style={{ background: color, opacity: 0.7 }} />

                <div className="flex items-start justify-between mb-5">
                  <div className="w-10 h-10 flex items-center justify-center" style={{ border: `1.5px solid ${color}55` }}>
                    <Icon size={18} style={{ color }} />
                  </div>
                  <span className="font-mono-tag text-[10px]" style={{ color: t.graphite }}>
                    {prof.code}
                  </span>
                </div>

                <span className="font-semibold text-[15px] mb-1 block" style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}>
                  {prof.en}
                </span>
                <span className="font-mono-tag text-[11px] mb-3 block" style={{ color }}>
                  {prof.de}
                </span>
                <p className="text-[13px] leading-relaxed mb-5" style={{ color: t.graphite }}>
                  {prof.desc}
                </p>

                <div className="mt-auto flex items-center justify-between pt-3" style={{ borderTop: `1px solid ${t.line}` }}>
                  <span className="font-mono-tag text-[10px] uppercase" style={{ color: t.graphite }}>
                    {CATEGORY_LABEL[prof.category]}
                  </span>
                  <span className="flex items-center gap-1 text-[12px] font-semibold" style={{ color: t.ink }}>
                    {prof.slug ? "Browse" : "Start"}
                    <ChevronRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.div>
            );

            return prof.slug ? (
              <Link key={prof.en} href={`/vocabulary/${prof.slug}`} className="block h-full">
                {card}
              </Link>
            ) : (
              <div key={prof.en} className="h-full">
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}