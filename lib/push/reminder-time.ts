import { REMINDER_MINUTE_MAX, REMINDER_MINUTE_MIN } from "@/lib/push/schemas";

/** Reminder times as minutes after midnight, shown in 24-hour German style. */

export interface ReminderPreset {
  minute: number;
  label: string;
}

export const REMINDER_PRESETS: readonly ReminderPreset[] = [
  { minute: 7 * 60, label: "Before work" },
  { minute: 12 * 60 + 30, label: "Lunch break" },
  { minute: 18 * 60, label: "After work" },
  { minute: 20 * 60 + 30, label: "Evening" },
];

export function clampReminderMinute(minute: number): number {
  return Math.min(REMINDER_MINUTE_MAX, Math.max(REMINDER_MINUTE_MIN, Math.round(minute)));
}

/** 1140 → "19:00". */
export function formatReminderMinute(minute: number): string {
  const h = Math.floor(minute / 60);
  const m = minute % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** "19:00" (an <input type="time"> value) → 1140, or null when it isn't a time. */
export function parseReminderTime(value: string): number | null {
  const match = /^(\d{2}):(\d{2})/.exec(value);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h > 23 || m > 59) return null;
  return h * 60 + m;
}

/**
 * The learner just practised, so the same time tomorrow is when they have time:
 * the current local time rounded up to the next half hour, inside reminder hours.
 */
export function suggestReminderMinute(now: Date): number {
  const minutes = now.getHours() * 60 + now.getMinutes();
  return clampReminderMinute(Math.ceil(minutes / 30) * 30);
}
