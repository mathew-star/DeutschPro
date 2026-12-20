import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { cn } from "@/lib/utils";

/** Matches the content width of the page body below, so edges line up. */
const WIDTH = {
  narrow: "max-w-3xl",
  default: "max-w-5xl",
  wide: "max-w-6xl",
} as const;

interface PageHeaderProps {
  /** Where "back" goes. Omit on top-level pages the nav already covers. */
  back?: { href: string; label: React.ReactNode };
  /** Short context above the title, e.g. "Grammar · A1–C1". Sentence case. */
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Content beside the title, such as an avatar. Content only, never decoration. */
  media?: React.ReactNode;
  width?: keyof typeof WIDTH;
  /** Chips, metadata or actions under the description. */
  children?: React.ReactNode;
}

/**
 * The one header for public pages: back link, context, title, intro and an
 * optional row of chips or actions, on paper with a hairline divider.
 */
export function PageHeader({ back, eyebrow, title, description, media, width = "default", children }: PageHeaderProps) {
  // On phones the tab bar already leads home, so only deeper back links earn the space.
  const backIsHome = back?.href === "/";

  return (
    <header
      className="border-b px-5 pt-4 pb-8 sm:px-8 sm:pt-8 sm:pb-12"
      style={{ background: t.paper, borderColor: t.hairline }}
    >
      <div className={cn("mx-auto", WIDTH[width])}>
        {back ? (
          <Link
            href={back.href}
            className={cn(
              "-ml-2 mb-3 min-h-11 items-center gap-1.5 rounded-md px-2 text-[14px] font-medium transition-colors [touch-action:manipulation] hover:text-[var(--ph-ink)] active:bg-[var(--ph-pressed)] sm:mb-6",
              backIsHome ? "hidden md:inline-flex" : "inline-flex"
            )}
            style={{ color: t.graphite, ["--ph-ink" as string]: t.ink, ["--ph-pressed" as string]: t.paperRaised }}
          >
            <ArrowLeft size={15} aria-hidden /> {back.label}
          </Link>
        ) : null}

        <div className={cn(!back || backIsHome ? "pt-3 md:pt-0" : undefined)}>
          {/* With media (an avatar), only the context and title sit beside it, so the
              description and chips keep the full width on a phone. */}
          <div className={cn(media && "flex items-center gap-4 sm:gap-5")}>
            {media ? <div className="shrink-0">{media}</div> : null}
            <div className="min-w-0 flex-1">
              {eyebrow ? (
                <p className={cn("text-[14px] font-semibold", media ? "mb-1 truncate" : "mb-2")} style={{ color: t.signal }}>
                  {eyebrow}
                </p>
              ) : null}
              <h1
                className="max-w-3xl text-balance font-bold leading-[1.1] tracking-[-0.025em] [overflow-wrap:anywhere]"
                style={{ color: t.ink, fontSize: "clamp(1.75rem, 1.2rem + 2.4vw, 2.75rem)" }}
              >
                {title}
              </h1>
            </div>
          </div>
          {description ? (
            <div
              className="mt-3 max-w-[62ch] text-pretty text-[16px] leading-relaxed sm:mt-4 sm:text-[17px]"
              style={{ color: t.inkMuted }}
            >
              {description}
            </div>
          ) : null}
          {children ? <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6">{children}</div> : null}
        </div>
      </div>
    </header>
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
