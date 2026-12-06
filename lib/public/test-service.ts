import "server-only";
import {
  completeSession,
  countActiveQuestionsByLevel,
  findCachedSummary,
  findProfessionLite,
  findSessionByToken,
  insertTestSession,
  type ProfessionLite,
  type TestSessionRow,
} from "@/db/queries/tests";
import { DIFFICULTY_CEFR } from "@/lib/public/test-config";
import { sampleQuestions } from "@/lib/public/test-sampling";
import { buildResult, estimateLevelBound } from "@/lib/public/test-scoring";
import { buildCacheKey, generateInsight } from "@/lib/public/test-insights";
import {
  toSanitizedQuestion,
  type SanitizedQuestion,
  type SessionMeta,
  type SessionResultView,
  type SubmittedAnswer,
  type TestSettings,
} from "@/lib/public/test-types";

export type TestErrorCode =
  | "PROFESSION_NOT_FOUND"
  | "NO_QUESTIONS"
  | "SESSION_NOT_FOUND"
  | "INVALID_ANSWERS";

export class TestServiceError extends Error {
  constructor(
    public code: TestErrorCode,
    message: string
  ) {
    super(message);
    this.name = "TestServiceError";
  }
}

export interface StartSessionMeta {
  ipHash: string | null;
}

export interface StartSessionResult {
  token: string;
  questionCount: number;
  requestedCount: number;
}

export async function startTestSession(
  settings: TestSettings,
  meta: StartSessionMeta
): Promise<StartSessionResult> {
  let profession: ProfessionLite | null = null;
  if (settings.testType === "profession") {
    if (!settings.professionSlug) {
      throw new TestServiceError(
        "PROFESSION_NOT_FOUND",
        "No profession was provided."
      );
    }
    profession = await findProfessionLite({
      slug: settings.professionSlug,
      requireActive: true,
    });
    if (!profession) {
      throw new TestServiceError(
        "PROFESSION_NOT_FOUND",
        "That profession is not available."
      );
    }
  }

  const { questions } = await sampleQuestions(settings, profession?.id ?? null);

  if (questions.length === 0) {
    throw new TestServiceError(
      "NO_QUESTIONS",
      "No questions are available for these settings yet."
    );
  }

  const row = await insertTestSession({
    testType: settings.testType,
    professionId: profession?.id ?? null,
    difficultyLevel: settings.difficulty === "mixed" ? null : settings.difficulty,
    questionsJson: questions,
    settingsJson: settings,
    ipHash: meta.ipHash,
  });

  if (!row) throw new Error("Failed to create test session");

  return {
    token: row.sessionToken,
    questionCount: questions.length,
    requestedCount: settings.questionCount,
  };
}

async function loadSessionRow(token: string): Promise<TestSessionRow> {
  const row = await findSessionByToken(token);
  if (!row) {
    throw new TestServiceError("SESSION_NOT_FOUND", "Test session not found.");
  }
  return row;
}

async function toMeta(row: TestSessionRow): Promise<SessionMeta> {
  const profession = row.professionId
    ? await findProfessionLite({ id: row.professionId })
    : null;

  return {
    token: row.sessionToken,
    testType: row.testType,
    professionSlug: profession?.slug ?? row.settingsJson?.professionSlug ?? null,
    professionName: profession?.name ?? null,
    settings: row.settingsJson,
    questionCount: row.questionsJson?.length ?? 0,
    isCompleted: Boolean(row.completedAt),
    createdAt: row.createdAt.toISOString(),
  };
}

export interface RunnerSession {
  meta: SessionMeta;
  questions: SanitizedQuestion[];
}

/** Browser-safe payload for the live runner page (no answer keys). */
export async function getRunnerSession(token: string): Promise<RunnerSession> {
  const row = await loadSessionRow(token);
  const meta = await toMeta(row);
  return {
    meta,
    questions: (row.questionsJson ?? []).map(toSanitizedQuestion),
  };
}

export async function isSessionCompleted(token: string): Promise<boolean> {
  const row = await loadSessionRow(token);
  return Boolean(row.completedAt);
}

export async function submitTestSession(
  token: string,
  answers: SubmittedAnswer[],
  durationMs: number
): Promise<SessionResultView> {
  const row = await loadSessionRow(token);

  // Idempotent: a completed session always returns its stored result.
  if (row.completedAt) {
    return buildResultView(row);
  }

  const snapshots = row.questionsJson ?? [];
  if (snapshots.length === 0) {
    throw new TestServiceError("INVALID_ANSWERS", "Session has no questions.");
  }

  const { result, graded } = buildResult(snapshots, answers);
  const profession = row.professionId
    ? await findProfessionLite({ id: row.professionId })
    : null;

  const insightInput = {
    testType: row.testType,
    professionName: profession?.name ?? null,
    professionSlug: profession?.slug ?? null,
    result,
    snapshots,
    graded,
  };

  const cacheKey = buildCacheKey(insightInput);
  const cached = await findCachedSummary(cacheKey);
  const generated = cached === null ? await generateInsight(insightInput) : null;
  const summary = cached ?? generated?.summary ?? null;
  // Only real AI summaries are shared through the cache. A fallback (Groq down
  // or misconfigured) stays on this session alone, so later tests try the AI again.
  const shareable = cached !== null || generated?.source === "groq";

  const updated = await completeSession(token, {
    answersJson: { answers: graded, durationMs },
    scorePercent: result.scorePercent,
    cefrEstimate: result.cefrEstimate,
    skillBreakdownJson: result.skillBreakdown,
    aiSummary: summary,
    aiCacheKey: shareable ? cacheKey : null,
  });

  // A concurrent submit won the race; return the result it stored.
  return buildResultView(updated ?? (await loadSessionRow(token)));
}

async function buildResultView(row: TestSessionRow): Promise<SessionResultView> {
  const meta = await toMeta(row);
  const graded = row.answersJson?.answers ?? [];
  const snapshots = row.questionsJson ?? [];
  const correctCount = graded.filter((g) => g.isCorrect).length;
  const cefrEstimate = row.cefrEstimate ?? "A1";

  return {
    ...meta,
    completedAt: row.completedAt?.toISOString() ?? null,
    answers: graded,
    questions: snapshots,
    aiSummary: row.aiSummary ?? "",
    result: {
      scorePercent: Number(row.scorePercent ?? 0),
      correctCount,
      totalCount: snapshots.length,
      cefrEstimate,
      levelBound: estimateLevelBound(snapshots, graded, cefrEstimate),
      skillBreakdown: row.skillBreakdownJson ?? [],
    },
  };
}

export async function getSessionResult(
  token: string
): Promise<SessionResultView | null> {
  try {
    const row = await loadSessionRow(token);
    if (!row.completedAt) return null;
    return buildResultView(row);
  } catch (error) {
    if (error instanceof TestServiceError) return null;
    throw error;
  }
}

export interface AvailabilityStats {
  total: number;
  byDifficulty: Record<string, number>;
}

/** Active-question availability for a test scope, used to drive empty states. */
export async function getAvailability(
  testType: "general" | "profession",
  professionSlug: string | null
): Promise<AvailabilityStats> {
  let professionId: string | null = null;
  if (testType === "profession") {
    if (!professionSlug) return { total: 0, byDifficulty: {} };
    const profession = await findProfessionLite({ slug: professionSlug, requireActive: true });
    if (!profession) return { total: 0, byDifficulty: {} };
    professionId = profession.id;
  }

  const rows = await countActiveQuestionsByLevel(testType, professionId);
  const countByLevel = new Map(rows.map((r) => [r.level, Number(r.n)]));

  const byDifficulty: Record<string, number> = {};
  for (const [difficulty, levels] of Object.entries(DIFFICULTY_CEFR)) {
    byDifficulty[difficulty] = levels.reduce((sum, l) => sum + (countByLevel.get(l) ?? 0), 0);
  }

  return {
    total: rows.reduce((sum, r) => sum + Number(r.n), 0),
    byDifficulty,
  };
}
