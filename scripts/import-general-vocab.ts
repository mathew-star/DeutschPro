#!/usr/bin/env npx tsx
/**
 * Imports general_vocab.json as general (profession-less) vocabulary.
 * Idempotent: words that already exist (case-insensitive) are skipped.
 *
 * Usage: pnpm import:general-vocab
 */

import { exitWithError } from "./_bootstrap";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { isNull, sql } from "drizzle-orm";
import { createDb } from "../db/client";
import { vocabItems } from "../db/schema";

type VocabCategoryTag =
  | "tool"
  | "action"
  | "safety"
  | "communication"
  | "other";

type SourceRow = {
  profession: string;
  category: string;
  german_word: string;
  english_word: string;
  ipa: string;
  german_example: string;
  english_example: string;
};

const CATEGORY_MAP: Record<string, VocabCategoryTag> = {
  Communication: "communication",
  Action: "action",
  "Daily Life": "other",
  "Food & Drink": "other",
  Time: "other",
  Places: "other",
  Numbers: "other",
};

function normalizeIpa(ipa: string): string {
  return ipa.trim().replace(/^\/+|\/+$/g, "");
}

function mapCategory(category: string): VocabCategoryTag {
  return CATEGORY_MAP[category] ?? "other";
}

async function main() {
  const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
  if (!url) {
    console.error("Missing DATABASE_URL_UNPOOLED (or DATABASE_URL) in .env");
    process.exit(1);
  }
  const db = createDb(url);

  const rows = JSON.parse(
    readFileSync(resolve(process.cwd(), "general_vocab.json"), "utf8")
  ) as SourceRow[];

  const [existing, [maxSort]] = await Promise.all([
    db.select({ wordDe: vocabItems.wordDe }).from(vocabItems).where(isNull(vocabItems.professionId)),
    db
      .select({ max: sql<number>`coalesce(max(${vocabItems.sortOrder}), 0)::int` })
      .from(vocabItems)
      .where(isNull(vocabItems.professionId)),
  ]);

  const existingWords = new Set(existing.map((r) => r.wordDe.toLowerCase()));
  let sortOrder = Number(maxSort?.max ?? 0);

  const toInsert = rows
    .filter((row) => !existingWords.has(row.german_word.trim().toLowerCase()))
    .map((row) => ({
      professionId: null,
      wordDe: row.german_word.trim(),
      wordEn: row.english_word.trim(),
      sentenceDe: row.german_example.trim(),
      sentenceEn: row.english_example.trim(),
      pronunciationIpa: normalizeIpa(row.ipa),
      categoryTag: mapCategory(row.category),
      sortOrder: ++sortOrder,
      isActive: true,
    }));

  if (toInsert.length === 0) {
    console.log("All general vocabulary terms already exist — nothing to import.");
    return;
  }

  const inserted = await db
    .insert(vocabItems)
    .values(toInsert)
    .returning({ wordDe: vocabItems.wordDe });

  console.log(`Imported ${inserted.length} general vocabulary terms.`);
}

main().catch(exitWithError);
