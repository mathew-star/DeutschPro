import { addDays, dayNumber, DEFAULT_TIME_ZONE, isValidTimeZone, localDay } from "@/lib/daily/day";
import { REMINDER_MINUTE_MAX, REMINDER_MINUTE_MIN } from "@/lib/push/schemas";

/**
 * When a device's next daily reminder goes out. Pure: pass `now` in.
 *
 * One reminder per local day at the learner's chosen time, skipped on days
 * they already practised. After a week without practice or a visit we drop to
 * one reminder a week, and after a month we stop: silence beats nagging. A
 * visit to /today or a settings change starts the daily rhythm again.
 */

export const DAILY_FOR_IDLE_DAYS = 7;
export const STOP_AFTER_IDLE_DAYS = 30;
/** A reminder this late (cron outage) is dropped instead of arriving at an odd hour. */
export const STALE_AFTER_MS = 2 * 60 * 60 * 1000;
/** A late retry may still go out this long after the latest reminder time. */
const QUIET_GRACE_MINUTES = 30;
/** How far ahead to look; weekly mode needs at most 7 days. */
const LOOKAHEAD_DAYS = 10;

export interface ScheduleInput {
  timeZone: string;
  reminderMinute: number;
  lastPracticeDay: string | null;
  engagedDay: string;
  lastSentDay: string | null;
}

const later = (a: string, b: string | null) => (b !== null && dayNumber(b) > dayNumber(a) ? b : a);

/** Days since the learner last practised or visited, as seen on `day`. */
export function idleDays(day: string, engagedDay: string, lastPracticeDay: string | null): number {
  return dayNumber(day) - dayNumber(later(engagedDay, lastPracticeDay));
}

const wallFormatters = new Map<string, Intl.DateTimeFormat>();

function wallFormatter(timeZone: string): Intl.DateTimeFormat {
  const cached = wallFormatters.get(timeZone);
  if (cached) return cached;
  const f = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  wallFormatters.set(timeZone, f);
  return f;
}

/** The zone's UTC offset at `instant`, in ms (Berlin in winter: +3 600 000). */
function offsetAt(instant: number, timeZone: string): number {
  const parts = Object.fromEntries(wallFormatter(timeZone).formatToParts(new Date(instant)).map((p) => [p.type, p.value]));
  const wall = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour),
    Number(parts.minute),
    Number(parts.second)
  );
  return wall - Math.floor(instant / 1000) * 1000;
}

/**
 * The instant when the wall clock in `timeZone` shows `minute` on `day`.
 * Two passes settle the offset across a DST switch.
 */
export function zonedTime(day: string, minute: number, timeZone: string): Date {
  const zone = isValidTimeZone(timeZone) ? timeZone : DEFAULT_TIME_ZONE;
  const wall = Date.parse(`${day}T00:00:00Z`) + minute * 60_000;
  let instant = wall - offsetAt(wall, zone);
  const corrected = wall - offsetAt(instant, zone);
  if (corrected !== instant) instant = corrected;
  return new Date(instant);
}

/** Minutes after local midnight at `instant` in `timeZone`. */
export function localMinute(instant: Date, timeZone: string): number {
  const zone = isValidTimeZone(timeZone) ? timeZone : DEFAULT_TIME_ZONE;
  const parts = Object.fromEntries(wallFormatter(zone).formatToParts(instant).map((p) => [p.type, p.value]));
  return Number(parts.hour) * 60 + Number(parts.minute);
}

export function nextSendAt(input: ScheduleInput, now: Date): Date | null {
  const today = localDay(now, input.timeZone);
  for (let i = 0; i <= LOOKAHEAD_DAYS; i++) {
    const day = addDays(today, i);
    if (day === input.lastPracticeDay || day === input.lastSentDay) continue;
    const idle = idleDays(day, input.engagedDay, input.lastPracticeDay);
    if (idle > STOP_AFTER_IDLE_DAYS) return null;
    if (idle > DAILY_FOR_IDLE_DAYS && idle % 7 !== 0) continue;
    const at = zonedTime(day, input.reminderMinute, input.timeZone);
    if (at.getTime() > now.getTime()) return at;
  }
  return null;
}

export type DeliveryDecision =
  | { send: true }
  | { send: false; reason: "already-sent" | "practised" | "stale" | "quiet-hours" };

/**
 * Final check when a claimed reminder is about to go out. The quiet-hours
 * guard is the second line of defence: whatever went wrong upstream (an
 * outage, retries, a bad clock), nobody gets a reminder at night.
 */
export function decideDelivery(
  input: { targetDay: string; timeZone: string; lastSentDay: string | null; lastPracticeDay: string | null; scheduledAt: Date },
  practisedOnAccount: boolean,
  now: Date
): DeliveryDecision {
  if (input.lastSentDay === input.targetDay) return { send: false, reason: "already-sent" };
  if (input.lastPracticeDay === input.targetDay || practisedOnAccount) return { send: false, reason: "practised" };
  if (now.getTime() - input.scheduledAt.getTime() > STALE_AFTER_MS) return { send: false, reason: "stale" };
  if (localDay(now, input.timeZone) !== input.targetDay) return { send: false, reason: "stale" };
  const minute = localMinute(now, input.timeZone);
  if (minute < REMINDER_MINUTE_MIN || minute > REMINDER_MINUTE_MAX + QUIET_GRACE_MINUTES) {
    return { send: false, reason: "quiet-hours" };
  }
  return { send: true };
}
