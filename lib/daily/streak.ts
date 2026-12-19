import { addDays, dayNumber, dayRange, mondayOf } from "@/lib/daily/day";
import type { ActivityDay, StreakSummary } from "@/lib/daily/schemas";

/**
 * Streaks and the activity calendar, from the days a learner finished the
 * daily challenge. Pure: the caller passes "today" in the learner's timezone.
 */

/**
 * Days in a row with a finished challenge, ending today, or ending yesterday
 * while today isn't done yet (the streak isn't lost before the day is over).
 */
export function summarizeStreak(doneDays: readonly string[], today: string): StreakSummary {
  const todayN = dayNumber(today);
  const done = new Set<number>();
  for (const day of doneDays) {
    const n = dayNumber(day);
    // A day after "today" can exist when the learner's timezone moved west; ignore it.
    if (Number.isFinite(n) && n <= todayN) done.add(n);
  }

  const todayDone = done.has(todayN);
  let current = 0;
  for (let n = todayDone ? todayN : todayN - 1; done.has(n); n--) current++;

  const sorted = [...done].sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  for (let i = 0; i < sorted.length; i++) {
    run = i > 0 && sorted[i] === sorted[i - 1] + 1 ? run + 1 : 1;
    best = Math.max(best, run);
  }

  return { current, best, activeDays: done.size, todayDone };
}

/** Calendar intensity 0–4. A finished challenge alone is at least level 2. */
export function heatLevel(xp: number): 0 | 1 | 2 | 3 | 4 {
  if (xp >= 30) return 4;
  if (xp >= 20) return 3;
  if (xp >= 10) return 2;
  if (xp > 0) return 1;
  return 0;
}

export interface HeatCell {
  day: string;
  xp: number;
  level: 0 | 1 | 2 | 3 | 4;
  future: boolean;
}

export interface HeatWeek {
  monday: string;
  /** Set on the first week that starts in a new month, e.g. "Mar". */
  monthLabel: string | null;
  days: HeatCell[];
}

const monthShort = new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" });

/** `weeks` Monday-first columns ending with the week that contains `today`, oldest first. */
export function buildHeatmap(entries: readonly ActivityDay[], today: string, weeks: number): HeatWeek[] {
  const xpByDay = new Map(entries.map((e) => [e.day, e.xp]));
  const todayN = dayNumber(today);
  const firstMonday = addDays(mondayOf(today), -7 * (weeks - 1));

  const out: HeatWeek[] = [];
  let lastMonth = -1;
  for (let w = 0; w < weeks; w++) {
    const monday = addDays(firstMonday, 7 * w);
    const days = dayRange(monday, addDays(monday, 6)).map((day): HeatCell => {
      const xp = xpByDay.get(day) ?? 0;
      return { day, xp, level: heatLevel(xp), future: dayNumber(day) > todayN };
    });
    // Label the week in which a month's first day falls (or the first column).
    const month = new Date(`${days[6].day}T00:00:00Z`).getUTCMonth();
    const startsMonth = days.some((d) => d.day.endsWith("-01")) || w === 0;
    const monthLabel = startsMonth && month !== lastMonth ? monthShort.format(new Date(`${days[6].day}T00:00:00Z`)) : null;
    if (monthLabel) lastMonth = month;
    out.push({ monday, monthLabel, days });
  }
  return out;
}

/** The current Monday–Sunday week with done/future flags, for the strip on /today. */
export function currentWeek(doneDays: readonly string[], today: string) {
  const done = new Set(doneDays);
  const todayN = dayNumber(today);
  return dayRange(mondayOf(today), addDays(mondayOf(today), 6)).map((day) => ({
    day,
    done: done.has(day),
    future: dayNumber(day) > todayN,
  }));
}
