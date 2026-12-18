"use client";

import { useId, useState } from "react";
import { BellRing, CalendarPlus } from "lucide-react";
import { DAILY_PATH } from "@/lib/public/daily";
import { SITE_URL } from "@/lib/public/site-url";
import {
  DEFAULT_REMINDER_TIME,
  googleCalendarUrl,
  localDateKey,
  parseReminderTime,
  reminderIcsPath,
} from "@/lib/public/reminder";

/**
 * "Remind me every day": adds a repeating event to the learner's own calendar,
 * through Google Calendar or an .ics file (Apple Calendar, Outlook and others).
 */
export function StreakReminder() {
  const inputId = useId();
  const [time, setTime] = useState(DEFAULT_REMINDER_TIME);
  const parsed = parseReminderTime(time);

  // The date is read when the button is pressed, so it is the learner's own day.
  const openGoogle = () => {
    if (!parsed) return;
    const url = googleCalendarUrl({ time: parsed, date: localDateKey(new Date()), url: `${SITE_URL}${DAILY_PATH}` });
    window.open(url, "_blank", "noopener,noreferrer");
  };
  const openIcs = () => {
    if (!parsed) return;
    window.location.href = reminderIcsPath(time, localDateKey(new Date()));
  };

  const button =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-[14px] font-semibold transition-colors disabled:opacity-50";

  return (
    <section
      aria-labelledby={`${inputId}-title`}
      className="mt-6 rounded-2xl border border-[#EAEAE5] bg-white p-5 sm:p-6 shadow-[0_1px_2px_rgba(25,25,25,0.04)]"
    >
      <div className="flex items-start gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E6] text-[#E8590C]">
          <BellRing size={18} aria-hidden />
        </span>
        <div className="min-w-0">
          <h2 id={`${inputId}-title`} className="text-[17px] font-bold tracking-[-0.02em] text-[#191919]">
            Never lose your streak
          </h2>
          <p className="mt-0.5 text-[14px] text-[#4A4A46]">
            Get a reminder every day in your phone&apos;s calendar. It opens this page in one tap.
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
        <label htmlFor={inputId} className="flex flex-col gap-1 text-[13px] font-semibold text-[#4A4A46]">
          Remind me at
          <input
            id={inputId}
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="min-h-11 w-36 rounded-xl border border-[#D6D6CF] bg-white px-3 text-[16px] font-semibold text-[#191919]"
          />
        </label>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={openGoogle}
            disabled={!parsed}
            className={`${button} bg-[#2546E8] text-white hover:bg-[#1C3AD2]`}
          >
            <CalendarPlus size={16} aria-hidden /> Google Calendar
          </button>
          <button
            type="button"
            onClick={openIcs}
            disabled={!parsed}
            className={`${button} border border-[#EAEAE5] text-[#191919] hover:bg-[#F5F5F1]`}
          >
            <CalendarPlus size={16} aria-hidden /> iPhone / other calendar
          </button>
        </div>
      </div>

      <p className="mt-3 text-[12px] text-[#8A8A84]">
        The reminder lives in your own calendar. WortSchicht doesn&apos;t save your time or send you anything. Delete
        the event in your calendar to stop it.
      </p>
    </section>
  );
}
