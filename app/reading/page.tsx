import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { CATEGORY_COLOR, t } from "@/lib/design/tokens";
import { CATEGORY_ICON } from "@/lib/design/category-icons";
import { READING_PROFESSIONS, readingProfessionPath } from "@/lib/public/reading";
import { SITE_URL } from "@/lib/public/site-url";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, ReadingHero } from "@/components/public/reading-hero";

export const metadata: Metadata = {
  title: "German reading practice for your profession",
  description:
    "Short German stories from real workplaces in Germany, for nurses, electricians and chefs. Read or listen, answer five questions, then check the English.",
  alternates: { canonical: `${SITE_URL}/reading` },
};

export default function ReadingIndexPage() {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <PublicHeader />
      <main className="flex-1">
        <ReadingHero
          back={{ href: "/", label: "Home" }}
          eyebrow="Reading practice · A2–B1"
          accent={t.signal}
          icon={<BookOpen size={24} style={{ color: t.signal }} />}
          title="Read German from your workday"
          subtitle="Short stories set in German workplaces. Read or listen, answer five questions, and see the English and the key words when you check."
        />

        <section className="px-5 sm:px-8 py-14">
          <div className="max-w-5xl mx-auto grid gap-5 md:grid-cols-3">
            {READING_PROFESSIONS.map((p) => {
              const Icon = CATEGORY_ICON[p.category];
              const accent = CATEGORY_COLOR[p.category];
              const levels = [...new Set(p.stories.map((s) => s.level))].join(" · ");
              return (
                <Link
                  key={p.slug}
                  href={readingProfessionPath(p.slug)}
                  className="group flex flex-col p-6 transition-colors hover:bg-[#E4DCC7]"
                  style={{ border: `1px solid ${t.line}`, borderTop: `3px solid ${accent}` }}
                >
                  <Icon size={22} style={{ color: accent }} />
                  <h2
                    className="mt-4 text-[20px] font-bold"
                    style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
                  >
                    {p.nameEn}
                  </h2>
                  <p className="font-mono-tag text-[11px] mt-1" style={{ color: t.graphite }}>
                    {p.nameDe}
                  </p>
                  <p className="mt-4 text-[14px] leading-relaxed flex-1" style={{ color: t.ink }}>
                    {p.intro}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <ReadingChip>{p.stories.length} stories</ReadingChip>
                    <ReadingChip>{levels}</ReadingChip>
                  </div>
                  <span
                    className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold"
                    style={{ color: t.signal }}
                  >
                    Start reading <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
