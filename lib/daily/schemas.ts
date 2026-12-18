import { z } from "zod";

/**
 * Shapes shared by the daily-practice server and client. Snapshots are what a
 * daily set stores in `daily_sets` (answers included); the client only ever
 * receives the `*View` types, plus an answer after the learner commits.
 */

export const ARTICLES = ["der", "die", "das"] as const;
export type Article = (typeof ARTICLES)[number];

export const DAY_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;
export const dayKeySchema = z.string().regex(DAY_KEY_RE);

/** The five questions of a day; the composer may return fewer only if every pool is empty. */
export const DAILY_SET_SIZE = 5;

export const learnMoreSchema = z.object({ label: z.string(), href: z.string().startsWith("/") });

export const dailyWordSnapshotSchema = z.object({
  vocabItemId: z.uuid(),
  article: z.enum(ARTICLES),
  noun: z.string().min(1),
  en: z.string(),
  sentenceDe: z.string(),
  sentenceEn: z.string(),
  ipa: z.string().nullable(),
});
export type DailyWordSnapshot = z.infer<typeof dailyWordSnapshotSchema>;

export const dailyQuestionKinds = ["article", "meaning", "grammar", "authored"] as const;
export type DailyQuestionKind = (typeof dailyQuestionKinds)[number];

export const dailyQuestionSnapshotSchema = z.object({
  key: z.string(),
  kind: z.enum(dailyQuestionKinds),
  /** Label shown above the prompt, e.g. "der, die or das?". */
  label: z.string(),
  prompt: z.string(),
  hint: z.string().nullable(),
  /** German prompts get `lang="de"` for screen readers and speech. */
  promptIsGerman: z.boolean(),
  options: z.array(z.string()).min(2).max(4),
  correctIndex: z.number().int().min(0).max(3),
  explanation: z.string(),
  learnMore: learnMoreSchema.nullable(),
});
export type DailyQuestionSnapshot = z.infer<typeof dailyQuestionSnapshotSchema>;
export const dailyQuestionsSnapshotSchema = z.array(dailyQuestionSnapshotSchema);

// ── Request bodies ──────────────────────────────────────────────────────────

/** IANA zone names only (e.g. "Europe/Berlin", "Asia/Kolkata"); checked again with Intl. */
export const timeZoneSchema = z
  .string()
  .max(64)
  .regex(/^[A-Za-z][A-Za-z0-9_+\-/]*$/);

export const answerRequestSchema = z.object({
  setId: z.uuid(),
  position: z.number().int().min(0).max(DAILY_SET_SIZE - 1),
  choice: z.number().int().min(0).max(3),
  tz: timeZoneSchema,
});
export type AnswerRequest = z.infer<typeof answerRequestSchema>;

export const dailySteps = ["word", "review"] as const;
export type DailyStep = (typeof dailySteps)[number];

export const stepRequestSchema = z.object({
  step: z.enum(dailySteps),
  tz: timeZoneSchema,
});

/** Days older than this aren't imported from a browser. */
export const IMPORT_MAX_DAYS = 60;

export const importRequestSchema = z.object({
  tz: timeZoneSchema,
  days: z
    .array(z.object({ day: dayKeySchema, score: z.number().int().min(0).max(DAILY_SET_SIZE) }))
    .max(IMPORT_MAX_DAYS + 1),
});
export type ImportRequest = z.infer<typeof importRequestSchema>;

// ── Responses ───────────────────────────────────────────────────────────────

export interface DailyQuestionView {
  kind: DailyQuestionKind;
  label: string;
  prompt: string;
  hint: string | null;
  promptIsGerman: boolean;
  options: string[];
}

export interface DailySetView {
  id: string;
  day: string;
  /** Null for the General set. */
  profession: { id: string; name: string; slug: string } | null;
  word: DailyWordSnapshot | null;
  questions: DailyQuestionView[];
}

export interface AnswerFeedback {
  correct: boolean;
  correctIndex: number;
  explanation: string;
  learnMore: { label: string; href: string } | null;
}

export interface AnsweredQuestion extends AnswerFeedback {
  choice: number;
}

export interface StreakSummary {
  current: number;
  best: number;
  activeDays: number;
  /** Today's challenge is finished, so the streak is safe for today. */
  todayDone: boolean;
}

export interface DailyMeView {
  professionId: string | null;
  streak: StreakSummary;
  /** Monday-first, the current week (7 entries). */
  week: { day: string; done: boolean; future: boolean }[];
  answers: (AnsweredQuestion | null)[];
  score: number | null;
  wordLearned: boolean;
  reviewed: boolean;
  /** False until the browser's local streak has been imported once. */
  imported: boolean;
}

export interface DailyTodayResponse {
  day: string;
  set: DailySetView;
  me: DailyMeView | null;
}

export interface AnswerResponse {
  feedback: AnswerFeedback;
  /** Set when this answer finished the challenge for a signed-in learner. */
  completed: { score: number; total: number; streak: StreakSummary } | null;
}

export interface ActivityDay {
  day: string;
  xp: number;
}

export interface DailyActivityResponse {
  today: string;
  streak: StreakSummary;
  days: ActivityDay[];
}
