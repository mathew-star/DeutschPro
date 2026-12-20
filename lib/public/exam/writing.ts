import { z } from "zod";
import { SITE_LANGS, type SiteLang } from "@/lib/public/site-langs";

/** The four criteria exam writing is usually marked on, each scored 0–5 here. */
export const WRITING_CRITERIA = [
  { key: "task", label: "Task", hint: "All points covered, right text type, register and length" },
  { key: "coherence", label: "Structure", hint: "Greeting and closing, logical order, linking words" },
  { key: "vocabulary", label: "Vocabulary", hint: "Range and fitting words" },
  { key: "grammar", label: "Grammar", hint: "Correct structures for the level" },
] as const;

export type WritingCriterion = (typeof WRITING_CRITERIA)[number]["key"];
export const MAX_CRITERION_SCORE = 5;
export const MAX_TASK_SCORE = WRITING_CRITERIA.length * MAX_CRITERION_SCORE;

export const WRITING_LIMITS = {
  /** Room for a C1 essay of about 230 words. */
  maxChars: 3000,
  maxCorrections: 6,
} as const;

export const writingRequestSchema = z
  .object({
    mock: z.string().regex(/^[a-z0-9-]{1,40}$/),
    /** The learner's site language: the feedback's explanations are written in it. */
    lang: z
      .enum(SITE_LANGS.map((l) => l.value) as [SiteLang, ...SiteLang[]])
      .optional()
      .default("en"),
    answers: z
      .array(
        z
          .object({
            taskId: z.string().regex(/^[a-z0-9-]{1,40}$/),
            text: z.string().trim().max(WRITING_LIMITS.maxChars),
          })
          .strict()
      )
      .min(1)
      .max(5)
      // One answer per task: repeats would each cost a separate AI call.
      .refine((answers) => new Set(answers.map((a) => a.taskId)).size === answers.length, {
        message: "Each task may be answered once.",
      }),
  })
  .strict();

export type WritingRequest = z.infer<typeof writingRequestSchema>;

export interface WritingCorrection {
  original: string;
  corrected: string;
  explanation: string;
}

export interface WritingFeedback {
  taskId: string;
  /** False when the learner wrote nothing; then everything else is empty and scores are 0. */
  written: boolean;
  scores: Record<WritingCriterion, number>;
  total: number;
  /** One entry per content point of the task: was it covered? */
  pointsCovered: boolean[];
  summary: string;
  corrections: WritingCorrection[];
  improved: string;
  tip: string;
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

const score = z.coerce.number().catch(0);
const text = (max: number) => z.string().catch("").transform((s) => s.trim().slice(0, max));

const modelReplySchema = z.object({
  scores: z
    .object({ task: score, coherence: score, vocabulary: score, grammar: score })
    .catch({ task: 0, coherence: 0, vocabulary: 0, grammar: 0 }),
  pointsCovered: z.array(z.unknown().transform((v) => v === true || v === "true")).catch([]),
  summary: text(900),
  corrections: z
    .array(z.object({ original: text(200), corrected: text(200), explanation: text(450) }).catch({ original: "", corrected: "", explanation: "" }))
    .catch([]),
  improved: text(4500),
  tip: text(600),
});

const clampScore = (n: number) => Math.max(0, Math.min(MAX_CRITERION_SCORE, Math.round(Number.isFinite(n) ? n : 0)));

/** Feedback for an empty answer: no AI call, no points. */
export function emptyFeedback(taskId: string, points: number): WritingFeedback {
  return {
    taskId,
    written: false,
    scores: { task: 0, coherence: 0, vocabulary: 0, grammar: 0 },
    total: 0,
    pointsCovered: Array.from({ length: points }, () => false),
    summary: "You did not write anything for this task.",
    corrections: [],
    improved: "",
    tip: "",
  };
}

/**
 * Reads the model's JSON reply defensively: tolerates text around the JSON,
 * missing fields and out-of-range scores. Returns null when there is no JSON.
 */
export function parseWritingFeedback(raw: string, taskId: string, points: number): WritingFeedback | null {
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end <= start) return null;
  let json: unknown;
  try {
    json = JSON.parse(raw.slice(start, end + 1));
  } catch {
    return null;
  }
  const parsed = modelReplySchema.safeParse(json);
  if (!parsed.success) return null;
  const r = parsed.data;
  const scores = {
    task: clampScore(r.scores.task),
    coherence: clampScore(r.scores.coherence),
    vocabulary: clampScore(r.scores.vocabulary),
    grammar: clampScore(r.scores.grammar),
  };
  return {
    taskId,
    written: true,
    scores,
    total: scores.task + scores.coherence + scores.vocabulary + scores.grammar,
    pointsCovered: Array.from({ length: points }, (_, i) => r.pointsCovered[i] === true),
    summary: r.summary,
    corrections: r.corrections
      .filter((c) => c.original && c.corrected && c.original !== c.corrected)
      .slice(0, WRITING_LIMITS.maxCorrections),
    improved: r.improved,
    tip: r.tip,
  };
}
