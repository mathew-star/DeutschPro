import { addDays } from "@/lib/daily/day";
import { DAILY_PATH } from "@/lib/public/daily";
import { DAILY_FOR_IDLE_DAYS, idleDays } from "@/lib/push/schedule";

/**
 * The text of a daily reminder. Pure: everything it needs comes in.
 * Copy stays short: Android shows about two lines of body text.
 */

export interface ReminderContext {
  day: string;
  lastPracticeDay: string | null;
  engagedDay: string;
  streak: number;
  dueCount: number;
  word: { article: string; noun: string; en: string } | null;
}

export interface ReminderMessage {
  title: string;
  body: string;
  /** Same-origin path; the service worker refuses anything else. */
  url: string;
  /** A newer daily reminder replaces an unread older one. */
  tag: string;
}

export const REMINDER_URL = `${DAILY_PATH}?src=push`;
const MAX_BODY = 160;
/** A streak this long is worth naming; shorter ones read as pressure, not progress. */
const STREAK_WORTH_NAMING = 3;

const words = (n: number) => (n === 1 ? "1 word" : `${n} words`);

function clip(text: string): string {
  return text.length <= MAX_BODY ? text : `${text.slice(0, MAX_BODY - 1).trimEnd()}…`;
}

export function composeReminder(ctx: ReminderContext): ReminderMessage {
  const label = ctx.word ? `${ctx.word.article} ${ctx.word.noun}` : null;
  const wordLine = ctx.word && label ? `Today's word: ${label} (${ctx.word.en}).` : "A new word is waiting.";
  const reviews = ctx.dueCount > 0 ? ` ${words(ctx.dueCount)} to review.` : "";
  const streakAlive = ctx.streak > 0 && ctx.lastPracticeDay === addDays(ctx.day, -1);
  const base = { url: REMINDER_URL, tag: "daily-reminder" };

  if (idleDays(ctx.day, ctx.engagedDay, ctx.lastPracticeDay) > DAILY_FOR_IDLE_DAYS) {
    return { ...base, title: "Your German is waiting", body: clip(`${wordLine} Two minutes gets you back in.`) };
  }

  if (streakAlive && ctx.streak >= STREAK_WORTH_NAMING) {
    return {
      ...base,
      title: `🔥 Keep your ${ctx.streak}-day streak`,
      body: clip(`${wordLine} Five quick questions, about 2 minutes.${reviews}`),
    };
  }

  if (ctx.word && label) {
    return {
      ...base,
      title: label,
      body: clip(`${ctx.word.en} · Your 5 questions for today are ready (2 min).${reviews}`),
    };
  }

  return {
    ...base,
    title: "Your daily German is ready",
    body: clip(`A new word and five quick questions, about 2 minutes.${reviews}`),
  };
}
