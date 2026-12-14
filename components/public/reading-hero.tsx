import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReadingHeroProps {
  back: { href: string; label: string };
  eyebrow: string;
  accent: string;
  icon?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
}

/** Light Chalk hero shared by reading, listening, and mock exam pages. */
export function ReadingHero({ back, eyebrow, accent, icon, title, subtitle, children }: ReadingHeroProps) {
  // On phones the tab bar already leads home, so only deeper back links earn the space.
  const backIsHome = back.href === "/";
  return (
    <section className="border-b border-[#EAEAE5] bg-[#FCFCFA] px-5 sm:px-8 pt-4 pb-7 sm:pt-12 sm:pb-12">
      <div className="max-w-5xl mx-auto">
        <Link
          href={back.href}
          className={cn(
            "-ml-2 min-h-11 items-center gap-1.5 rounded-lg px-2 text-[14px] font-medium text-[#4A4A46] transition-colors hover:text-[#2546E8] active:bg-[#F5F5F1] mb-2 sm:mb-6",
            backIsHome ? "hidden md:inline-flex" : "inline-flex"
          )}
        >
          <ArrowLeft size={14} aria-hidden /> {back.label}
        </Link>

        <div className="flex items-start gap-4 sm:gap-5">
          {icon ? (
            <div
              className="hidden sm:flex w-14 h-14 shrink-0 items-center justify-center rounded-2xl border border-[#DCE3FC] bg-[#EFF2FE]"
              style={{ color: accent }}
            >
              {icon}
            </div>
          ) : null}

          <div className="min-w-0 flex-1">
            <p
              className={cn("inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] mb-2.5", backIsHome && "mt-3 md:mt-0")}
              style={{ color: accent }}
            >
              <span className="h-2 w-2 rounded-full bg-[#FF633D]" aria-hidden />
              <span>{eyebrow}</span>
            </p>
            <h1
              className="font-bold leading-[1.08] tracking-[-0.035em] text-[#191919] text-balance"
              style={{ fontSize: "clamp(1.85rem, 4.2vw, 3rem)" }}
            >
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[#4A4A46]">
                {subtitle}
              </p>
            ) : null}
            {children ? <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5">{children}</div> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Pill chip used for levels, durations, and counts. */
export function ReadingChip({ children, onInk = false }: { children: React.ReactNode; onInk?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold tabular-nums",
        onInk
          ? "border border-[#EAEAE5] bg-white text-[#191919] shadow-[0_1px_2px_rgba(25,25,25,0.05)]"
          : "border border-[#EAEAE5] bg-[#F5F5F1] text-[#4A4A46]"
      )}
    >
      {children}
    </span>
  );
}
