import { z } from "zod";

/** Limits that keep each request cheap and the prompt small. */
export const TUTOR_LIMITS = {
  maxTurns: 12,
  maxMessageChars: 800,
} as const;

export const tutorRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(TUTOR_LIMITS.maxMessageChars * 2),
      })
    )
    .min(1)
    .max(40),
  professionSlug: z
    .string()
    .regex(/^[a-z0-9-]{1,80}$/)
    .nullable()
    .optional(),
});

export type TutorTurn = z.infer<typeof tutorRequestSchema>["messages"][number];

/**
 * Keeps the latest turns, trims each one, and makes sure the conversation the
 * model sees starts with the learner and ends with the learner's question.
 */
export function prepareTurns(messages: readonly TutorTurn[]): TutorTurn[] | null {
  const recent = messages.slice(-TUTOR_LIMITS.maxTurns).map((m) => ({
    role: m.role,
    content: m.content.slice(0, TUTOR_LIMITS.maxMessageChars),
  }));
  while (recent.length > 0 && recent[0].role !== "user") recent.shift();
  if (recent.length === 0 || recent[recent.length - 1].role !== "user") return null;
  return recent;
}

export function tutorSystemPrompt(profession: { nameEn: string; nameDe: string } | null): string {
  const context = profession
    ? `The learner is preparing to work in Germany as: ${profession.nameEn} (${profession.nameDe}). ` +
      "Prefer examples, vocabulary and role-plays from that job."
    : "The learner is preparing to live and work in Germany; ask about their job if it would help.";

  return [
    "You are the DeutschPro tutor: a friendly, patient German teacher for skilled workers moving to Germany.",
    context,
    "Help only with learning German and with German workplace communication (vocabulary, grammar, pronunciation tips, " +
      "correcting the learner's sentences, explaining test questions, and role-playing work conversations). " +
      "If asked about anything else, say briefly that you can only help with German and offer a German exercise instead.",
    "Reply in the language the learner writes in (English unless they write German or another language). " +
      "Always include German examples, with the article (der/die/das) for nouns.",
    "When correcting, show the corrected sentence first, then a one-line reason.",
    "In a role-play, stay in character in simple German at the learner's level, and add a short English hint in brackets when useful.",
    "Keep replies short: at most about 120 words. Plain text only: no markdown headings, tables or bold; simple line breaks and '-' lists are fine.",
    "Never claim to be human. If you are unsure, say so. Do not give legal, medical or visa advice; suggest an official source instead.",
  ].join("\n");
}
