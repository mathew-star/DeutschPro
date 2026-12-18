"use client";

import { useState } from "react";
import { Flame, Trophy, CalendarCheck } from "lucide-react";
import { buildHeatmap, type HeatCell } from "@/lib/daily/streak";
import type { ActivityDay, StreakSummary } from "@/lib/daily/schemas";
import { cn } from "@/lib/utils";

/**
 * GitHub-style practice calendar: Monday-first columns, newest on the right.
 * Phones show the last 16 weeks, tablets 26 and desktops the full year, so the
 * grid never scrolls sideways. Tapping a square names the day below the grid.
 */

const WEEKS = 53;
const LEVEL_BG = ["bg-[#EEEEE9]", "bg-[#C9D2FA]", "bg-[#8EA0F3]", "bg-[#5571EE]", "bg-[#2546E8]"] as const;
const ROW_LABELS = ["Mon", "", "Wed", "", "Fri", "", ""];

/** Which breakpoint first shows week `i` of 53 (0 = oldest). */
function weekVisibility(i: number): string {
  if (i >= WEEKS - 16) return "flex";
  if (i >= WEEKS - 26) return "hidden sm:flex";
  return "hidden lg:flex";
}

const longDate = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

function describe(cell: HeatCell): string {
  const date = longDate.format(new Date(`${cell.day}T00:00:00Z`));
  if (cell.xp === 0) return `${date}: no practice`;
  return `${date}: ${cell.xp} XP${cell.xp >= 10 ? "" : " (challenge not finished)"}`;
}

export function ActivityCalendar({
  days,
  today,
  streak,
  className,
}: {
  days: ActivityDay[];
  today: string;
  streak: StreakSummary;
  className?: string;
}) {
  const weeks = buildHeatmap(days, today, WEEKS);
  const cells = new Map(weeks.flatMap((w) => w.days.map((d) => [d.day, d] as const)));
  const [selected, setSelected] = useState<HeatCell | null>(null);
  const activeThisYear = days.filter((d) => d.xp > 0).length;

  return (
    <div className={className}>
      <dl className="grid grid-cols-3 gap-2 sm:gap-3">
        <Stat icon={<Flame size={16} aria-hidden />} label="Current streak" value={streak.current} unit="days" accent="#E8590C" />
        <Stat icon={<Trophy size={16} aria-hidden />} label="Best streak" value={streak.best} unit="days" accent="#A56518" />
        <Stat icon={<CalendarCheck size={16} aria-hidden />} label="Active days" value={activeThisYear} unit="this year" accent="#2546E8" />
      </dl>

      <figure className="mt-5">
        <div
          role="img"
          aria-label={`Practice calendar: active on ${activeThisYear} days in the last year. Current streak ${streak.current} days, best ${streak.best}.`}
          className="flex gap-[3px]"
          onClick={(event) => {
            const day = (event.target as HTMLElement).dataset.day;
            const cell = day ? cells.get(day) : undefined;
            if (cell && !cell.future) setSelected(cell);
          }}
        >
          <div className="mr-1 flex flex-col gap-[3px] pt-[18px] text-[10px] leading-[12px] text-[#8A8A84]" aria-hidden>
            {ROW_LABELS.map((label, i) => (
              <span key={i} className="h-3">
                {label}
              </span>
            ))}
          </div>
          {weeks.map((week, i) => (
            <div key={week.monday} className={cn("flex-col gap-[3px]", weekVisibility(i))} aria-hidden>
              <span className="h-[15px] whitespace-nowrap text-[10px] leading-[15px] text-[#8A8A84]">{week.monthLabel ?? ""}</span>
              {week.days.map((cell) => (
                <span
                  key={cell.day}
                  data-day={cell.day}
                  title={cell.future ? undefined : describe(cell)}
                  className={cn(
                    "h-3 w-3 rounded-[3px]",
                    cell.future ? "bg-transparent" : LEVEL_BG[cell.level],
                    cell.day === today && "ring-1 ring-[#191919] ring-offset-1",
                    selected?.day === cell.day && "ring-2 ring-[#E8590C] ring-offset-1"
                  )}
                />
              ))}
            </div>
          ))}
        </div>
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#686863]">
          <span aria-live="polite" className="min-h-[18px]">
            {selected ? describe(selected) : "Tap a square to see that day."}
          </span>
          <span className="inline-flex items-center gap-1" aria-hidden>
            Less
            {LEVEL_BG.map((bg) => (
              <span key={bg} className={cn("h-3 w-3 rounded-[3px]", bg)} />
            ))}
            More
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  unit,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  unit: string;
  accent: string;
}) {
  return (
    <div className="rounded-xl border border-[#EAEAE5] bg-white px-3 py-3 sm:px-4">
      <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#686863]">
        <span style={{ color: accent }}>{icon}</span>
        <span className="truncate">{label}</span>
      </dt>
      <dd className="mt-1 text-[22px] font-bold leading-none tabular-nums text-[#191919]">
        {value} <span className="text-[12px] font-semibold text-[#686863]">{unit}</span>
      </dd>
    </div>
  );
}
