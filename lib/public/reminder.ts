/**
 * Daily streak reminder for the learner's own calendar: an .ics event that repeats every day,
 * or the same event as a Google Calendar link. Nothing is stored on our side.
 *
 * Times are "floating" (no time zone), so 08:00 means 08:00 wherever the learner's phone is.
 */

export const REMINDER_PATH = "/api/reminder";
export const DEFAULT_REMINDER_TIME = "08:00";

const MINUTES = 10;

export interface ReminderTarget {
  /** Shown in the "Reminder opens" list. */
  label: string;
  path: string;
  /** Calendar event title. */
  title: string;
  /** First line of the event's notes. */
  detail: string;
}

/** What a reminder can open. Every learning section has one; Today is the default. */
export const REMINDER_SECTIONS = {
  today: {
    label: "Today: word + 5 questions",
    path: "/today",
    title: "🔥 WortSchicht: 5 minutes of German",
    detail: "Keep your streak going: today's word and 5 quick questions.",
  },
  vocabulary: {
    label: "Vocabulary review",
    path: "/vocabulary",
    title: "📚 WortSchicht: review your words",
    detail: "Review the words you're learning before you forget them.",
  },
  grammar: {
    label: "Grammar",
    path: "/grammar",
    title: "✏️ WortSchicht: one grammar topic",
    detail: "Read one short grammar topic and answer its 5 questions.",
  },
  test: {
    label: "Practice tests for your job",
    path: "/test",
    title: "📝 WortSchicht: a practice test",
    detail: "Take a short practice test for your job.",
  },
  exam: {
    label: "B1 mock exam",
    path: "/exam",
    title: "🎓 WortSchicht: B1 exam practice",
    detail: "Practise one part of the B1 mock exam.",
  },
  reading: {
    label: "Reading stories",
    path: "/reading",
    title: "📖 WortSchicht: read a workplace story",
    detail: "Read one short story from your workplace.",
  },
  listening: {
    label: "Listening stories",
    path: "/listening",
    title: "🎧 WortSchicht: listen to a workplace story",
    detail: "Listen to one short story from your workplace.",
  },
  challenge: {
    label: "Say-it challenge",
    path: "/challenge",
    title: "🎤 WortSchicht: say-it challenge",
    detail: "Say one long German word out loud and get your score.",
  },
} satisfies Record<string, ReminderTarget>;

export type ReminderSection = keyof typeof REMINDER_SECTIONS;

export const REMINDER_SECTION_KEYS = Object.keys(REMINDER_SECTIONS) as ReminderSection[];

/** A section key from a query value, or null when it isn't one. */
export function parseReminderSection(value: string | null | undefined): ReminderSection | null {
  return value && Object.hasOwn(REMINDER_SECTIONS, value) ? (value as ReminderSection) : null;
}

function eventText(section: ReminderSection, siteUrl: string) {
  const t = REMINDER_SECTIONS[section];
  const url = `${siteUrl}${t.path}`;
  return { title: t.title, url, description: `${t.detail}\n${url}` };
}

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
  siteUrl,
  section = "today",
  now = new Date(),
}: {
  time: [number, number];
  /** First day, "YYYYMMDD" in the learner's time zone. */
  date: string;
  /** The site's origin, e.g. https://www.wortschicht.com. */
  siteUrl: string;
  /** What the reminder opens. */
  section?: ReminderSection;
  now?: Date;
}): string {
  const [hour, minute] = time;
  const { title, url, description } = eventText(section, siteUrl);
  // The first (Today-only) reminders used daily-reminder-HHMM; keep it so they still update.
  const uid =
    section === "today"
      ? `daily-reminder-${pad(hour)}${pad(minute)}`
      : `daily-reminder-${section}-${pad(hour)}${pad(minute)}`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//WortSchicht//Daily reminder//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    // One UID per section and time: adding the same reminder again updates it instead of doubling it.
    `UID:${uid}@wortschicht.com`,
    `DTSTAMP:${utcStamp(now)}`,
    `DTSTART:${stamp(date, hour, minute)}`,
    `DURATION:PT${MINUTES}M`,
    "RRULE:FREQ=DAILY",
    `SUMMARY:${escapeText(title)}`,
    `DESCRIPTION:${escapeText(description)}`,
    `URL:${url}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeText(section === "today" ? "Time for your German streak 🔥" : title)}`,
    "TRIGGER:PT0M",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

/** The same daily event as a Google Calendar "add event" link. */
export function googleCalendarUrl({
  time,
  date,
  siteUrl,
  section = "today",
}: {
  time: [number, number];
  date: string;
  siteUrl: string;
  section?: ReminderSection;
}): string {
  const [hour, minute] = time;
  const { title, description } = eventText(section, siteUrl);
  const endMinutes = hour * 60 + minute + MINUTES;
  // Ends the same day: at 23:55 the event is shortened rather than crossing midnight.
  const end = Math.min(endMinutes, 23 * 60 + 59);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${stamp(date, hour, minute)}/${stamp(date, Math.floor(end / 60), end % 60)}`,
    details: description,
    recur: "RRULE:FREQ=DAILY",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Link to the .ics file for this time, first day and section. */
export function reminderIcsPath(time: string, date: string, section: ReminderSection = "today"): string {
  const params = new URLSearchParams({ time, date });
  if (section !== "today") params.set("section", section);
  return `${REMINDER_PATH}?${params.toString()}`;
}
