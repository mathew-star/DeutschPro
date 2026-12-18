import { DAILY_PATH } from "@/lib/public/daily";
import { SITE_URL } from "@/lib/public/site-url";
import {
  DEFAULT_REMINDER_TIME,
  dailyReminderIcs,
  localDateKey,
  parseReminderDate,
  parseReminderTime,
} from "@/lib/public/reminder";

/**
 * GET /api/reminder?time=08:00&date=20261219 → a daily calendar event for the streak.
 * Nothing is stored: the file is built from the two query values.
 */
export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const time = parseReminderTime(searchParams.get("time")) ?? parseReminderTime(DEFAULT_REMINDER_TIME)!;
  const date = parseReminderDate(searchParams.get("date")) ?? localDateKey(new Date());
  const body = dailyReminderIcs({ time, date, url: `${SITE_URL}${DAILY_PATH}` });
  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="wortschicht-daily-reminder.ics"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
