import "server-only";
import { and, desc, eq, inArray, isNotNull, isNull, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { professions, questions, resultFeedback, testSessions } from "@/db/schema";
import type { CefrLevel, SkillTag, TestType } from "@/lib/admin/types";

export type TestSessionRow = typeof testSessions.$inferSelect;
export type NewTestSession = typeof testSessions.$inferInsert;

export interface ProfessionLite {
  id: string;
  slug: string;
  name: string;
}

export async function findProfessionLite(
  by: { slug: string; requireActive: boolean } | { id: string }
): Promise<ProfessionLite | null> {
  const where =
    "id" in by
      ? eq(professions.id, by.id)
      : by.requireActive
        ? and(eq(professions.slug, by.slug), eq(professions.isActive, true))
        : eq(professions.slug, by.slug);

  const [row] = await db
    .select({ id: professions.id, slug: professions.slug, name: professions.nameEn })
    .from(professions)
    .where(where)
    .limit(1);
  return row ?? null;
}

function scopeFilter(testType: TestType, professionId: string | null): SQL {
  if (testType === "general") return isNull(questions.professionId);
  return professionId ? eq(questions.professionId, professionId) : sql`false`;
}

/**
 * Active questions for sampling, including the answer key. Server-only: the
 * result goes into the session snapshot, never directly to the browser.
 */
export function listSamplingPool(filter: {
  testType: TestType;
  professionId: string | null;
  levels: CefrLevel[];
  skill: SkillTag | null;
}) {
  const conditions: SQL[] = [
    eq(questions.isActive, true),
    inArray(questions.cefrLevel, filter.levels),
    scopeFilter(filter.testType, filter.professionId),
  ];
  if (filter.skill) conditions.push(eq(questions.skillTag, filter.skill));

  return db
    .select({
      id: questions.id,
      questionText: questions.questionText,
      optionA: questions.optionA,
      optionB: questions.optionB,
      optionC: questions.optionC,
      optionD: questions.optionD,
      correctOption: questions.correctOption,
      explanation: questions.explanation,
      cefrLevel: questions.cefrLevel,
      skillTag: questions.skillTag,
    })
    .from(questions)
    .where(and(...conditions))
    // Bounded pool; sampling only needs a few dozen per test.
    .limit(2000);
}

export function countActiveQuestionsByLevel(testType: TestType, professionId: string | null) {
  return db
    .select({ level: questions.cefrLevel, n: sql<number>`count(*)::int` })
    .from(questions)
    .where(and(eq(questions.isActive, true), scopeFilter(testType, professionId)))
    .groupBy(questions.cefrLevel);
}

export async function insertTestSession(values: NewTestSession) {
  const [row] = await db
    .insert(testSessions)
    .values(values)
    .returning({ sessionToken: testSessions.sessionToken });
  return row;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function findSessionByToken(token: string): Promise<TestSessionRow | null> {
  // Tokens come from URLs; a malformed one is "not found", not a DB error.
  if (!UUID_RE.test(token)) return null;
  const [row] = await db
    .select()
    .from(testSessions)
    .where(eq(testSessions.sessionToken, token))
    .limit(1);
  return row ?? null;
}

export async function findCachedSummary(cacheKey: string): Promise<string | null> {
  const [row] = await db
    .select({ aiSummary: testSessions.aiSummary })
    .from(testSessions)
    .where(and(eq(testSessions.aiCacheKey, cacheKey), isNotNull(testSessions.aiSummary)))
    .orderBy(desc(testSessions.completedAt))
    .limit(1);
  return row?.aiSummary ?? null;
}

/**
 * Completes a session once. The `completed_at IS NULL` guard makes concurrent
 * double-submits safe: only the first write wins, later ones return null.
 */
export async function completeSession(
  token: string,
  values: Pick<
    NewTestSession,
    "answersJson" | "scorePercent" | "cefrEstimate" | "skillBreakdownJson" | "aiSummary" | "aiCacheKey"
  >
): Promise<TestSessionRow | null> {
  const [row] = await db
    .update(testSessions)
    .set({ ...values, completedAt: new Date() })
    .where(and(eq(testSessions.sessionToken, token), isNull(testSessions.completedAt)))
    .returning();
  return row ?? null;
}

export type LevelFeedbackRating = (typeof resultFeedback.$inferInsert)["rating"];

/** One verdict per session: a second submission replaces the first. */
export async function upsertResultFeedback(
  sessionId: string,
  rating: LevelFeedbackRating,
  comment: string | null
) {
  await db
    .insert(resultFeedback)
    .values({ sessionId, rating, comment })
    .onConflictDoUpdate({
      target: resultFeedback.sessionId,
      set: { rating, comment, updatedAt: sql`now()` },
    });
}
