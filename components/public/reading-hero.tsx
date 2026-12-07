import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { t } from "@/lib/design/tokens";

interface ReadingHeroProps {
  back: { href: string; label: string };
  eyebrow: string;
  accent: string;
  icon?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
}

/** Ink hero shared by the reading pages, matching the vocabulary pages. */
export function ReadingHero({ back, eyebrow, accent, icon, title, subtitle, children }: ReadingHeroProps) {
  return (
    <section className="px-5 sm:px-8 pt-12 pb-14 relative" style={{ background: t.ink }}>
      <div className="absolute inset-0 blueprint-grid-ink pointer-events-none opacity-50" />
      <div className="max-w-5xl mx-auto relative z-10">
        <Link
          href={back.href}
          className="inline-flex items-center gap-1.5 font-mono-tag text-[11px] uppercase mb-8"
          style={{ color: t.fog }}
        >
          <ArrowLeft size={13} /> {back.label}
        </Link>
        <div className="flex items-start gap-5">
          {icon ? (
            <div
              className="hidden sm:flex w-14 h-14 shrink-0 items-center justify-center"
              style={{ border: `1.5px solid ${accent}66` }}
            >
              {icon}
            </div>
          ) : null}
          <div>
            <p className="font-mono-tag text-[11px] uppercase mb-3" style={{ color: accent }}>
              {eyebrow}
            </p>
            <h1
              className="font-bold leading-[1.05]"
              style={{
                fontSize: "clamp(2rem, 5vw, 3rem)",
                color: t.prose,
                fontFamily: "var(--font-unbounded), sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed" style={{ color: t.fog }}>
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

/** Small mono chip used for levels and counts. */
export function ReadingChip({ children, onInk = false }: { children: React.ReactNode; onInk?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-2 px-3 py-1.5 font-mono-tag text-[11px]"
      style={
        onInk
          ? { background: t.inkRaised, color: t.prose, border: `1px solid ${t.lineOnInk}` }
          : { background: t.paperRaised, color: t.ink, border: `1px solid ${t.line}` }
      }
    >
      {children}
    </span>
  );
}
