import "server-only";
import * as q from "@/db/queries/admin";
import { parseQuestionCsv } from "@/lib/admin/import/questions-csv";
import { dedupeKey, type ImportPreview, type ImportResult } from "@/lib/admin/import/shared";
import { parseVocabCsv } from "@/lib/admin/import/vocab-csv";
import {
  mapBlogPost,
  mapProfession,
  mapQuestion,
  mapVocab,
} from "@/lib/admin/services/mappers";
import type {
  AnalyticsData,
  LevelFeedbackData,
  BlogPost,
  CreateProfessionInput,
  CreateQuestionInput,
  CreateVocabInput,
  DashboardMetrics,
  PaginatedResult,
  Profession,
  Question,
  UpdateProfessionInput,
  UpdateQuestionInput,
  UpdateVocabInput,
  VocabularyItem,
} from "@/lib/admin/types";

/** An expected failure whose message is safe to show to the admin. */
export class AdminServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AdminServiceError";
  }
}

function isUniqueViolation(error: unknown): boolean {
  const seen = new Set<unknown>();
  let current: unknown = error;
  while (current && typeof current === "object" && !seen.has(current)) {
    seen.add(current);
    if ((current as { code?: unknown }).code === "23505") return true;
    current = (current as { cause?: unknown }).cause;
  }
  return false;
}

function orNotFound<T>(row: T | null, what: string): T {
  if (!row) throw new AdminServiceError(`${what} not found.`);
  return row;
}

function assertUpdated(updated: boolean, what: string): void {
  if (!updated) throw new AdminServiceError(`${what} not found.`);
}

// Professions ---------------------------------------------------------------

export async function listProfessions(): Promise<Profession[]> {
  return (await q.listProfessionRows()).map(mapProfession);
}

export async function getProfession(id: string): Promise<Profession | null> {
  const row = await q.findProfessionRow(id);
  return row ? mapProfession(row) : null;
}

function professionValues(input: UpdateProfessionInput) {
  return {
    ...input,
    ...(input.description !== undefined && { description: input.description || null }),
  };
}

export async function createProfession(input: CreateProfessionInput): Promise<Profession> {
  try {
    return mapProfession(await q.insertProfession(professionValues(input) as CreateProfessionInput));
  } catch (error) {
    if (isUniqueViolation(error)) throw new AdminServiceError("That slug is already in use.");
    throw error;
  }
}

export async function updateProfession(id: string, input: UpdateProfessionInput): Promise<Profession> {
  try {
    return mapProfession(orNotFound(await q.updateProfessionRow(id, professionValues(input)), "Profession"));
  } catch (error) {
    if (isUniqueViolation(error)) throw new AdminServiceError("That slug is already in use.");
    throw error;
  }
}

export const deleteProfession = q.deleteProfessionRow;

// Questions -----------------------------------------------------------------

export async function listQuestions(
  filter: q.QuestionListFilter
): Promise<PaginatedResult<Question>> {
  const { rows, total } = await q.listQuestionRows(filter);
  return { data: rows.map(mapQuestion), total, page: filter.page, pageSize: filter.pageSize };
}

export async function getQuestion(id: string): Promise<Question | null> {
  const row = await q.findQuestionRow(id);
  return row ? mapQuestion(row) : null;
}

function questionValues(input: UpdateQuestionInput) {
  return {
    ...input,
    ...(input.explanation !== undefined && { explanation: input.explanation || null }),
  };
}

export async function createQuestion(input: CreateQuestionInput): Promise<Question> {
  const [row] = await q.insertQuestions([questionValues(input) as CreateQuestionInput]);
  return mapQuestion(orNotFound(row ?? null, "Question"));
}

export async function updateQuestion(id: string, input: UpdateQuestionInput): Promise<Question> {
  return mapQuestion(orNotFound(await q.updateQuestionRow(id, questionValues(input)), "Question"));
}

export const deleteQuestion = q.deleteQuestionRow;

function toKeySet(rows: { professionId: string | null; text: string }[]): Set<string> {
  return new Set(rows.map((r) => dedupeKey(r.professionId, r.text)));
}

function summarize(
  parsed: { rows: unknown[]; errors: ImportPreview["errors"]; duplicateRows: number },
  totalRows: number
): ImportPreview {
  return {
    totalRows,
    validRows: parsed.rows.length,
    duplicateRows: parsed.duplicateRows,
    errors: parsed.errors,
  };
}

/**
 * Validates a questions CSV and, when `commit` is true, inserts every valid,
 * non-duplicate row in one statement. Any row error blocks the commit so a
 * file is never half-imported.
 */
export async function importQuestionsCsv(csvText: string, commit: boolean): Promise<ImportResult> {
  const professions = await q.professionSlugMap();
  // First pass without DB duplicates tells us which texts to look up, so the
  // duplicate check reads only matching rows instead of the whole table.
  const firstPass = parseQuestionCsv(csvText, professions, new Set());
  if (!firstPass.ok) throw new AdminServiceError(firstPass.error);

  const texts = [...new Set(firstPass.rows.map((r) => r.normalizedText))];
  const existing = toKeySet(await q.findQuestionsByNormalizedText(texts));
  const parsed = parseQuestionCsv(csvText, professions, existing);
  if (!parsed.ok) throw new AdminServiceError(parsed.error);

  const total = parsed.rows.length + parsed.errors.length + parsed.duplicateRows;
  const preview = summarize(parsed, total);
  if (!commit) return { ...preview, inserted: 0 };
  if (parsed.errors.length > 0) {
    throw new AdminServiceError("Fix the rows with errors before importing.");
  }
  if (parsed.rows.length === 0) return { ...preview, inserted: 0 };

  const inserted = await q.insertQuestions(parsed.rows.map((r) => r.value));
  return { ...preview, inserted: inserted.length };
}

// Vocabulary ----------------------------------------------------------------

export async function listVocab(
  professionScope: string,
  filter: { search: string; categoryTag: string; isActive: boolean | "all" }
): Promise<VocabularyItem[]> {
  return (await q.listVocabRows(professionScope, filter)).map(mapVocab);
}

function vocabValues(input: UpdateVocabInput) {
  return {
    ...input,
    ...(input.sentenceDe !== undefined && { sentenceDe: input.sentenceDe || null }),
    ...(input.sentenceEn !== undefined && { sentenceEn: input.sentenceEn || null }),
    ...(input.pronunciationIpa !== undefined && { pronunciationIpa: input.pronunciationIpa || null }),
  };
}

export async function createVocab(input: CreateVocabInput): Promise<VocabularyItem> {
  return mapVocab(await q.insertVocab(vocabValues(input) as CreateVocabInput));
}

export async function updateVocab(id: string, input: UpdateVocabInput): Promise<VocabularyItem> {
  return mapVocab(orNotFound(await q.updateVocabRow(id, vocabValues(input)), "Vocabulary item"));
}

/** Same contract as `importQuestionsCsv`; new terms are appended to each scope's order. */
export async function importVocabCsv(csvText: string, commit: boolean): Promise<ImportResult> {
  const professions = await q.professionSlugMap();
  const firstPass = parseVocabCsv(csvText, professions, new Set());
  if (!firstPass.ok) throw new AdminServiceError(firstPass.error);

  const words = [...new Set(firstPass.rows.map((r) => r.normalizedText))];
  const existing = toKeySet(await q.findVocabByNormalizedWord(words));
  const parsed = parseVocabCsv(csvText, professions, existing);
  if (!parsed.ok) throw new AdminServiceError(parsed.error);

  const total = parsed.rows.length + parsed.errors.length + parsed.duplicateRows;
  const preview = summarize(parsed, total);
  if (!commit) return { ...preview, inserted: 0 };
  if (parsed.errors.length > 0) {
    throw new AdminServiceError("Fix the rows with errors before importing.");
  }
  if (parsed.rows.length === 0) return { ...preview, inserted: 0 };

  const maxSort = await q.maxVocabSortOrders();
  const next = new Map(maxSort);
  const values = parsed.rows.map(({ value }) => {
    const sortOrder = (next.get(value.professionId ?? null) ?? 0) + 1;
    next.set(value.professionId ?? null, sortOrder);
    return { ...value, sortOrder };
  });
  const inserted = await q.insertVocabRows(values);
  return { ...preview, inserted };
}

export const deleteVocab = q.deleteVocabRow;
export const reorderVocab = q.reorderVocabRows;

// Blog moderation -----------------------------------------------------------

export async function listBlogPosts(filter: {
  search: string;
  status: string;
  page: number;
  pageSize: number;
}): Promise<PaginatedResult<BlogPost>> {
  const { rows, total } = await q.listAdminBlogPosts(filter);
  return { data: rows.map(mapBlogPost), total, page: filter.page, pageSize: filter.pageSize };
}

export async function getBlogPost(id: string): Promise<BlogPost | null> {
  const row = await q.findAdminBlogPost(id);
  return row ? mapBlogPost(row) : null;
}

async function reload(id: string): Promise<BlogPost> {
  return mapBlogPost(orNotFound(await q.findAdminBlogPost(id), "Blog post"));
}

export async function updateBlogPost(
  id: string,
  input: Partial<Pick<BlogPost, "title" | "bodyMarkdown" | "professionTag" | "levelTag">>
): Promise<BlogPost> {
  const patch = {
    ...(input.title !== undefined && { title: input.title }),
    ...(input.bodyMarkdown !== undefined && { bodyMarkdown: input.bodyMarkdown }),
    ...(input.professionTag !== undefined && { professionTag: input.professionTag || null }),
    ...(input.levelTag !== undefined && { levelTag: input.levelTag || null }),
  };
  assertUpdated(await q.updateBlogPostRow(id, patch), "Blog post");
  return reload(id);
}

/**
 * Moderation applies only to the version the admin reviewed: an author can
 * still edit a pending post, so a stale approve must not publish unseen text.
 */
async function assertModerated(updated: boolean, id: string): Promise<void> {
  if (updated) return;
  await reload(id);
  throw new AdminServiceError("This post changed after you opened it. Reload and review it again.");
}

export async function approveBlogPost(id: string, seenUpdatedAt: Date): Promise<BlogPost> {
  const updated = await q.moderateBlogPostRow(id, seenUpdatedAt, {
    status: "approved",
    rejectionReason: null,
    publishedAt: new Date(),
  });
  await assertModerated(updated, id);
  return reload(id);
}

export async function rejectBlogPost(
  id: string,
  seenUpdatedAt: Date,
  rejectionReason: string
): Promise<BlogPost> {
  const updated = await q.moderateBlogPostRow(id, seenUpdatedAt, { status: "rejected", rejectionReason });
  await assertModerated(updated, id);
  return reload(id);
}

export async function featureBlogPost(id: string, seenUpdatedAt: Date): Promise<BlogPost> {
  await assertModerated(await q.featureBlogPostRow(id, seenUpdatedAt), id);
  return reload(id);
}

// Dashboard + analytics -----------------------------------------------------

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  const { tests, posts, activeProfessions } = await q.dashboardCounts();
  return {
    testsToday: Number(tests?.today ?? 0),
    testsThisWeek: Number(tests?.week ?? 0),
    testsThisMonth: Number(tests?.month ?? 0),
    generalTests: Number(tests?.general ?? 0),
    professionTests: Number(tests?.profession ?? 0),
    pendingBlogPosts: Number(posts?.pending ?? 0),
    publishedPosts: Number(posts?.published ?? 0),
    activeProfessions,
  };
}

export async function getLevelFeedback(): Promise<LevelFeedbackData> {
  const { totals, recent } = await q.levelFeedbackSummary();
  const counts = { accurate: 0, too_high: 0, too_low: 0 };
  for (const row of totals) counts[row.rating] = Number(row.count);
  return {
    counts,
    recent: recent.map((r) => ({
      rating: r.rating,
      comment: r.comment,
      createdAt: r.createdAt.toISOString(),
      cefr: r.cefr,
      score: r.score === null ? null : Number(r.score),
      difficulty: r.settings?.difficulty ?? null,
      profession: r.profession,
    })),
  };
}

export async function getAnalytics(): Promise<AnalyticsData> {
  const { byDay, popular, avgByLevel, blog } = await q.analyticsAggregates();
  return {
    testsByDay: byDay.map((d) => ({
      date: d.label,
      general: Number(d.general),
      profession: Number(d.profession),
    })),
    popularProfessions: popular.map((p) => ({ name: p.name, count: Number(p.count) })),
    averageScoresByLevel: avgByLevel.flatMap((a) =>
      a.level ? [{ level: a.level, score: Number(a.score) }] : []
    ),
    blogMetrics: {
      totalPosts: Number(blog?.total ?? 0),
      pendingPosts: Number(blog?.pending ?? 0),
      approvedPosts: Number(blog?.approved ?? 0),
      featuredPosts: Number(blog?.featured ?? 0),
      totalUpvotes: Number(blog?.upvotes ?? 0),
    },
  };
}
