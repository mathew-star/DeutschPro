import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createAdminClient } from "@/lib/supabase/admin-client";
import { DIFFICULTY_CEFR } from "@/lib/public/test-config";
import { sampleQuestions } from "@/lib/public/test-sampling";
import { buildResult } from "@/lib/public/test-scoring";
import { buildCacheKey, generateInsight } from "@/lib/public/test-insights";
import {
  toSanitizedQuestion,
  type GradedAnswer,
  type QuestionSnapshot,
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

interface ProfessionLite {
  id: string;
  slug: string;
  name: string;
}

interface SessionRow {
  id: string;
  session_token: string;
  test_type: "general" | "profession";
  profession_id: string | null;
  difficulty_level: string | null;
  questions_json: QuestionSnapshot[];
  answers_json: { answers: GradedAnswer[]; durationMs: number } | null;
  score_percent: number | null;
  cefr_estimate: string | null;
  ai_summary: string | null;
  settings_json: TestSettings;
  skill_breakdown_json: SessionResultView["result"]["skillBreakdown"] | null;
  ai_cache_key: string | null;
  completed_at: string | null;
  created_at: string;
}

async function findProfessionBySlug(
  admin: SupabaseClient,
  slug: string,
  requireActive: boolean
): Promise<ProfessionLite | null> {
  let query = admin
    .from("professions")
    .select("id, slug, name_en, is_active")
    .eq("slug", slug);
  if (requireActive) query = query.eq("is_active", true);

  const { data, error } = await query.maybeSingle();
  if (error) throw new Error(`Failed to load profession: ${error.message}`);
  if (!data) return null;
  return { id: data.id, slug: data.slug, name: data.name_en };
}

async function findProfessionById(
  admin: SupabaseClient,
  id: string
): Promise<ProfessionLite | null> {
  const { data, error } = await admin
    .from("professions")
    .select("id, slug, name_en")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Failed to load profession: ${error.message}`);
  if (!data) return null;
  return { id: data.id, slug: data.slug, name: data.name_en };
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
  const admin = createAdminClient();

  let profession: ProfessionLite | null = null;
  if (settings.testType === "profession") {
    if (!settings.professionSlug) {
      throw new TestServiceError(
        "PROFESSION_NOT_FOUND",
        "No profession was provided."
      );
    }
    profession = await findProfessionBySlug(admin, settings.professionSlug, true);
    if (!profession) {
      throw new TestServiceError(
        "PROFESSION_NOT_FOUND",
        "That profession is not available."
      );
    }
  }

  const { questions } = await sampleQuestions(
    admin,
    settings,
    profession?.id ?? null
  );

  if (questions.length === 0) {
    throw new TestServiceError(
      "NO_QUESTIONS",
      "No questions are available for these settings yet."
    );
  }

  const difficultyEnum =
    settings.difficulty === "mixed" ? null : settings.difficulty;

  const { data, error } = await admin
    .from("test_sessions")
    .insert({
      test_type: settings.testType,
      profession_id: profession?.id ?? null,
      difficulty_level: difficultyEnum,
      questions_json: questions,
      settings_json: settings,
      ip_hash: meta.ipHash,
    })
    .select("session_token")
    .single();

  if (error || !data) {
    throw new Error(`Failed to create test session: ${error?.message}`);
  }

  return {
    token: data.session_token,
    questionCount: questions.length,
    requestedCount: settings.questionCount,
  };
}

async function loadSessionRow(
  admin: SupabaseClient,
  token: string
): Promise<SessionRow> {
  const { data, error } = await admin
    .from("test_sessions")
    .select("*")
    .eq("session_token", token)
    .maybeSingle();

  if (error) throw new Error(`Failed to load session: ${error.message}`);
  if (!data) {
    throw new TestServiceError("SESSION_NOT_FOUND", "Test session not found.");
  }
  return data as SessionRow;
}

async function toMeta(
  admin: SupabaseClient,
  row: SessionRow
): Promise<SessionMeta> {
  const profession = row.profession_id
    ? await findProfessionById(admin, row.profession_id)
    : null;

  return {
    token: row.session_token,
    testType: row.test_type,
    professionSlug: profession?.slug ?? row.settings_json?.professionSlug ?? null,
    professionName: profession?.name ?? null,
    settings: row.settings_json,
    questionCount: row.questions_json?.length ?? 0,
    isCompleted: Boolean(row.completed_at),
    createdAt: row.created_at,
  };
}

export interface RunnerSession {
  meta: SessionMeta;
  questions: SanitizedQuestion[];
}

/** Browser-safe payload for the live runner page (no answer keys). */
export async function getRunnerSession(token: string): Promise<RunnerSession> {
  const admin = createAdminClient();
  const row = await loadSessionRow(admin, token);
  const meta = await toMeta(admin, row);
  return {
    meta,
    questions: (row.questions_json ?? []).map(toSanitizedQuestion),
  };
}

export async function isSessionCompleted(token: string): Promise<boolean> {
  const admin = createAdminClient();
  const row = await loadSessionRow(admin, token);
  return Boolean(row.completed_at);
}

async function lookupCachedSummary(
  admin: SupabaseClient,
  cacheKey: string
): Promise<string | null> {
  const { data, error } = await admin
    .from("test_sessions")
    .select("ai_summary")
    .eq("ai_cache_key", cacheKey)
    .not("ai_summary", "is", null)
    .order("completed_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) return null;
  return data.ai_summary ?? null;
}

export async function submitTestSession(
  token: string,
  answers: SubmittedAnswer[],
  durationMs: number
): Promise<SessionResultView> {
  const admin = createAdminClient();
  const row = await loadSessionRow(admin, token);

  // Idempotent: a completed session always returns its stored result.
  if (row.completed_at) {
    return buildResultView(admin, row);
  }

  const snapshots = row.questions_json ?? [];
  if (snapshots.length === 0) {
    throw new TestServiceError("INVALID_ANSWERS", "Session has no questions.");
  }

  const { result, graded } = buildResult(snapshots, answers);
  const profession = row.profession_id
    ? await findProfessionById(admin, row.profession_id)
    : null;

  const insightInput = {
    testType: row.test_type,
    professionName: profession?.name ?? null,
    professionSlug: profession?.slug ?? null,
    result,
    snapshots,
    graded,
  };

  const cacheKey = buildCacheKey(insightInput);
  const cached = await lookupCachedSummary(admin, cacheKey);
  const summary = cached ?? (await generateInsight(insightInput)).summary;

  const { error } = await admin
    .from("test_sessions")
    .update({
      answers_json: { answers: graded, durationMs },
      score_percent: result.scorePercent,
      cefr_estimate: result.cefrEstimate,
      skill_breakdown_json: result.skillBreakdown,
      ai_summary: summary,
      ai_cache_key: cacheKey,
      completed_at: new Date().toISOString(),
    })
    .eq("session_token", token);

  if (error) {
    throw new Error(`Failed to save results: ${error.message}`);
  }

  const updated = await loadSessionRow(admin, token);
  return buildResultView(admin, updated);
}

async function buildResultView(
  admin: SupabaseClient,
  row: SessionRow
): Promise<SessionResultView> {
  const meta = await toMeta(admin, row);
  const graded = row.answers_json?.answers ?? [];
  const snapshots = row.questions_json ?? [];
  const correctCount = graded.filter((g) => g.isCorrect).length;

  return {
    ...meta,
    completedAt: row.completed_at,
    answers: graded,
    questions: snapshots,
    aiSummary: row.ai_summary ?? "",
    result: {
      scorePercent: Number(row.score_percent ?? 0),
      correctCount,
      totalCount: snapshots.length,
      cefrEstimate: (row.cefr_estimate as SessionResultView["result"]["cefrEstimate"]) ?? "A1",
      skillBreakdown: row.skill_breakdown_json ?? [],
    },
  };
}

export async function getSessionResult(
  token: string
): Promise<SessionResultView | null> {
  const admin = createAdminClient();
  try {
    const row = await loadSessionRow(admin, token);
    if (!row.completed_at) return null;
    return buildResultView(admin, row);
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
  const admin = createAdminClient();

  let professionId: string | null = null;
  if (testType === "profession" && professionSlug) {
    const profession = await findProfessionBySlug(admin, professionSlug, true);
    if (!profession) return { total: 0, byDifficulty: {} };
    professionId = profession.id;
  }

  let query = admin
    .from("questions")
    .select("cefr_level")
    .eq("is_active", true);

  if (testType === "general") {
    query = query.is("profession_id", null);
  } else if (professionId) {
    query = query.eq("profession_id", professionId);
  }

  const { data, error } = await query;
  if (error) throw new Error(`Failed to load availability: ${error.message}`);

  const levels = (data ?? []).map((r) => r.cefr_level as string);
  const byDifficulty: Record<string, number> = {};
  for (const [difficulty, cefrLevels] of Object.entries(DIFFICULTY_CEFR)) {
    byDifficulty[difficulty] = levels.filter((l) =>
      (cefrLevels as string[]).includes(l)
    ).length;
  }

  return { total: levels.length, byDifficulty };
}
