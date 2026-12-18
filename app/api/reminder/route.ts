import { SITE_URL } from "@/lib/public/site-url";
import {
  DEFAULT_REMINDER_TIME,
  dailyReminderIcs,
  localDateKey,
  parseReminderDate,
  parseReminderSection,
  parseReminderTime,
} from "@/lib/public/reminder";

/**
 * GET /api/reminder?time=08:00&date=20261219&section=grammar → a daily calendar event.
 * Nothing is stored: the file is built from the query values. `section` picks the page
 * the reminder opens (Today when it is missing or unknown).
 */
export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const time = parseReminderTime(searchParams.get("time")) ?? parseReminderTime(DEFAULT_REMINDER_TIME)!;
  const date = parseReminderDate(searchParams.get("date")) ?? localDateKey(new Date());
  const section = parseReminderSection(searchParams.get("section")) ?? "today";
  const body = dailyReminderIcs({ time, date, siteUrl: SITE_URL, section });
  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="wortschicht-daily-reminder.ics"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
