import { z } from "zod";
import { SITE_LANGS, type SiteLang } from "@/lib/public/site-langs";
import type { SpeakingTask } from "./types";

/** Speaking is marked like writing: the same four criteria and feedback shape, on a transcript. */

export const SPEAKING_LIMITS = {
  /** About four minutes of fast speech. */
  maxCharsPerTurn: 3000,
  maxTurns: 6,
} as const;

export const speakingRequestSchema = z
  .object({
    mock: z.string().regex(/^[a-z0-9-]{1,40}$/),
    lang: z
      .enum(SITE_LANGS.map((l) => l.value) as [SiteLang, ...SiteLang[]])
      .optional()
      .default("en"),
    answers: z
      .array(
        z
          .object({
            taskId: z.string().regex(/^[a-z0-9-]{1,40}$/),
            /** One transcript per answer: a single one for a monologue, one per examiner line in a dialogue. */
            turns: z.array(z.string().trim().max(SPEAKING_LIMITS.maxCharsPerTurn)).min(1).max(SPEAKING_LIMITS.maxTurns),
          })
          .strict(),
      )
      .min(1)
      .max(4)
      // One answer per task: repeats would each cost a separate AI call.
      .refine((answers) => new Set(answers.map((a) => a.taskId)).size === answers.length, {
        message: "Each task may be answered once.",
      }),
  })
  .strict();

export type SpeakingRequest = z.infer<typeof speakingRequestSchema>;

/** How many answers a task takes: one for a monologue, one per examiner line in a dialogue. */
export function turnCount(task: SpeakingTask): number {
  return task.kind === "dialogue" ? (task.examiner?.length ?? 1) : 1;
}

/** The conversation as the examiner sees it: examiner lines and the learner's answers in order. */
export function speakingTranscript(task: SpeakingTask, turns: string[]): string {
  if (task.kind === "monologue") return turns[0]?.trim() || "(nothing said)";
  return (task.examiner ?? [])
    .map((line, i) => `Prüfer/in: ${line}\nKandidat/in: ${turns[i]?.trim() || "(nothing said)"}`)
    .join("\n\n");
}
