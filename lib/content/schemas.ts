import { z } from "zod";

/**
 * Shapes of the jsonb columns in db/schema/content.ts. Validated on every
 * write (admin, seed) and on read, so a bad row fails loudly in one place
 * instead of breaking a page. Client-safe: admin forms reuse them.
 */

const text = z.string().trim().min(1);

// ── Grammar lessons ──────────────────────────────────────────────────────────

export const grammarTableSchema = z.object({
  head: z.array(z.string()).min(1),
  rows: z.array(z.array(z.string())).min(1),
});

export const grammarExampleSchema = z.object({ de: text, en: text });

export const lessonSectionSchema = z.object({
  heading: text,
  body: z.array(z.string()),
  table: grammarTableSchema.optional(),
  examples: z.array(grammarExampleSchema).optional(),
  tip: z.string().optional(),
});
export const lessonBodySchema = z.array(lessonSectionSchema).min(1);

export type LessonSection = z.infer<typeof lessonSectionSchema>;

// ── Stories ──────────────────────────────────────────────────────────────────

export const keyWordSchema = z.object({ de: text, en: text });
export const keyWordsSchema = z.array(keyWordSchema);

export type KeyWordEntry = z.infer<typeof keyWordSchema>;

// ── Exercises (every practice and exam choice question) ─────────────────────

export const exerciseOptionsSchema = z.array(text).min(2).max(6);

// ── Mock exams ───────────────────────────────────────────────────────────────

export const examTextSchema = z.object({
  label: z.string().optional(),
  title: z.string().optional(),
  body: text,
});

export const audioLineSchema = z.object({ speaker: z.string().optional(), text });

export const examAudioSchema = z.object({
  lines: z.array(audioLineSchema).min(1),
  plays: z.number().int().min(1).max(3),
});

/** One stimulus of a part. Its questions live in `exercises` (group_index), never here. */
export const examGroupSchema = z.object({
  texts: z.array(examTextSchema).optional(),
  audio: examAudioSchema.optional(),
  gapText: z.string().optional(),
});
export const examGroupsSchema = z.array(examGroupSchema).min(1);

export const writingTaskSchema = z.object({
  id: text,
  title: text,
  textType: text,
  register: z.enum(["informal", "formal", "neutral"]),
  situation: text,
  points: z.array(text).min(1),
  words: z.number().int().positive(),
  minutes: z.number().int().positive(),
});
export const writingTasksSchema = z.array(writingTaskSchema);

export type ExamGroupMaterial = z.infer<typeof examGroupSchema>;
export type WritingTaskEntry = z.infer<typeof writingTaskSchema>;

// ── Say-it challenges ────────────────────────────────────────────────────────

export const chainStepSchema = z.object({ de: text, en: text });
export const chainStepsSchema = z.array(chainStepSchema).min(1);

// ── Roadmap ──────────────────────────────────────────────────────────────────

export const roadmapToolSchema = z.object({ label: text, href: text });
export const stringListSchema = z.array(text);
export const roadmapToolsSchema = z.array(roadmapToolSchema);
