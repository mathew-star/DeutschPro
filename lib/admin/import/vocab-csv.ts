import { z } from "zod";
import type { NewVocab } from "@/db/queries/admin";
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

export const VOCAB_CSV_COLUMNS = {
  required: ["word_de", "word_en"],
  optional: [
    "profession",
    "sentence_de",
    "sentence_en",
    "pronunciation_ipa",
    "category_tag",
    "image_url",
    "is_active",
  ],
} as const;

const optionalText = (max: number) =>
  z.string().max(max, `must be at most ${max} characters`).optional().default("");

const rowSchema = z.object({
  word_de: z.string().min(1, "is required").max(200, "must be at most 200 characters"),
  word_en: z.string().min(1, "is required").max(200, "must be at most 200 characters"),
  sentence_de: optionalText(1000),
  sentence_en: optionalText(1000),
  // Admins often paste IPA with slashes; store it bare like the form does.
  pronunciation_ipa: optionalText(200).transform((v) => v.replace(/^\/+|\/+$/g, "").trim()),
  category_tag: z
    .string()
    .optional()
    .default("")
    .transform((v) => v.toLowerCase() || "other")
    .pipe(z.enum(["tool", "action", "safety", "communication", "other"], {
      error: "must be tool, action, safety, communication or other",
    })),
  image_url: z
    .string()
    .optional()
    .default("")
    .pipe(z.union([z.literal(""), z.url({ protocol: /^https?$/, error: "must be an http(s) URL" }).max(2048)])),
  is_active: csvBoolean(true).optional().default(true),
  profession: z.string().optional().default(""),
});

export interface ParsedVocabRows {
  rows: { line: number; normalizedText: string; value: Omit<NewVocab, "sortOrder"> }[];
  errors: ImportRowError[];
  duplicateRows: number;
}

/**
 * Validates vocabulary CSV text. Duplicates (same German word, case-insensitive,
 * in the same scope) are dropped — within the file and against `existingKeys`.
 */
export function parseVocabCsv(
  csvText: string,
  professions: ProfessionLookup,
  existingKeys: ReadonlySet<string>
): { ok: false; error: string } | ({ ok: true } & ParsedVocabRows) {
  const read = readRecords(csvText, VOCAB_CSV_COLUMNS);
  if (!read.ok) return read;

  const rows: ParsedVocabRows["rows"] = [];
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
    const key = dedupeKey(profession.id, r.word_de);
    if (seen.has(key) || existingKeys.has(key)) {
      duplicateRows++;
      continue;
    }
    seen.add(key);
    rows.push({
      line,
      normalizedText: normalizeKeyText(r.word_de),
      value: {
        professionId: profession.id,
        wordDe: r.word_de,
        wordEn: r.word_en,
        sentenceDe: r.sentence_de || null,
        sentenceEn: r.sentence_en || null,
        pronunciationIpa: r.pronunciation_ipa || null,
        categoryTag: r.category_tag,
        imageUrl: r.image_url || null,
        isActive: r.is_active,
      },
    });
  }
  return { ok: true, rows, errors, duplicateRows };
}

export const VOCAB_CSV_TEMPLATE = toCsv([
  [...VOCAB_CSV_COLUMNS.required, ...VOCAB_CSV_COLUMNS.optional],
  [
    "die Spritze",
    "syringe",
    "nurse",
    "Bitte geben Sie mir die Spritze.",
    "Please hand me the syringe.",
    "ˈʃprɪtsə",
    "tool",
    "",
    "true",
  ],
  [
    "der Feierabend",
    "end of the working day",
    "general",
    "Um 17 Uhr ist Feierabend.",
    "The working day ends at 5 pm.",
    "ˈfaɪ̯ɐˌʔaːbn̩t",
    "communication",
    "",
    "true",
  ],
]);
