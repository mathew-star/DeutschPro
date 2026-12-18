import { z } from "zod";

const RESERVED_PROFESSION_SLUGS = ["general", "none"];

export const questionSchema = z.object({
  questionText: z.string().min(10, "Question must be at least 10 characters"),
  optionA: z.string().min(1, "Option A is required"),
  optionB: z.string().min(1, "Option B is required"),
  optionC: z.string().min(1, "Option C is required"),
  optionD: z.string().min(1, "Option D is required"),
  correctOption: z.union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
  ]),
  explanation: z.string().min(5, "Explanation is required"),
  cefrLevel: z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]),
  skillTag: z.enum(["grammar", "vocabulary", "reading", "comprehension"]),
  professionId: z.string().nullable(),
  difficultyScore: z.number().int().min(1).max(10),
  isActive: z.boolean(),
});

export const professionSchema = z.object({
  nameEn: z.string().min(2, "English name is required"),
  nameDe: z.string().min(2, "German name is required"),
  slug: z
    .string()
    .min(2, "Slug is required")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, numbers and hyphens only"
    )
    // These collide with the static /vocabulary/general and /test/general routes.
    .refine((slug) => !RESERVED_PROFESSION_SLUGS.includes(slug), "This slug is reserved"),
  category: z.enum([
    "healthcare",
    "trades",
    "engineering",
    "services",
    "other",
  ]),
  description: z.string().min(10, "Description must be at least 10 characters"),
  iconUrl: z.string().nullable(),
  isActive: z.boolean(),
  sortOrder: z.number().int().min(0),
});

export const vocabSchema = z.object({
  professionId: z.string().nullable(),
  wordDe: z.string().min(1, "German word is required"),
  wordEn: z.string().min(1, "English word is required"),
  sentenceDe: z.string().min(5, "German example sentence is required"),
  sentenceEn: z.string().min(5, "English example sentence is required"),
  pronunciationIpa: z.string().min(1, "IPA pronunciation is required"),
  imageUrl: z.string().nullable(),
  categoryTag: z.enum([
    "tool",
    "action",
    "safety",
    "communication",
    "other",
  ]),
  sortOrder: z.number().int().min(0),
  isActive: z.boolean(),
});

export const blogRejectSchema = z.object({
  rejectionReason: z
    .string()
    .min(10, "Please provide a reason of at least 10 characters"),
});

export type QuestionFormValues = z.infer<typeof questionSchema>;
export type ProfessionFormValues = z.infer<typeof professionSchema>;
export type VocabFormValues = z.infer<typeof vocabSchema>;
export type BlogRejectFormValues = z.infer<typeof blogRejectSchema>;

// Daily practice ------------------------------------------------------------

/** The form: four option boxes (blank ones are dropped) and the index of the right one. */
export const dailyQuestionFormSchema = z
  .object({
    /** Null = General (shown on every track). */
    professionId: z.uuid().nullable(),
    kind: z.enum(["vocabulary", "grammar", "situation"]),
    level: z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]).nullable(),
    prompt: z.string().trim().min(3, "Write the question").max(500),
    hint: z.string().trim().max(200),
    options: z.tuple([z.string().trim().max(200), z.string().trim().max(200), z.string().trim().max(200), z.string().trim().max(200)]),
    correctIndex: z.number().int().min(0).max(3),
    explanation: z.string().trim().min(3, "Explain the answer in a sentence").max(1000),
    scheduledFor: z.union([z.iso.date(), z.literal("")]),
    isActive: z.boolean(),
  })
  .superRefine((v, ctx) => {
    const filled = v.options.filter(Boolean);
    if (filled.length < 2) ctx.addIssue({ code: "custom", path: ["options"], message: "Give at least two options" });
    if (!v.options[v.correctIndex]) ctx.addIssue({ code: "custom", path: ["correctIndex"], message: "The correct option is empty" });
    if (new Set(filled.map((o) => o.toLowerCase())).size !== filled.length) {
      ctx.addIssue({ code: "custom", path: ["options"], message: "Options must be different" });
    }
  });

export type DailyQuestionFormValues = z.infer<typeof dailyQuestionFormSchema>;

/** What the server stores: options as a list, the correct index re-pointed into it. */
export const dailyQuestionInputSchema = dailyQuestionFormSchema.transform((v) => {
  const options = v.options.filter(Boolean);
  return {
    professionId: v.professionId,
    kind: v.kind,
    level: v.level,
    prompt: v.prompt,
    hint: v.hint || null,
    options,
    correctIndex: options.indexOf(v.options[v.correctIndex]),
    explanation: v.explanation,
    scheduledFor: v.scheduledFor || null,
    isActive: v.isActive,
  };
});

export type DailyQuestionInput = z.output<typeof dailyQuestionInputSchema>;
