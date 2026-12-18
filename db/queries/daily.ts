import "server-only";
import { and, asc, between, count, desc, eq, ilike, inArray, isNotNull, isNull, or, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import {
  dailyQuestions,
  dailySets,
  exercises,
  lessons,
  professions,
  user,
  userDailyActivity,
  vocabItems,
} from "@/db/schema";
import { escapeLike } from "@/db/sql-utils";
import type { DailyQuestionSnapshot, DailyStep, DailyWordSnapshot } from "@/lib/daily/schemas";

/**
 * Drizzle queries for daily practice. No business rules here: the composer and
 * service in lib/daily decide what to pick and when a day counts.
 */

export type DailySetRow = typeof dailySets.$inferSelect;
export type DailyQuestionRow = typeof dailyQuestions.$inferSelect;
export type NewDailyQuestion = typeof dailyQuestions.$inferInsert;

/** Matches lib/daily/compose.ts `parseNoun`: an article and one or two words. */
const NOUN_PATTERN = "^(der|die|das) [^ ]+( [^ ]+)?$";
/** The daily grammar question comes from lessons up to B1, the level most learners aim for. */
const DAILY_GRAMMAR_LEVELS = ["A1", "A2", "B1"] as const;

const trackIs = (column: typeof dailySets.professionId | typeof dailyQuestions.professionId, professionId: string | null) =>
  professionId ? eq(column, professionId) : isNull(column);

// ── Tracks ──────────────────────────────────────────────────────────────────

export async function findActiveProfessionLite(id: string) {
  const [row] = await db
    .select({ id: professions.id, name: professions.nameEn, slug: professions.slug })
    .from(professions)
    .where(and(eq(professions.id, id), eq(professions.isActive, true)))
    .limit(1);
  return row ?? null;
}

export function listActiveProfessionsLite() {
  return db
    .select({ id: professions.id, name: professions.nameEn, slug: professions.slug })
    .from(professions)
    .where(eq(professions.isActive, true))
    .orderBy(asc(professions.sortOrder), asc(professions.nameEn));
}

// ── Candidates for a new set ────────────────────────────────────────────────

export function listWordCandidates(professionId: string | null) {
  return db
    .select({
      id: vocabItems.id,
      wordDe: vocabItems.wordDe,
      wordEn: vocabItems.wordEn,
      sentenceDe: vocabItems.sentenceDe,
      sentenceEn: vocabItems.sentenceEn,
      ipa: vocabItems.pronunciationIpa,
    })
    .from(vocabItems)
    .where(
      and(
        professionId ? eq(vocabItems.professionId, professionId) : isNull(vocabItems.professionId),
        eq(vocabItems.isActive, true),
        isNotNull(vocabItems.sentenceDe),
        sql`${vocabItems.wordDe} ~ ${NOUN_PATTERN}`
      )
    );
}

/** Active admin questions for a track: its own plus General ones. */
export function listAuthoredCandidates(professionId: string | null) {
  return db
    .select({
      id: dailyQuestions.id,
      professionId: dailyQuestions.professionId,
      kind: dailyQuestions.kind,
      prompt: dailyQuestions.prompt,
      hint: dailyQuestions.hint,
      options: dailyQuestions.optionsJson,
      correctIndex: dailyQuestions.correctIndex,
      explanation: dailyQuestions.explanation,
      scheduledFor: dailyQuestions.scheduledFor,
    })
    .from(dailyQuestions)
    .where(
      and(
        eq(dailyQuestions.isActive, true),
        professionId
          ? or(eq(dailyQuestions.professionId, professionId), isNull(dailyQuestions.professionId))
          : isNull(dailyQuestions.professionId)
      )
    );
}

export function listGrammarCandidates() {
  return db
    .select({
      id: exercises.id,
      prompt: exercises.prompt,
      options: exercises.optionsJson,
      correctIndex: exercises.correctIndex,
      explanation: exercises.explanation,
      lessonSlug: lessons.slug,
      lessonTitle: lessons.title,
    })
    .from(exercises)
    .innerJoin(lessons, eq(exercises.lessonId, lessons.id))
    .where(and(eq(lessons.status, "published"), inArray(lessons.level, [...DAILY_GRAMMAR_LEVELS])));
}

// ── Sets ────────────────────────────────────────────────────────────────────

export async function findDailySet(day: string, professionId: string | null): Promise<DailySetRow | null> {
  const [row] = await db
    .select()
    .from(dailySets)
    .where(and(eq(dailySets.day, day), trackIs(dailySets.professionId, professionId)))
    .limit(1);
  return row ?? null;
}

export async function findDailySetById(id: string): Promise<DailySetRow | null> {
  const [row] = await db.select().from(dailySets).where(eq(dailySets.id, id)).limit(1);
  return row ?? null;
}

/** Item keys of a track's sets between two days (inclusive), for the no-repeat rule. */
export function listTrackUsage(professionId: string | null, from: string, to: string) {
  return db
    .select({ day: dailySets.day, itemKeys: dailySets.itemKeys })
    .from(dailySets)
    .where(and(trackIs(dailySets.professionId, professionId), between(dailySets.day, from, to)));
}

/** Concurrent requests for a new day race here; the first insert wins and the others re-read it. */
export async function insertDailySetIfMissing(values: {
  day: string;
  professionId: string | null;
  word: DailyWordSnapshot | null;
  questions: DailyQuestionSnapshot[];
  itemKeys: string[];
  source: "auto" | "admin";
}): Promise<void> {
  await db
    .insert(dailySets)
    .values({
      day: values.day,
      professionId: values.professionId,
      wordJson: values.word,
      questionsJson: values.questions,
      itemKeys: values.itemKeys,
      source: values.source,
    })
    .onConflictDoNothing();
}

export async function deleteDailySet(id: string): Promise<void> {
  await db.delete(dailySets).where(eq(dailySets.id, id));
}

export async function updateDailySetWord(id: string, word: DailyWordSnapshot, itemKeys: string[]): Promise<void> {
  await db.update(dailySets).set({ wordJson: word, itemKeys, source: "admin" }).where(eq(dailySets.id, id));
}

export function listTrackSets(professionId: string | null, from: string, to: string) {
  return db
    .select()
    .from(dailySets)
    .where(and(trackIs(dailySets.professionId, professionId), between(dailySets.day, from, to)))
    .orderBy(asc(dailySets.day));
}

/** Signed-in learners who started each set. */
export async function countPlaysBySet(setIds: string[]): Promise<Map<string, number>> {
  if (setIds.length === 0) return new Map();
  const rows = await db
    .select({ setId: userDailyActivity.setId, plays: count() })
    .from(userDailyActivity)
    .where(inArray(userDailyActivity.setId, setIds))
    .groupBy(userDailyActivity.setId);
  return new Map(rows.flatMap((r) => (r.setId ? [[r.setId, Number(r.plays)] as const] : [])));
}

// ── Learner activity ────────────────────────────────────────────────────────

export async function findUserDailyProfile(userId: string) {
  const [row] = await db
    .select({ professionId: user.professionId, dailyImportedAt: user.dailyImportedAt })
    .from(user)
    .where(eq(user.id, userId))
    .limit(1);
  return row ?? null;
}

export async function findActivity(userId: string, day: string) {
  const [row] = await db
    .select({
      setId: userDailyActivity.setId,
      answers: userDailyActivity.answers,
      score: userDailyActivity.score,
      wordLearned: userDailyActivity.wordLearned,
      reviewed: userDailyActivity.reviewed,
    })
    .from(userDailyActivity)
    .where(and(eq(userDailyActivity.userId, userId), eq(userDailyActivity.day, day)))
    .limit(1);
  return row ?? null;
}

/** Days with a finished challenge, newest first (enough for any realistic streak). */
export async function listDoneDays(userId: string, limit = 2000): Promise<string[]> {
  const rows = await db
    .select({ day: userDailyActivity.day })
    .from(userDailyActivity)
    .where(and(eq(userDailyActivity.userId, userId), isNotNull(userDailyActivity.score)))
    .orderBy(desc(userDailyActivity.day))
    .limit(limit);
  return rows.map((r) => r.day);
}

export function listActivitySince(userId: string, since: string) {
  return db
    .select({ day: userDailyActivity.day, xp: userDailyActivity.xp })
    .from(userDailyActivity)
    .where(and(eq(userDailyActivity.userId, userId), sql`${userDailyActivity.day} >= ${since}`))
    .orderBy(asc(userDailyActivity.day));
}

/**
 * Raw `db.execute` results skip Drizzle's column mapping; accept both a parsed
 * array and Postgres' text form ("{2,NULL,1}") for `smallint[]`.
 */
export function parseChoiceArray(value: unknown): (number | null)[] {
  const items = Array.isArray(value)
    ? value
    : typeof value === "string" && value.startsWith("{")
      ? value.slice(1, -1).split(",").filter((v) => v !== "")
      : [];
  return items.map((v) => (v === null || v === "NULL" ? null : Number(v)));
}

/**
 * Makes sure today's row exists and is tied to `setId`. A row created earlier
 * by the word or review step gets the set now; a row already tied to another
 * set keeps it (the caller sees the returned `set_id` and refuses).
 */
export async function attachSet(userId: string, day: string, setId: string, questionCount: number) {
  const result = await db.execute<{ set_id: string | null; answers: unknown; score: number | null }>(sql`
    INSERT INTO ${userDailyActivity} (user_id, day, set_id, answers)
    VALUES (${userId}, ${day}, ${setId}, array_fill(NULL::smallint, ARRAY[${questionCount}::int]))
    ON CONFLICT (user_id, day) DO UPDATE SET
      set_id = COALESCE(${userDailyActivity}.set_id, EXCLUDED.set_id),
      answers = CASE WHEN ${userDailyActivity}.set_id IS NULL THEN EXCLUDED.answers ELSE ${userDailyActivity}.answers END,
      updated_at = now()
    RETURNING set_id, answers, score
  `);
  const row = result.rows[0];
  if (!row) throw new Error("attachSet returned no row");
  return { setId: row.set_id, answers: parseChoiceArray(row.answers), score: row.score === null ? null : Number(row.score) };
}

/** Stores a choice unless that question was already answered (the first answer counts). */
export async function recordChoice(userId: string, day: string, setId: string, position: number, choice: number) {
  const index = position + 1; // Postgres arrays are 1-based.
  const result = await db.execute<{ answers: unknown }>(sql`
    UPDATE ${userDailyActivity}
    SET answers[${index}::int] = ${choice}::smallint, updated_at = now()
    WHERE user_id = ${userId} AND day = ${day} AND set_id = ${setId} AND answers[${index}::int] IS NULL
    RETURNING answers
  `);
  const row = result.rows[0];
  return row ? parseChoiceArray(row.answers) : null;
}

/** Writes the score once; returns false when another request already did. */
export async function completeActivity(userId: string, day: string, score: number, total: number): Promise<boolean> {
  const rows = await db
    .update(userDailyActivity)
    .set({ score, total, completedAt: new Date() })
    .where(and(eq(userDailyActivity.userId, userId), eq(userDailyActivity.day, day), isNull(userDailyActivity.score)))
    .returning({ day: userDailyActivity.day });
  return rows.length > 0;
}

export async function markStep(userId: string, day: string, step: DailyStep): Promise<void> {
  const patch = step === "word" ? { wordLearned: true } : { reviewed: true };
  await db
    .insert(userDailyActivity)
    .values({ userId, day, ...patch })
    .onConflictDoUpdate({ target: [userDailyActivity.userId, userDailyActivity.day], set: patch });
}

/** Claims the one-time import; false when this account already imported. */
export async function claimDailyImport(userId: string): Promise<boolean> {
  const rows = await db
    .update(user)
    .set({ dailyImportedAt: new Date() })
    .where(and(eq(user.id, userId), isNull(user.dailyImportedAt)))
    .returning({ id: user.id });
  return rows.length > 0;
}

/** Imported days never overwrite a day the learner already has on the server. */
export async function insertImportedDays(userId: string, days: { day: string; score: number; total: number }[]) {
  if (days.length === 0) return 0;
  const rows = await db
    .insert(userDailyActivity)
    .values(
      days.map((d) => ({
        userId,
        day: d.day,
        score: d.score,
        total: d.total,
        source: "import" as const,
        completedAt: new Date(`${d.day}T12:00:00Z`),
      }))
    )
    .onConflictDoNothing()
    .returning({ day: userDailyActivity.day });
  return rows.length;
}

export async function setShowActivity(userId: string, show: boolean): Promise<string | null> {
  const [row] = await db
    .update(user)
    .set({ showActivity: show })
    .where(eq(user.id, userId))
    .returning({ username: user.username });
  return row?.username ?? null;
}

// ── Admin: question bank ────────────────────────────────────────────────────

const questionColumns = {
  id: dailyQuestions.id,
  professionId: dailyQuestions.professionId,
  kind: dailyQuestions.kind,
  level: dailyQuestions.level,
  prompt: dailyQuestions.prompt,
  hint: dailyQuestions.hint,
  options: dailyQuestions.optionsJson,
  correctIndex: dailyQuestions.correctIndex,
  explanation: dailyQuestions.explanation,
  scheduledFor: dailyQuestions.scheduledFor,
  isActive: dailyQuestions.isActive,
  updatedAt: dailyQuestions.updatedAt,
};

export async function listDailyQuestionsPage(filter: {
  professionId: string | null;
  search: string;
  limit: number;
  offset: number;
}) {
  const conditions: SQL[] = [trackIs(dailyQuestions.professionId, filter.professionId)];
  if (filter.search) conditions.push(ilike(dailyQuestions.prompt, `%${escapeLike(filter.search)}%`));
  const where = and(...conditions);

  const [rows, [total]] = await Promise.all([
    db
      .select(questionColumns)
      .from(dailyQuestions)
      .where(where)
      .orderBy(desc(dailyQuestions.updatedAt), asc(dailyQuestions.id))
      .limit(filter.limit)
      .offset(filter.offset),
    db.select({ n: count() }).from(dailyQuestions).where(where),
  ]);
  return { rows, total: Number(total?.n ?? 0) };
}

export async function insertDailyQuestion(values: NewDailyQuestion) {
  const [row] = await db.insert(dailyQuestions).values(values).returning(questionColumns);
  return row;
}

export async function updateDailyQuestion(id: string, values: Partial<NewDailyQuestion>) {
  const [row] = await db.update(dailyQuestions).set(values).where(eq(dailyQuestions.id, id)).returning(questionColumns);
  return row ?? null;
}

export async function deleteDailyQuestion(id: string): Promise<boolean> {
  const rows = await db.delete(dailyQuestions).where(eq(dailyQuestions.id, id)).returning({ id: dailyQuestions.id });
  return rows.length > 0;
}

/** Pool sizes per track for the admin overview, in three grouped queries. */
export async function dailyPoolStats() {
  const [words, authored, grammar] = await Promise.all([
    db
      .select({ professionId: vocabItems.professionId, n: count() })
      .from(vocabItems)
      .where(and(eq(vocabItems.isActive, true), isNotNull(vocabItems.sentenceDe), sql`${vocabItems.wordDe} ~ ${NOUN_PATTERN}`))
      .groupBy(vocabItems.professionId),
    db
      .select({ professionId: dailyQuestions.professionId, n: count() })
      .from(dailyQuestions)
      .where(eq(dailyQuestions.isActive, true))
      .groupBy(dailyQuestions.professionId),
    db
      .select({ n: count() })
      .from(exercises)
      .innerJoin(lessons, eq(exercises.lessonId, lessons.id))
      .where(and(eq(lessons.status, "published"), inArray(lessons.level, [...DAILY_GRAMMAR_LEVELS]))),
  ]);
  return {
    words: new Map(words.map((r) => [r.professionId, Number(r.n)])),
    authored: new Map(authored.map((r) => [r.professionId, Number(r.n)])),
    grammar: Number(grammar[0]?.n ?? 0),
  };
}

/** Nouns on a track matching a search, for swapping a day's word. */
export function searchWordCandidates(professionId: string | null, search: string, limit = 20) {
  return db
    .select({
      id: vocabItems.id,
      wordDe: vocabItems.wordDe,
      wordEn: vocabItems.wordEn,
      sentenceDe: vocabItems.sentenceDe,
      sentenceEn: vocabItems.sentenceEn,
      ipa: vocabItems.pronunciationIpa,
    })
    .from(vocabItems)
    .where(
      and(
        professionId ? eq(vocabItems.professionId, professionId) : isNull(vocabItems.professionId),
        eq(vocabItems.isActive, true),
        isNotNull(vocabItems.sentenceDe),
        sql`${vocabItems.wordDe} ~ ${NOUN_PATTERN}`,
        search ? or(ilike(vocabItems.wordDe, `%${escapeLike(search)}%`), ilike(vocabItems.wordEn, `%${escapeLike(search)}%`)) : undefined
      )
    )
    .orderBy(asc(vocabItems.wordDe))
    .limit(limit);
}

export async function findWordCandidate(id: string) {
  const [row] = await db
    .select({
      id: vocabItems.id,
      professionId: vocabItems.professionId,
      wordDe: vocabItems.wordDe,
      wordEn: vocabItems.wordEn,
      sentenceDe: vocabItems.sentenceDe,
      sentenceEn: vocabItems.sentenceEn,
      ipa: vocabItems.pronunciationIpa,
    })
    .from(vocabItems)
    .where(and(eq(vocabItems.id, id), eq(vocabItems.isActive, true)))
    .limit(1);
  return row ?? null;
}
