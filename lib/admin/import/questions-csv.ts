import { z } from "zod";
import type { NewQuestion } from "@/db/queries/admin";
import {
  csvBoolean,
  dedupeKey,
  formatZodIssues,
  normalizeKeyText,
  readRecords,
  resolveProfession,
  type ImportRowError,
  type ProfessionLookup,
} from "@/lib/admin/import/shared";
import { toCsv } from "@/lib/csv/parse";

export const QUESTION_CSV_COLUMNS = {
  required: [
    "question_text",
    "option_a",
    "option_b",
    "option_c",
    "option_d",
    "correct_option",
    "cefr_level",
    "skill_tag",
  ],
  optional: ["explanation", "profession", "difficulty_score", "is_active"],
} as const;

const LETTER_TO_INDEX: Record<string, 0 | 1 | 2 | 3> = { a: 0, b: 1, c: 2, d: 3, "0": 0, "1": 1, "2": 2, "3": 3 };

const text = (max: number) => z.string().min(1, "is required").max(max, `must be at most ${max} characters`);

const rowSchema = z.object({
  question_text: text(2000).refine((v) => v.length >= 10, "must be at least 10 characters"),
  option_a: text(500),
  option_b: text(500),
  option_c: text(500),
  option_d: text(500),
  correct_option: z
    .string()
    .transform((v) => LETTER_TO_INDEX[v.toLowerCase()])
    .refine((v) => v !== undefined, "must be A, B, C or D")
    .transform((v) => v as 0 | 1 | 2 | 3),
  explanation: z.string().max(4000).optional().default(""),
  cefr_level: z
    .string()
    .transform((v) => v.toUpperCase())
    .pipe(z.enum(["A1", "A2", "B1", "B2", "C1", "C2"], { error: "must be A1–C2" })),
  skill_tag: z
    .string()
    .transform((v) => v.toLowerCase())
    .pipe(z.enum(["grammar", "vocabulary", "reading", "comprehension"], {
      error: "must be grammar, vocabulary, reading or comprehension",
    })),
  difficulty_score: z
    .string()
    .optional()
    .default("")
    .transform((v) => (v === "" ? 5 : Number(v)))
    .pipe(z.number().int("must be a whole number").min(1, "must be 1–10").max(10, "must be 1–10")),
  is_active: csvBoolean(true).optional().default(true),
  profession: z.string().optional().default(""),
});

export interface ParsedQuestionRows {
  rows: { line: number; normalizedText: string; value: NewQuestion }[];
  errors: ImportRowError[];
  duplicateRows: number;
}

/**
 * Validates question CSV text. Duplicates (same question text in the same
 * scope) are dropped — both within the file and against `existingKeys`.
 */
export function parseQuestionCsv(
  csvText: string,
  professions: ProfessionLookup,
  existingKeys: ReadonlySet<string>
): { ok: false; error: string } | ({ ok: true } & ParsedQuestionRows) {
  const read = readRecords(csvText, QUESTION_CSV_COLUMNS);
  if (!read.ok) return read;

  const rows: ParsedQuestionRows["rows"] = [];
  const errors: ImportRowError[] = [];
  const seen = new Set<string>();
  let duplicateRows = 0;

  for (const { line, values } of read.records) {
    const parsed = rowSchema.safeParse(values);
    if (!parsed.success) {
      errors.push({ line, message: formatZodIssues(parsed.error) });
      continue;
    }
    const r = parsed.data;
    const profession = resolveProfession(r.profession, professions);
    if (!profession.ok) {
      errors.push({ line, message: profession.error });
      continue;
    }
    const key = dedupeKey(profession.id, r.question_text);
    if (seen.has(key) || existingKeys.has(key)) {
      duplicateRows++;
      continue;
    }
    seen.add(key);
    rows.push({
      line,
      normalizedText: normalizeKeyText(r.question_text),
      value: {
        questionText: r.question_text,
        optionA: r.option_a,
        optionB: r.option_b,
        optionC: r.option_c,
        optionD: r.option_d,
        correctOption: r.correct_option,
        explanation: r.explanation || null,
        cefrLevel: r.cefr_level,
        skillTag: r.skill_tag,
        professionId: profession.id,
        difficultyScore: r.difficulty_score,
        isActive: r.is_active,
      },
    });
  }
  return { ok: true, rows, errors, duplicateRows };
}

export const QUESTION_CSV_TEMPLATE = toCsv([
  [...QUESTION_CSV_COLUMNS.required, ...QUESTION_CSV_COLUMNS.optional],
  [
    "Welcher Artikel passt? ___ Spritze liegt auf dem Tisch.",
    "der",
    "die",
    "das",
    "den",
    "B",
    "A1",
    "grammar",
    "Spritze is feminine: die Spritze.",
    "nurse",
    "3",
    "true",
  ],
  [
    "Ich ___ jeden Morgen um 6 Uhr zur Arbeit.",
    "fahre",
    "fährst",
    "fahren",
    "fährt",
    "A",
    "A2",
    "grammar",
    "First person singular: ich fahre.",
    "general",
    "2",
    "true",
  ],
]);
