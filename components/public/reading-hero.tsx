import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { TINT } from "./practice-styles";
import "./practice-theme.css";

interface ReadingHeroProps {
  back: { href: string; label: string };
  eyebrow: string;
  accent: string;
  icon?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
}

/** Light hero shared by the reading, listening and mock exam pages, matching the vocabulary pages. */
export function ReadingHero({ back, eyebrow, accent, icon, title, subtitle, children }: ReadingHeroProps) {
  return (
    <section className="practice-hero px-5 sm:px-8 pt-10 pb-12" style={{ background: t.paper, borderBottom: `1px solid ${t.line}` }}>
      <div className="max-w-5xl mx-auto">
        <Link
          href={back.href}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium mb-8 hover:underline"
          style={{ color: t.graphite }}
        >
          <ArrowLeft size={14} /> {back.label}
        </Link>
        <div className="flex items-start gap-5">
          {icon ? (
            <div
              className="hidden sm:flex w-14 h-14 shrink-0 items-center justify-center"
              style={{ background: TINT, borderRadius: 16 }}
            >
              {icon}
            </div>
          ) : null}
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] mb-3" style={{ color: accent }}>
              {eyebrow}
            </p>
            <h1
              className="font-bold leading-[1.06]"
              style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", color: t.ink, letterSpacing: "-0.035em" }}
            >
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-5 max-w-2xl text-[16px] leading-relaxed" style={{ color: t.graphite }}>
                {subtitle}
              </p>
            ) : null}
            {children ? <div className="mt-7 flex flex-wrap items-center gap-3">{children}</div> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Small rounded chip used for levels and counts. `onInk` is kept for older call sites. */
export function ReadingChip({ children }: { children: React.ReactNode; onInk?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-2 px-3 py-1.5 text-[12px] font-medium"
      style={{ background: "#FFFFFF", color: t.ink, border: `1px solid ${t.line}`, borderRadius: 999 }}
    >
      {children}
    </span>
  );
}
