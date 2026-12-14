import "server-only";
import { and, asc, count, desc, eq, ilike, inArray, isNull, or, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { escapeLike } from "@/db/sql-utils";
import {
  blogPosts,
  professions,
  questions,
  resultFeedback,
  testSessions,
  user,
  vocabItems,
} from "@/db/schema";
import { GENERAL_PROFESSION_FILTER } from "@/lib/admin/types";

export type ProfessionRow = typeof professions.$inferSelect;
export type NewProfession = typeof professions.$inferInsert;
export type QuestionRow = typeof questions.$inferSelect;
export type NewQuestion = typeof questions.$inferInsert;
export type VocabRow = typeof vocabItems.$inferSelect;
export type NewVocab = typeof vocabItems.$inferInsert;

// ---------------------------------------------------------------------------
// Professions
// ---------------------------------------------------------------------------

export function listProfessionRows() {
  return db
    .select()
    .from(professions)
    .orderBy(asc(professions.sortOrder), asc(professions.createdAt))
    .limit(500);
}

export async function findProfessionRow(id: string) {
  const [row] = await db.select().from(professions).where(eq(professions.id, id)).limit(1);
  return row ?? null;
}

export async function insertProfession(values: NewProfession) {
  const [row] = await db.insert(professions).values(values).returning();
  return row;
}

export async function updateProfessionRow(id: string, patch: Partial<NewProfession>) {
  const [row] = await db.update(professions).set(patch).where(eq(professions.id, id)).returning();
  return row ?? null;
}

export async function deleteProfessionRow(id: string) {
  await db.delete(professions).where(eq(professions.id, id));
}

// ---------------------------------------------------------------------------
// Questions
// ---------------------------------------------------------------------------

export interface QuestionListFilter {
  search: string;
  cefrLevel: string;
  skillTag: string;
  professionId: string;
  isActive: boolean | "all";
  page: number;
  pageSize: number;
}

function questionConditions(f: QuestionListFilter): SQL | undefined {
  const conditions: SQL[] = [];
  if (f.search) conditions.push(ilike(questions.questionText, `%${escapeLike(f.search)}%`));
  if (f.cefrLevel !== "all") {
    conditions.push(eq(questions.cefrLevel, f.cefrLevel as QuestionRow["cefrLevel"]));
  }
  if (f.skillTag !== "all") {
    conditions.push(eq(questions.skillTag, f.skillTag as QuestionRow["skillTag"]));
  }
  if (f.professionId === GENERAL_PROFESSION_FILTER) conditions.push(isNull(questions.professionId));
  else if (f.professionId !== "all") conditions.push(eq(questions.professionId, f.professionId));
  if (f.isActive !== "all") conditions.push(eq(questions.isActive, f.isActive));
  return conditions.length ? and(...conditions) : undefined;
}

export async function listQuestionRows(f: QuestionListFilter) {
  const where = questionConditions(f);
  const [rows, [total]] = await Promise.all([
    db
      .select()
      .from(questions)
      .where(where)
      .orderBy(desc(questions.createdAt))
      .limit(f.pageSize)
      .offset((f.page - 1) * f.pageSize),
    db.select({ n: count() }).from(questions).where(where),
  ]);
  return { rows, total: Number(total?.n ?? 0) };
}

export async function findQuestionRow(id: string) {
  const [row] = await db.select().from(questions).where(eq(questions.id, id)).limit(1);
  return row ?? null;
}

export async function insertQuestions(values: NewQuestion[]) {
  return db.insert(questions).values(values).returning();
}

export async function updateQuestionRow(id: string, patch: Partial<NewQuestion>) {
  const [row] = await db.update(questions).set(patch).where(eq(questions.id, id)).returning();
  return row ?? null;
}

export async function deleteQuestionRow(id: string) {
  await db.delete(questions).where(eq(questions.id, id));
}

// ---------------------------------------------------------------------------
// Vocabulary
// ---------------------------------------------------------------------------

export function listVocabRows(
  professionScope: string,
  f: { search: string; categoryTag: string; isActive: boolean | "all" }
) {
  const conditions: SQL[] = [
    professionScope === GENERAL_PROFESSION_FILTER
      ? isNull(vocabItems.professionId)
      : eq(vocabItems.professionId, professionScope),
  ];
  if (f.categoryTag !== "all") {
    conditions.push(eq(vocabItems.categoryTag, f.categoryTag as VocabRow["categoryTag"]));
  }
  if (f.isActive !== "all") conditions.push(eq(vocabItems.isActive, f.isActive));
  if (f.search) {
    const pattern = `%${escapeLike(f.search)}%`;
    const match = or(ilike(vocabItems.wordDe, pattern), ilike(vocabItems.wordEn, pattern));
    if (match) conditions.push(match);
  }

  return db
    .select()
    .from(vocabItems)
    .where(and(...conditions))
    .orderBy(asc(vocabItems.sortOrder), asc(vocabItems.createdAt))
    .limit(1000);
}

export async function insertVocab(values: NewVocab) {
  const [row] = await db.insert(vocabItems).values(values).returning();
  return row;
}

export async function updateVocabRow(id: string, patch: Partial<NewVocab>) {
  const [row] = await db.update(vocabItems).set(patch).where(eq(vocabItems.id, id)).returning();
  return row ?? null;
}

export async function deleteVocabRow(id: string) {
  await db.delete(vocabItems).where(eq(vocabItems.id, id));
}

/**
 * Persists a drag-and-drop order in one statement. Scoped to the given
 * profession (or general) so ids from another scope can't be reordered.
 */
export async function reorderVocabRows(professionScope: string, orderedIds: string[]) {
  if (orderedIds.length === 0) return;
  const values = sql.join(
    orderedIds.map((id, index) => sql`(${id}::uuid, ${index + 1}::int)`),
    sql`, `
  );
  const scope =
    professionScope === GENERAL_PROFESSION_FILTER
      ? sql`${vocabItems.professionId} IS NULL`
      : sql`${vocabItems.professionId} = ${professionScope}::uuid`;

  await db.execute(sql`
    UPDATE ${vocabItems}
    SET sort_order = v.sort_order, updated_at = now()
    FROM (VALUES ${values}) AS v(id, sort_order)
    WHERE ${vocabItems.id} = v.id AND ${scope}
  `);
}

// ---------------------------------------------------------------------------
// CSV import support
// ---------------------------------------------------------------------------

/** Same normalisation as `dedupeKey` in lib/admin/import/shared.ts. */
const normalized = (column: SQL | typeof questions.questionText | typeof vocabItems.wordDe) =>
  sql<string>`lower(regexp_replace(trim(${column}), '\\s+', ' ', 'g'))`;

export async function professionSlugMap(): Promise<Map<string, string>> {
  const rows = await db.select({ id: professions.id, slug: professions.slug }).from(professions);
  return new Map(rows.map((r) => [r.slug.toLowerCase(), r.id]));
}

/** Existing questions whose normalised text matches one of `texts` (any scope). */
export function findQuestionsByNormalizedText(texts: string[]) {
  if (texts.length === 0) return Promise.resolve([]);
  return db
    .select({ professionId: questions.professionId, text: normalized(questions.questionText) })
    .from(questions)
    .where(inArray(normalized(questions.questionText), texts));
}

export function findVocabByNormalizedWord(words: string[]) {
  if (words.length === 0) return Promise.resolve([]);
  return db
    .select({ professionId: vocabItems.professionId, text: normalized(vocabItems.wordDe) })
    .from(vocabItems)
    .where(inArray(normalized(vocabItems.wordDe), words));
}

/** Current max sort_order per scope (null = general), for appending imports. */
export async function maxVocabSortOrders(): Promise<Map<string | null, number>> {
  const rows = await db
    .select({ professionId: vocabItems.professionId, max: sql<number>`max(${vocabItems.sortOrder})::int` })
    .from(vocabItems)
    .groupBy(vocabItems.professionId);
  return new Map(rows.map((r) => [r.professionId, Number(r.max)]));
}

/** Single multi-row INSERT, so a batch lands completely or not at all. */
export async function insertVocabRows(values: NewVocab[]): Promise<number> {
  if (values.length === 0) return 0;
  const rows = await db.insert(vocabItems).values(values).returning({ id: vocabItems.id });
  return rows.length;
}

// ---------------------------------------------------------------------------
// Blog moderation
// ---------------------------------------------------------------------------

const adminPostColumns = {
  id: blogPosts.id,
  userId: blogPosts.userId,
  title: blogPosts.title,
  slug: blogPosts.slug,
  bodyMarkdown: blogPosts.bodyMarkdown,
  professionTag: blogPosts.professionTag,
  levelTag: blogPosts.levelTag,
  status: blogPosts.status,
  upvotes: blogPosts.upvotes,
  rejectionReason: blogPosts.rejectionReason,
  createdAt: blogPosts.createdAt,
  publishedAt: blogPosts.publishedAt,
  updatedAt: blogPosts.updatedAt,
  authorName: user.name,
};

export type AdminBlogPostRow = NonNullable<Awaited<ReturnType<typeof findAdminBlogPost>>>;

export async function listAdminBlogPosts(f: {
  search: string;
  status: string;
  page: number;
  pageSize: number;
}) {
  const conditions: SQL[] = [];
  if (f.status !== "all") {
    conditions.push(eq(blogPosts.status, f.status as (typeof blogPosts.$inferSelect)["status"]));
  }
  if (f.search) conditions.push(ilike(blogPosts.title, `%${escapeLike(f.search)}%`));
  const where = conditions.length ? and(...conditions) : undefined;

  const [rows, [total]] = await Promise.all([
    db
      .select(adminPostColumns)
      .from(blogPosts)
      .innerJoin(user, eq(blogPosts.userId, user.id))
      .where(where)
      .orderBy(desc(blogPosts.createdAt))
      .limit(f.pageSize)
      .offset((f.page - 1) * f.pageSize),
    db.select({ n: count() }).from(blogPosts).where(where),
  ]);
  return { rows, total: Number(total?.n ?? 0) };
}

export async function findAdminBlogPost(id: string) {
  const [row] = await db
    .select(adminPostColumns)
    .from(blogPosts)
    .innerJoin(user, eq(blogPosts.userId, user.id))
    .where(eq(blogPosts.id, id))
    .limit(1);
  return row ?? null;
}

export async function updateBlogPostRow(
  id: string,
  patch: Partial<typeof blogPosts.$inferInsert>
): Promise<boolean> {
  const rows = await db
    .update(blogPosts)
    .set(patch)
    .where(eq(blogPosts.id, id))
    .returning({ id: blogPosts.id });
  return rows.length > 0;
}

/**
 * Matches the row only while it is still the version the moderator reviewed.
 * `updated_at` is compared at millisecond precision because that is what the
 * admin client received (ISO string), while `defaultNow()` stores microseconds.
 */
function isReviewedVersion(id: string, seenUpdatedAt: Date) {
  return and(
    eq(blogPosts.id, id),
    sql`date_trunc('milliseconds', ${blogPosts.updatedAt}) = date_trunc('milliseconds', ${seenUpdatedAt.toISOString()}::timestamptz)`
  );
}

/** Moderation write (approve/reject); false when the post is gone or changed since review. */
export async function moderateBlogPostRow(
  id: string,
  seenUpdatedAt: Date,
  patch: Pick<Partial<typeof blogPosts.$inferInsert>, "status" | "rejectionReason" | "publishedAt">
): Promise<boolean> {
  const rows = await db
    .update(blogPosts)
    .set(patch)
    .where(isReviewedVersion(id, seenUpdatedAt))
    .returning({ id: blogPosts.id });
  return rows.length > 0;
}

/** Feature a post, keeping its original publish date if it had one. */
export async function featureBlogPostRow(id: string, seenUpdatedAt: Date): Promise<boolean> {
  const rows = await db
    .update(blogPosts)
    .set({ status: "featured", publishedAt: sql`coalesce(${blogPosts.publishedAt}, now())` })
    .where(isReviewedVersion(id, seenUpdatedAt))
    .returning({ id: blogPosts.id });
  return rows.length > 0;
}

// ---------------------------------------------------------------------------
// Dashboard + analytics (SQL aggregates only)
// ---------------------------------------------------------------------------

export async function dashboardCounts() {
  const today = sql`date_trunc('day', now())`;
  const [[tests], [posts], [profs]] = await Promise.all([
    db
      .select({
        today: sql<number>`count(*) FILTER (WHERE ${testSessions.createdAt} >= ${today})::int`,
        week: sql<number>`count(*) FILTER (WHERE ${testSessions.createdAt} >= ${today} - interval '7 days')::int`,
        month: sql<number>`count(*) FILTER (WHERE ${testSessions.createdAt} >= ${today} - interval '30 days')::int`,
        general: sql<number>`count(*) FILTER (WHERE ${testSessions.testType} = 'general')::int`,
        profession: sql<number>`count(*) FILTER (WHERE ${testSessions.testType} = 'profession')::int`,
      })
      .from(testSessions),
    db
      .select({
        pending: sql<number>`count(*) FILTER (WHERE ${blogPosts.status} = 'pending')::int`,
        published: sql<number>`count(*) FILTER (WHERE ${blogPosts.status} IN ('approved', 'featured'))::int`,
      })
      .from(blogPosts),
    db.select({ active: count() }).from(professions).where(eq(professions.isActive, true)),
  ]);
  return { tests, posts, activeProfessions: Number(profs?.active ?? 0) };
}

export async function analyticsAggregates() {
  const since = sql`date_trunc('day', now()) - interval '6 days'`;

  const [byDay, popular, avgByLevel, [blog]] = await Promise.all([
    db.execute<{ label: string; general: number; profession: number }>(sql`
      SELECT to_char(d.day, 'Dy') AS label,
             count(ts.id) FILTER (WHERE ts.test_type = 'general')::int AS general,
             count(ts.id) FILTER (WHERE ts.test_type = 'profession')::int AS profession
      FROM generate_series(${since}, date_trunc('day', now()), interval '1 day') AS d(day)
      LEFT JOIN ${testSessions} ts
        ON ts.created_at >= d.day AND ts.created_at < d.day + interval '1 day'
      GROUP BY d.day
      ORDER BY d.day
    `),
    db
      .select({ name: professions.nameEn, count: sql<number>`count(*)::int` })
      .from(testSessions)
      .innerJoin(professions, eq(testSessions.professionId, professions.id))
      .where(sql`${testSessions.createdAt} >= ${since}`)
      .groupBy(professions.id, professions.nameEn)
      .orderBy(desc(sql`count(*)`))
      .limit(5),
    db
      .select({
        level: testSessions.cefrEstimate,
        score: sql<number>`round(avg(${testSessions.scorePercent}))::int`,
      })
      .from(testSessions)
      .where(
        and(
          sql`${testSessions.createdAt} >= ${since}`,
          sql`${testSessions.cefrEstimate} IS NOT NULL`,
          sql`${testSessions.scorePercent} IS NOT NULL`
        )
      )
      .groupBy(testSessions.cefrEstimate)
      .orderBy(asc(testSessions.cefrEstimate)),
    db
      .select({
        total: sql<number>`count(*) FILTER (WHERE ${blogPosts.status} <> 'rejected')::int`,
        pending: sql<number>`count(*) FILTER (WHERE ${blogPosts.status} = 'pending')::int`,
        approved: sql<number>`count(*) FILTER (WHERE ${blogPosts.status} = 'approved')::int`,
        featured: sql<number>`count(*) FILTER (WHERE ${blogPosts.status} = 'featured')::int`,
        upvotes: sql<number>`coalesce(sum(${blogPosts.upvotes}), 0)::int`,
      })
      .from(blogPosts),
  ]);

  return { byDay: byDay.rows, popular, avgByLevel, blog };
}

/** Learner verdicts on their CEFR estimate: totals plus the latest comments. */
export async function levelFeedbackSummary(recentLimit = 20) {
  const [totals, recent] = await Promise.all([
    db
      .select({ rating: resultFeedback.rating, count: sql<number>`count(*)::int` })
      .from(resultFeedback)
      .groupBy(resultFeedback.rating),
    db
      .select({
        rating: resultFeedback.rating,
        comment: resultFeedback.comment,
        createdAt: resultFeedback.createdAt,
        cefr: testSessions.cefrEstimate,
        score: testSessions.scorePercent,
        settings: testSessions.settingsJson,
        profession: professions.nameEn,
      })
      .from(resultFeedback)
      .innerJoin(testSessions, eq(resultFeedback.sessionId, testSessions.id))
      .leftJoin(professions, eq(testSessions.professionId, professions.id))
      .orderBy(desc(resultFeedback.updatedAt))
      .limit(recentLimit),
  ]);
  return { totals, recent };
}
