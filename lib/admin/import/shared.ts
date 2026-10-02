import { z } from "zod";
import { parseCsv } from "@/lib/csv/parse";

export const MAX_IMPORT_ROWS = 1000;
/** Stays under Next's 1 MB server-action body limit with room for overhead. */
export const MAX_IMPORT_BYTES = 900 * 1024;

export interface ImportRowError {
  /** 1-based line number in the file (header is line 1). */
  line: number;
  message: string;
}

export interface ImportPreview {
  totalRows: number;
  validRows: number;
  duplicateRows: number;
  errors: ImportRowError[];
}

export type ImportResult = ImportPreview & { inserted: number };

/** Profession slug → id, used to resolve the `profession` column. */
export type ProfessionLookup = ReadonlyMap<string, string>;

export const GENERAL_SCOPE_VALUES = new Set(["", "general", "none"]);

export type RecordsResult =
  | { ok: true; records: { line: number; values: Record<string, string> }[] }
  | { ok: false; error: string };

/**
 * Parses CSV text into header-keyed records. Headers are matched
 * case-insensitively; required columns must be present, unknown ones are
 * rejected so a typo doesn't silently drop data.
 */
export function readRecords(
  csvText: string,
  columns: { required: readonly string[]; optional: readonly string[] }
): RecordsResult {
  if (csvText.length === 0 || csvText.trim() === "") return { ok: false, error: "The file is empty." };
  if (new TextEncoder().encode(csvText).length > MAX_IMPORT_BYTES) {
    return { ok: false, error: "File is too large (max 900 KB). Split it into smaller files." };
  }

  const parsed = parseCsv(csvText);
  if (!parsed.ok) return parsed;
  const [header, ...body] = parsed.rows;
  if (!header) return { ok: false, error: "The file is empty." };

  const names = header.map((h) => h.trim().toLowerCase());
  const known = new Set([...columns.required, ...columns.optional]);
  const unknown = names.filter((n) => n && !known.has(n));
  if (unknown.length) return { ok: false, error: `Unknown column(s): ${unknown.join(", ")}.` };
  const missing = columns.required.filter((c) => !names.includes(c));
  if (missing.length) return { ok: false, error: `Missing required column(s): ${missing.join(", ")}.` };
  const dupes = names.filter((n, i) => n && names.indexOf(n) !== i);
  if (dupes.length) return { ok: false, error: `Duplicate column(s): ${[...new Set(dupes)].join(", ")}.` };

  if (body.length === 0) return { ok: false, error: "The file has a header but no data rows." };
  if (body.length > MAX_IMPORT_ROWS) {
    return { ok: false, error: `Too many rows (${body.length}). The limit is ${MAX_IMPORT_ROWS} per file.` };
  }

  const records = body.map((cells, index) => {
    const values: Record<string, string> = {};
    names.forEach((name, col) => {
      if (name) values[name] = (cells[col] ?? "").trim();
    });
    // Physical line numbers can differ with multi-line quoted cells; row index + 2 is
    // what spreadsheet users see (header = row 1).
    return { line: index + 2, values };
  });
  return { ok: true, records };
}

/** Accepts true/false, yes/no, 1/0; blank uses the default. */
export const csvBoolean = (fallback: boolean) =>
  z
    .string()
    .transform((v) => v.toLowerCase())
    .pipe(z.enum(["", "true", "false", "yes", "no", "1", "0"], { error: "must be true or false" }))
    .transform((v) => (v === "" ? fallback : v === "true" || v === "yes" || v === "1"));

export function resolveProfession(
  value: string,
  lookup: ProfessionLookup
): { ok: true; id: string | null } | { ok: false; error: string } {
  const slug = value.trim().toLowerCase();
  if (GENERAL_SCOPE_VALUES.has(slug)) return { ok: true, id: null };
  const id = lookup.get(slug);
  return id ? { ok: true, id } : { ok: false, error: `profession: unknown slug "${value}"` };
}

export function formatZodIssues(error: z.ZodError): string {
  return error.issues
    .map((i) => `${i.path.join(".") || "row"}: ${i.message}`)
    .join("; ");
}

/** Case/whitespace-insensitive form of a text; mirrored in SQL by db/queries/admin.ts. */
export function normalizeKeyText(text: string): string {
  return text.trim().replace(/\s+/g, " ").toLowerCase();
}

/** Key used to detect duplicates within a scope (null = general). */
export function dedupeKey(scopeId: string | null, text: string): string {
  return `${scopeId ?? "general"}|${normalizeKeyText(text)}`;
}
