import { z } from "zod";
import {
  MAX_QUESTION_COUNT,
  MIN_QUESTION_COUNT,
  TIMER_BOUNDS,
} from "@/lib/public/test-config";

const difficultyEnum = z.enum([
  "beginner",
  "intermediate",
  "advanced",
  "mixed",
]);

const skillFocusEnum = z.enum([
  "all",
  "grammar",
  "vocabulary",
  "reading",
  "comprehension",
]);

const timerModeEnum = z.enum(["none", "total", "perQuestion"]);

export const startTestSchema = z
  .object({
    testType: z.enum(["general", "profession"]),
    professionSlug: z.string().trim().min(1).max(100).nullable().optional(),
    difficulty: difficultyEnum,
    questionCount: z
      .number()
      .int()
      .min(MIN_QUESTION_COUNT)
      .max(MAX_QUESTION_COUNT),
    timerMode: timerModeEnum,
    timerSeconds: z.number().int().positive().nullable().optional(),
    skillFocus: skillFocusEnum.default("all"),
  })
  .superRefine((value, ctx) => {
    if (value.testType === "profession" && !value.professionSlug) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["professionSlug"],
        message: "A profession is required for profession tests.",
      });
    }

    if (value.timerMode === "total") {
      const s = value.timerSeconds ?? 0;
      if (s < TIMER_BOUNDS.total.min || s > TIMER_BOUNDS.total.max) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["timerSeconds"],
          message: "Invalid total timer duration.",
        });
      }
    }

    if (value.timerMode === "perQuestion") {
      const s = value.timerSeconds ?? 0;
      if (s < TIMER_BOUNDS.perQuestion.min || s > TIMER_BOUNDS.perQuestion.max) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["timerSeconds"],
          message: "Invalid per-question timer duration.",
        });
      }
    }
  });

export type StartTestInput = z.infer<typeof startTestSchema>;

export const submitTestSchema = z.object({
  token: z.string().uuid(),
  durationMs: z.number().int().nonnegative().max(1000 * 60 * 60 * 6),
  answers: z
    .array(
      z.object({
        questionId: z.string().uuid(),
        selectedOption: z
          .number()
          .int()
          .min(0)
          .max(3)
          .nullable(),
        elapsedMs: z.number().int().nonnegative().optional(),
      })
    )
    .min(1)
    .max(MAX_QUESTION_COUNT),
});

export type SubmitTestInput = z.infer<typeof submitTestSchema>;

export const LEVEL_FEEDBACK_RATINGS = ["accurate", "too_high", "too_low"] as const;

export const levelFeedbackSchema = z.object({
  token: z.string().uuid(),
  rating: z.enum(LEVEL_FEEDBACK_RATINGS),
  comment: z
    .string()
    .trim()
    .max(500)
    .optional()
    .transform((v) => (v ? v : null)),
});
