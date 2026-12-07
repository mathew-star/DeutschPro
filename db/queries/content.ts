import "server-only";
import { and, asc, count, eq, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import { professions, vocabItems } from "@/db/schema";

const professionColumns = {
  id: professions.id,
  slug: professions.slug,
  nameEn: professions.nameEn,
  nameDe: professions.nameDe,
  category: professions.category,
  description: professions.description,
  iconUrl: professions.iconUrl,
};

const vocabColumns = {
  id: vocabItems.id,
  wordDe: vocabItems.wordDe,
  wordEn: vocabItems.wordEn,
  sentenceDe: vocabItems.sentenceDe,
  sentenceEn: vocabItems.sentenceEn,
  pronunciationIpa: vocabItems.pronunciationIpa,
  imageUrl: vocabItems.imageUrl,
  categoryTag: vocabItems.categoryTag,
};

export type ProfessionWithCountRow = Awaited<ReturnType<typeof listActiveProfessionsWithCounts>>[number];
export type VocabPublicRow = Awaited<ReturnType<typeof listActiveVocabPage>>[number];

const activeVocabCount = sql<number>`count(${vocabItems.id})::int`;

/** Active professions with active vocab counts in one grouped query. */
export function listActiveProfessionsWithCounts() {
  return db
    .select({ ...professionColumns, vocabCount: activeVocabCount })
    .from(professions)
    .leftJoin(
      vocabItems,
      and(eq(vocabItems.professionId, professions.id), eq(vocabItems.isActive, true))
    )
    .where(eq(professions.isActive, true))
    .groupBy(professions.id)
    .orderBy(asc(professions.sortOrder), asc(professions.nameEn));
}

export async function findActiveProfessionWithCount(slug: string) {
  const [row] = await db
    .select({ ...professionColumns, vocabCount: activeVocabCount })
    .from(professions)
    .leftJoin(
      vocabItems,
      and(eq(vocabItems.professionId, professions.id), eq(vocabItems.isActive, true))
    )
    .where(and(eq(professions.slug, slug), eq(professions.isActive, true)))
    .groupBy(professions.id)
    .limit(1);
  return row ?? null;
}

/**
 * One page of active vocab for a profession, or general vocab when
 * `professionId` is null. Ordered by the admin's sort order; `id` breaks ties
 * so pages never overlap or skip rows.
 */
export function listActiveVocabPage(professionId: string | null, limit: number, offset: number) {
  return db
    .select(vocabColumns)
    .from(vocabItems)
    .where(
      and(
        professionId ? eq(vocabItems.professionId, professionId) : isNull(vocabItems.professionId),
        eq(vocabItems.isActive, true)
      )
    )
    .orderBy(asc(vocabItems.sortOrder), asc(vocabItems.id))
    .limit(limit)
    .offset(offset);
}

export async function countActiveGeneralVocab(): Promise<number> {
  const [row] = await db
    .select({ n: count() })
    .from(vocabItems)
    .where(and(isNull(vocabItems.professionId), eq(vocabItems.isActive, true)));
  return Number(row?.n ?? 0);
}

export function listActiveProfessionSlugs() {
  return db
    .select({ slug: professions.slug })
    .from(professions)
    .where(eq(professions.isActive, true));
}

/** The first word (by sort order) of each active profession; served by idx_vocab_items_sort_order. */
export function listFirstVocabPerProfession(limit: number) {
  return db
    .selectDistinctOn([vocabItems.professionId], {
      ...vocabColumns,
      professionName: professions.nameEn,
      professionSlug: professions.slug,
      category: professions.category,
    })
    .from(vocabItems)
    .innerJoin(professions, eq(vocabItems.professionId, professions.id))
    .where(and(eq(vocabItems.isActive, true), eq(professions.isActive, true)))
    .orderBy(vocabItems.professionId, asc(vocabItems.sortOrder))
    .limit(limit);
}
