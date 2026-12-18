/**
 * Daily streak reminder for the learner's own calendar: an .ics event that repeats every day,
 * or the same event as a Google Calendar link. Nothing is stored on our side.
 *
 * Times are "floating" (no time zone), so 08:00 means 08:00 wherever the learner's phone is.
 */

export const REMINDER_PATH = "/api/reminder";
export const DEFAULT_REMINDER_TIME = "08:00";

const TITLE = "🔥 WortSchicht: 5 minutes of German";
const MINUTES = 10;

/** "HH:MM" (24 h) → [hour, minute], or null when it isn't a valid time. */
export function parseReminderTime(value: string | null | undefined): [number, number] | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(value?.trim() ?? "");
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  return h <= 23 && min <= 59 ? [h, min] : null;
}

/** "YYYYMMDD" → the same string, or null when it isn't a real date. */
export function parseReminderDate(value: string | null | undefined): string | null {
  const m = /^(\d{4})(\d{2})(\d{2})$/.exec(value?.trim() ?? "");
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d ? m[0] : null;
}

/** The learner's local date as "YYYYMMDD". */
export function localDateKey(now: Date): string {
  return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
}

const pad = (n: number) => String(n).padStart(2, "0");

function stamp(date: string, hour: number, minute: number): string {
  return `${date}T${pad(hour)}${pad(minute)}00`;
}

function utcStamp(now: Date): string {
  return now
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

function escapeText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/[,;]/g, (c) => `\\${c}`);
}

/** Folds a content line at 75 bytes, as RFC 5545 asks, without splitting a character. */
function fold(line: string): string {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let current = "";
  let bytes = 0;
  for (const ch of line) {
    const size = encoder.encode(ch).length;
    const limit = parts.length === 0 ? 75 : 74;
    if (bytes + size > limit) {
      parts.push(current);
      current = "";
      bytes = 0;
    }
    current += ch;
    bytes += size;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

/** An iCalendar file with one event that repeats every day at the given time. */
export function dailyReminderIcs({
  time,
  date,
  url,
  now = new Date(),
}: {
  time: [number, number];
  /** First day, "YYYYMMDD" in the learner's time zone. */
  date: string;
  /** The page the reminder links to. */
  url: string;
  now?: Date;
}): string {
  const [hour, minute] = time;
  const description = `Keep your streak going: today's word and 5 quick questions.\n${url}`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//WortSchicht//Daily reminder//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    // One UID per time: adding the same reminder again updates it instead of doubling it.
    `UID:daily-reminder-${pad(hour)}${pad(minute)}@wortschicht.com`,
    `DTSTAMP:${utcStamp(now)}`,
    `DTSTART:${stamp(date, hour, minute)}`,
    `DURATION:PT${MINUTES}M`,
    "RRULE:FREQ=DAILY",
    `SUMMARY:${escapeText(TITLE)}`,
    `DESCRIPTION:${escapeText(description)}`,
    `URL:${url}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeText("Time for your German streak 🔥")}`,
    "TRIGGER:PT0M",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

/** The same daily event as a Google Calendar "add event" link. */
export function googleCalendarUrl({ time, date, url }: { time: [number, number]; date: string; url: string }): string {
  const [hour, minute] = time;
  const endMinutes = hour * 60 + minute + MINUTES;
  // Ends the same day: at 23:55 the event is shortened rather than crossing midnight.
  const end = Math.min(endMinutes, 23 * 60 + 59);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: TITLE,
    dates: `${stamp(date, hour, minute)}/${stamp(date, Math.floor(end / 60), end % 60)}`,
    details: `Keep your streak going: today's word and 5 quick questions.\n${url}`,
    recur: "RRULE:FREQ=DAILY",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Link to the .ics file for this time and first day. */
export function reminderIcsPath(time: string, date: string): string {
  return `${REMINDER_PATH}?${new URLSearchParams({ time, date }).toString()}`;
}
