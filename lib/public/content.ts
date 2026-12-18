import "server-only";
import { cache } from "react";
import {
  countActiveGeneralVocab,
  findActiveProfessionWithCount,
  listActiveProfessionSlugs,
  listActiveProfessionsWithCounts,
  listActiveVocabPage,
  listFirstVocabPerProfession,
  type ProfessionWithCountRow,
  type VocabPublicRow,
} from "@/db/queries/content";
import type { CategoryKey } from "@/lib/design/tokens";
import { pageCountFor, VOCAB_PAGE_SIZE } from "@/lib/public/pagination";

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

/**
 * Active profession by slug, or null when missing/inactive. Deduped per request
 * so `generateMetadata` and the page share one query.
 */
export const getProfessionBySlug = cache(
  async (slug: string): Promise<PublicProfession | null> => {
    const row = await findActiveProfessionWithCount(slug);
    return row ? mapProfession(row) : null;
  }
);

export interface VocabPage {
  items: PublicVocabItem[];
  page: number;
  pageCount: number;
  total: number;
  /** 1-based position of the first item on this page (for "Showing 51–100"). */
  firstIndex: number;
}

/** Null when `page` is past the end, so routes can 404 instead of rendering empty pages. */
async function loadVocabPage(
  professionId: string | null,
  total: number,
  page: number
): Promise<VocabPage | null> {
  const pageCount = pageCountFor(total, VOCAB_PAGE_SIZE);
  if (page < 1 || page > pageCount) return null;
  const offset = (page - 1) * VOCAB_PAGE_SIZE;
  const rows = total === 0 ? [] : await listActiveVocabPage(professionId, VOCAB_PAGE_SIZE, offset);
  return { items: rows.map(mapVocab), page, pageCount, total, firstIndex: offset + 1 };
}

/**
 * A profession and one page of its vocabulary. Deduped per request so
 * `generateMetadata` and the page share one set of queries.
 */
export const getProfessionVocabPage = cache(
  async (slug: string, page: number) => {
    const profession = await getProfessionBySlug(slug);
    if (!profession) return null;
    const vocab = await loadVocabPage(profession.id, profession.vocabCount, page);
    return vocab ? { profession, vocab } : null;
  }
);

export const getGeneralVocabPage = cache(async (page: number) => {
  const total = await countActiveGeneralVocab();
  return loadVocabPage(null, total, page);
});

/** Count of active general vocabulary terms. */
export async function getGeneralVocabCount(): Promise<number> {
  return countActiveGeneralVocab();
}

/** Active professions and every active word across them plus general vocabulary. */
export async function getContentTotals(): Promise<{ professionCount: number; wordCount: number }> {
  const [professions, generalCount] = await Promise.all([listActiveProfessionsWithCounts(), countActiveGeneralVocab()]);
  const professionWords = professions.reduce((sum, p) => sum + Number(p.vocabCount), 0);
  return { professionCount: professions.length, wordCount: professionWords + generalCount };
}

/** Slugs of active professions — for generateStaticParams. */
export async function getActiveProfessionSlugs(): Promise<string[]> {
  const rows = await listActiveProfessionSlugs();
  return rows.map((r) => r.slug);
}

/** One word from each of up to `limit` professions, for the landing word deck. */
export async function getVocabSampleAcrossProfessions(limit = 5): Promise<PublicVocabPreview[]> {
  const rows = await listFirstVocabPerProfession(limit);
  return rows.map((row) => ({
    ...mapVocab(row),
    professionName: row.professionName,
    professionSlug: row.professionSlug,
    category: row.category,
  }));
}
