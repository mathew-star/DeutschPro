/**
 * Calendar days for daily practice. A "day key" is "YYYY-MM-DD" in the
 * learner's own timezone; the server works it out from the browser's IANA
 * zone, so a nurse finishing a shift at 00:30 in Berlin or Kochi gets the day
 * they expect. Pure functions: pass `now` in.
 */

const DAY_MS = 24 * 60 * 60 * 1000;
export const DEFAULT_TIME_ZONE = "Europe/Berlin";

const formatters = new Map<string, Intl.DateTimeFormat>();

function formatterFor(timeZone: string): Intl.DateTimeFormat | null {
  const cached = formatters.get(timeZone);
  if (cached) return cached;
  try {
    const f = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
    formatters.set(timeZone, f);
    return f;
  } catch {
    return null;
  }
}

export function isValidTimeZone(timeZone: string): boolean {
  return formatterFor(timeZone) !== null;
}

/** The calendar day at `now` in `timeZone`; unknown zones fall back to Berlin. */
export function localDay(now: Date, timeZone: string): string {
  const f = formatterFor(timeZone) ?? formatterFor(DEFAULT_TIME_ZONE);
  if (!f) throw new Error("Intl has no Europe/Berlin zone");
  const parts = Object.fromEntries(f.formatToParts(now).map((p) => [p.type, p.value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

/** Whole days since 1970-01-01; the same number in every timezone. */
export function dayNumber(key: string): number {
  return Math.floor(Date.parse(`${key}T00:00:00Z`) / DAY_MS);
}

export function dayFromNumber(n: number): string {
  return new Date(n * DAY_MS).toISOString().slice(0, 10);
}

export function addDays(key: string, days: number): string {
  return dayFromNumber(dayNumber(key) + days);
}

/** 0 = Monday … 6 = Sunday (German weeks start on Monday). */
export function weekdayIndex(key: string): number {
  return (new Date(`${key}T00:00:00Z`).getUTCDay() + 6) % 7;
}

export function mondayOf(key: string): string {
  return addDays(key, -weekdayIndex(key));
}

/** Every day from `from` to `to`, inclusive. */
export function dayRange(from: string, to: string): string[] {
  const out: string[] = [];
  for (let n = dayNumber(from); n <= dayNumber(to); n++) out.push(dayFromNumber(n));
  return out;
}
