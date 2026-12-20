"use client";

import { useState } from "react";
import { Flame, Trophy, CalendarCheck } from "lucide-react";
import { buildHeatmap, type HeatCell } from "@/lib/daily/streak";
import type { ActivityDay, StreakSummary } from "@/lib/daily/schemas";
import { cn } from "@/lib/utils";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase } from "@/lib/public/phrases";
import { longDate as siteLongDate, monthShort } from "@/lib/public/date-names";
import type { SiteLang } from "@/lib/public/site-langs";

/**
 * GitHub-style practice calendar: Monday-first columns, newest on the right.
 * Phones show the last 16 weeks, tablets 26 and desktops the full year. The
 * squares shrink to fit the width (up to 16px), so the grid never scrolls
 * sideways, even at 320px. Tapping a square names the day below the grid.
 */

const WEEKS = 53;
const LEVEL_BG = ["bg-[#EEEEE9]", "bg-[#C9D2FA]", "bg-[#8EA0F3]", "bg-[#5571EE]", "bg-[#2546E8]"] as const;
const ROW_LABELS = ["Mon", "", "Wed", "", "Fri", "", ""] as const;

/** Which breakpoint first shows week `i` of 53 (0 = oldest). Must match `--weeks` below. */
function weekVisibility(i: number): string {
  if (i >= WEEKS - 16) return "contents";
  if (i >= WEEKS - 26) return "hidden sm:contents";
  return "hidden lg:contents";
}

const longDate = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

function describe(cell: HeatCell, lang: SiteLang): string {
  const date = lang === "en" ? longDate.format(new Date(`${cell.day}T00:00:00Z`)) : siteLongDate(cell.day, lang);
  if (cell.xp === 0) return phrase("{date}: no practice", lang, { date });
  return phrase(cell.xp >= 10 ? "{date}: {xp} XP" : "{date}: {xp} XP (challenge not finished)", lang, { date, xp: cell.xp });
}

/** The week's month label in the learner's language (the label marks the month of its Sunday). */
function monthLabel(week: { monthLabel: string | null; days: { day: string }[] }, lang: SiteLang): string {
  if (!week.monthLabel) return "";
  if (lang === "en") return week.monthLabel;
  const sunday = week.days[6]?.day ?? week.days[0].day;
  return monthShort(new Date(`${sunday}T00:00:00Z`).getUTCMonth(), lang);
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
  const lang = useSiteLang();

  return (
    <div className={className} lang={lang === "en" ? undefined : lang}>
      <dl className="grid grid-cols-3 gap-2 sm:gap-3">
        <Stat icon={<Flame size={16} aria-hidden />} label={phrase("Current streak", lang)} value={streak.current} unit={phrase("days", lang)} accent="#E8590C" />
        <Stat icon={<Trophy size={16} aria-hidden />} label={phrase("Best streak", lang)} value={streak.best} unit={phrase("days", lang)} accent="#A56518" />
        <Stat icon={<CalendarCheck size={16} aria-hidden />} label={phrase("Active days", lang)} value={activeThisYear} unit={phrase("this year", lang)} accent="#2546E8" />
      </dl>

      <figure className="mt-5">
        <div
          role="img"
          aria-label={phrase(
            "Practice calendar: active on {active} days in the last year. Current streak {current} days, best {best}.",
            lang,
            { active: activeThisYear, current: streak.current, best: streak.best }
          )}
          // One column per visible week, filled top to bottom: a month row, then Monday to Sunday.
          className="grid grid-flow-col gap-[3px] [--weeks:16] [grid-template-columns:auto_repeat(var(--weeks),minmax(0,16px))] [grid-template-rows:15px_repeat(7,auto)] sm:[--weeks:26] lg:[--weeks:53]"
          onClick={(event) => {
            const day = (event.target as HTMLElement).dataset.day;
            const cell = day ? cells.get(day) : undefined;
            if (cell && !cell.future) setSelected(cell);
          }}
        >
          <span aria-hidden />
          {ROW_LABELS.map((label, i) => (
            <span key={i} className="self-center pr-1 text-[10px] leading-none text-[#8A8A84]" aria-hidden>
              {label ? phrase(label, lang) : ""}
            </span>
          ))}
          {weeks.map((week, i) => (
            <div key={week.monday} className={weekVisibility(i)} aria-hidden>
              <span className="h-[15px] whitespace-nowrap text-[10px] leading-[15px] text-[#8A8A84]">{monthLabel(week, lang)}</span>
              {week.days.map((cell) => (
                <span
                  key={cell.day}
                  data-day={cell.day}
                  title={cell.future ? undefined : describe(cell, lang)}
                  className={cn(
                    "aspect-square w-full rounded-[3px]",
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
            {selected ? describe(selected, lang) : phrase("Tap a square to see that day.", lang)}
          </span>
          <span className="inline-flex items-center gap-1" aria-hidden>
            {phrase("Less", lang)}
            {LEVEL_BG.map((bg) => (
              <span key={bg} className={cn("h-3 w-3 rounded-[3px]", bg)} />
            ))}
            {phrase("More", lang)}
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
    <div className="min-w-0 rounded-xl border border-[#EAEAE5] bg-white px-2.5 py-3 sm:px-4">
      <dt className="flex flex-col gap-1 text-[11px] font-semibold uppercase leading-tight tracking-[0.04em] text-[#686863] min-[400px]:flex-row min-[400px]:items-start min-[400px]:gap-1.5">
        <span className="shrink-0" style={{ color: accent }}>
          {icon}
        </span>
        <span className="min-w-0">{label}</span>
      </dt>
      <dd className="mt-1.5 text-[22px] font-bold leading-none tabular-nums text-[#191919]">
        {value}{" "}
        {/* Own line on narrow phones, so three tiles fit at 320px. */}
        <span className="mt-0.5 block text-[12px] font-semibold text-[#686863] min-[400px]:mt-0 min-[400px]:inline">{unit}</span>
      </dd>
    </div>
  );
}
