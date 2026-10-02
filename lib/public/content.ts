import "server-only";
import {
  countActiveGeneralVocab,
  findActiveProfessionWithCount,
  listActiveProfessionSlugs,
  listActiveProfessionsWithCounts,
  listActiveVocab,
  listRecentVocabWithProfession,
  type ProfessionWithCountRow,
  type VocabPublicRow,
} from "@/db/queries/content";
import type { CategoryKey } from "@/lib/design/tokens";

export interface PublicProfession {
  id: string;
  slug: string;
  nameEn: string;
  nameDe: string;
  category: CategoryKey;
  description: string;
  iconUrl: string | null;
  vocabCount: number;
}

export interface PublicVocabItem {
  id: string;
  wordDe: string;
  wordEn: string;
  sentenceDe: string;
  sentenceEn: string;
  pronunciationIpa: string;
  imageUrl: string | null;
  categoryTag: string;
}

export interface PublicVocabPreview extends PublicVocabItem {
  professionName: string;
  professionSlug: string;
  category: CategoryKey;
}

function mapVocab(row: VocabPublicRow): PublicVocabItem {
  return {
    id: row.id,
    wordDe: row.wordDe,
    wordEn: row.wordEn,
    sentenceDe: row.sentenceDe ?? "",
    sentenceEn: row.sentenceEn ?? "",
    pronunciationIpa: row.pronunciationIpa ?? "",
    imageUrl: row.imageUrl,
    categoryTag: row.categoryTag,
  };
}

function mapProfession(row: ProfessionWithCountRow): PublicProfession {
  return {
    id: row.id,
    slug: row.slug,
    nameEn: row.nameEn,
    nameDe: row.nameDe,
    category: row.category,
    description: row.description ?? "",
    iconUrl: row.iconUrl,
    vocabCount: Number(row.vocabCount),
  };
}

/** All active professions with their active vocabulary counts. */
export async function getActiveProfessions(): Promise<PublicProfession[]> {
  const rows = await listActiveProfessionsWithCounts();
  return rows.map(mapProfession);
}

/** Active profession by slug, or null when missing/inactive. */
export async function getProfessionBySlug(
  slug: string
): Promise<PublicProfession | null> {
  const row = await findActiveProfessionWithCount(slug);
  return row ? mapProfession(row) : null;
}

/** Active vocabulary for a profession, ordered for display. */
export async function getVocabForProfession(
  professionId: string
): Promise<PublicVocabItem[]> {
  const rows = await listActiveVocab(professionId);
  return rows.map(mapVocab);
}

/** Active general vocabulary (no profession), ordered for display. */
export async function getGeneralVocab(): Promise<PublicVocabItem[]> {
  const rows = await listActiveVocab(null);
  return rows.map(mapVocab);
}

/** Count of active general vocabulary terms. */
export async function getGeneralVocabCount(): Promise<number> {
  return countActiveGeneralVocab();
}

/** Slugs of active professions — for generateStaticParams. */
export async function getActiveProfessionSlugs(): Promise<string[]> {
  const rows = await listActiveProfessionSlugs();
  return rows.map((r) => r.slug);
}

/** A small cross-profession vocab sample for the landing preview. */
export async function getVocabPreview(limit = 5): Promise<PublicVocabPreview[]> {
  const rows = await listRecentVocabWithProfession(limit);
  return rows.map((row) => ({
    ...mapVocab(row),
    professionName: row.professionName,
    professionSlug: row.professionSlug,
    category: row.category,
  }));
}
