import { z } from "zod";
import { reviewKey, parseReviewStates } from "@/lib/public/review-schedule";

/**
 * Browser-side helpers for the daily practice page (/today). The word and the
 * questions come from the server (lib/daily); this file keeps what anonymous
 * learners store locally (progress and streak), the flashcard reviews due, and
 * the import of that local streak after signing in.
 */

export const DAILY_PATH = "/today";

// ── Dates ──────────────────────────────────────────────────────────────────

const DAY_MS = 24 * 60 * 60 * 1000;
const KEY_RE = /^\d{4}-\d{2}-\d{2}$/;

/** The learner's local calendar day, e.g. "2026-12-09". */
export function dayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Whole days since 1970-01-01 for a day key; the same number in every timezone. */
export function dayNumber(key: string): number {
  return Math.floor(Date.parse(`${key}T00:00:00Z`) / DAY_MS);
}

export function previousDayKey(key: string): string {
  return new Date((dayNumber(key) - 1) * DAY_MS).toISOString().slice(0, 10);
}

export const CHALLENGE_SIZE = 5;

// ── Progress and streak ────────────────────────────────────────────────────

export const DAILY_STORAGE_KEY = "deutschpro:daily";
/** Fired on window when daily progress changes, so the header badge updates. */
export const DAILY_EVENT = "deutschpro:daily-change";

const dayEntrySchema = z.object({
  /** Correct answers in the day's challenge, once finished. */
  score: z.number().int().min(0).max(CHALLENGE_SIZE).optional(),
  word: z.boolean().optional(),
  review: z.boolean().optional(),
});
const progressSchema = z.object({
  v: z.literal(1),
  days: z.record(z.string().regex(KEY_RE), dayEntrySchema),
});

export type DayEntry = z.infer<typeof dayEntrySchema>;
export type DailyProgress = z.infer<typeof progressSchema>;

export const emptyProgress = (): DailyProgress => ({ v: 1, days: {} });

export function parseProgress(raw: string | null): DailyProgress {
  if (!raw) return emptyProgress();
  try {
    const parsed = progressSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

/** Keeps the last 400 days so storage stays small. */
export function updateDay(progress: DailyProgress, key: string, patch: DayEntry): DailyProgress {
  const days = { ...progress.days, [key]: { ...progress.days[key], ...patch } };
  const keys = Object.keys(days).sort();
  for (const old of keys.slice(0, Math.max(0, keys.length - 400))) delete days[old];
  return { v: 1, days };
}

/** A day counts for the streak once its challenge is finished. */
const counts = (entry: DayEntry | undefined) => entry?.score !== undefined;

/**
 * Days in a row with a finished challenge, ending today, or yesterday when
 * today isn't done yet (so the streak doesn't look lost before the learner
 * has had a chance to practise).
 */
export function currentStreak(progress: DailyProgress, today: string): number {
  let key = counts(progress.days[today]) ? today : previousDayKey(today);
  let streak = 0;
  while (counts(progress.days[key])) {
    streak++;
    key = previousDayKey(key);
  }
  return streak;
}

export function bestStreak(progress: DailyProgress): number {
  const done = Object.keys(progress.days)
    .filter((k) => counts(progress.days[k]))
    .map(dayNumber)
    .sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  for (let i = 0; i < done.length; i++) {
    run = i > 0 && done[i] === done[i - 1] + 1 ? run + 1 : 1;
    best = Math.max(best, run);
  }
  return best;
}

export const DAILY_STEPS = 3;

export function stepsDone(entry: DayEntry | undefined): number {
  return [entry?.word, counts(entry), entry?.review].filter(Boolean).length;
}

export function loadProgress(): DailyProgress {
  try {
    return parseProgress(window.localStorage.getItem(DAILY_STORAGE_KEY));
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress: DailyProgress): void {
  try {
    window.localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Private mode or full storage: progress just isn't kept.
  }
  window.dispatchEvent(new Event(DAILY_EVENT));
}

/** Finished days of the last `maxDays` days, to import once after signing in. */
export function localDaysForImport(progress: DailyProgress, today: string, maxDays = 60) {
  const oldest = dayNumber(today) - maxDays;
  return Object.entries(progress.days)
    .filter(([key, entry]) => entry.score !== undefined && dayNumber(key) >= oldest && dayNumber(key) <= dayNumber(today))
    .map(([day, entry]) => ({ day, score: entry.score ?? 0 }));
}

/** Marks this browser's progress as imported for an account, so it's sent only once. */
const IMPORTED_KEY = "deutschpro:daily-imported";

export function wasImportedFor(userId: string): boolean {
  try {
    return window.localStorage.getItem(IMPORTED_KEY) === userId;
  } catch {
    return false;
  }
}

export function markImportedFor(userId: string): void {
  try {
    window.localStorage.setItem(IMPORTED_KEY, userId);
  } catch {
    // Private mode: the server's one-time flag still prevents a second import.
  }
}

// ── Flashcard reviews due across all word lists ────────────────────────────

export interface DueList {
  /** The word list's path, which is also its review scope, e.g. "/vocabulary/nurse". */
  href: string;
  due: number;
}

const REVIEW_PREFIX = reviewKey("");

/** Lists with flashcards due for review, most due first. */
export function dueReviewLists(entries: [string, string | null][], now: number): DueList[] {
  const lists: DueList[] = [];
  for (const [key, raw] of entries) {
    if (!key.startsWith(REVIEW_PREFIX)) continue;
    const href = key.slice(REVIEW_PREFIX.length);
    if (!href.startsWith("/")) continue;
    const due = Object.values(parseReviewStates(raw)).filter((s) => s.due <= now).length;
    if (due > 0) lists.push({ href, due });
  }
  return lists.sort((a, b) => b.due - a.due);
}

export function loadDueReviewLists(now: number): DueList[] {
  try {
    const store = window.localStorage;
    const entries: [string, string | null][] = [];
    for (let i = 0; i < store.length; i++) {
      const key = store.key(i);
      if (key) entries.push([key, store.getItem(key)]);
    }
    return dueReviewLists(entries, now);
  } catch {
    return [];
  }
}

/** A readable name for a word list path, e.g. "/vocabulary/nurse" → "Nurse". */
export function listName(href: string): string {
  const slug = href.split("/").filter(Boolean).pop() ?? "";
  const words = slug.replace(/-/g, " ");
  return words ? words[0].toUpperCase() + words.slice(1) : "Vocabulary";
}

export function shareDailyText(score: number, streak: number, url: string): string {
  const fire = streak > 1 ? ` 🔥 ${streak}-day streak.` : "";
  return `I got ${score}/${CHALLENGE_SIZE} in today's WortSchicht German challenge.${fire} Try today's 5 questions, free: ${url}`;
}
