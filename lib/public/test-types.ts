import type { CefrLevel, SkillTag, TestType } from "@/lib/admin/types";

export type { CefrLevel, SkillTag, TestType };

export type TestDifficulty = "beginner" | "intermediate" | "advanced" | "mixed";

export type TimerMode = "none" | "total" | "perQuestion";

export type SkillFocus = "all" | SkillTag;

/** User-chosen configuration for a test session. Persisted in settings_json. */
export interface TestSettings {
  testType: TestType;
  professionSlug: string | null;
  difficulty: TestDifficulty;
  questionCount: number;
  timerMode: TimerMode;
  /** total seconds (total mode) or seconds-per-question (perQuestion mode) */
  timerSeconds: number | null;
  skillFocus: SkillFocus;
}

/**
 * Full question record stored server-side in questions_json. This contains the
 * answer key and must NEVER be returned to the browser as-is. Use
 * `toSanitizedQuestion` before sending to a client.
 */
export interface QuestionSnapshot {
  id: string;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctOption: 0 | 1 | 2 | 3;
  explanation: string;
  cefrLevel: CefrLevel;
  skillTag: SkillTag;
}

/** Browser-safe question shape — no answer key, no explanation. */
export interface SanitizedQuestion {
  id: string;
  questionText: string;
  options: string[];
  cefrLevel: CefrLevel;
  skillTag: SkillTag;
}

export interface SubmittedAnswer {
  questionId: string;
  selectedOption: number | null;
  elapsedMs?: number;
}

export interface GradedAnswer extends SubmittedAnswer {
  isCorrect: boolean;
}

export interface SkillBreakdownEntry {
  skill: SkillTag;
  correct: number;
  total: number;
  percent: number;
}

/**
 * How firmly the questions pin down the estimate:
 *  - "exact": the learner was tested above and below the estimate.
 *  - "atLeast": they passed the hardest level this test contained, so they may
 *    be higher (e.g. a strong learner on the Beginner preset).
 *  - "atMost": they missed the easiest level the test contained, so the
 *    estimate sits below anything they were tested on.
 */
export type LevelBound = "exact" | "atLeast" | "atMost";

export interface TestResult {
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  cefrEstimate: CefrLevel;
  /** Absent on results computed before the bound was introduced. */
  levelBound?: LevelBound;
  skillBreakdown: SkillBreakdownEntry[];
}

export interface SessionMeta {
  token: string;
  testType: TestType;
  professionSlug: string | null;
  professionName: string | null;
  settings: TestSettings;
  questionCount: number;
  isCompleted: boolean;
  createdAt: string;
}

/** Everything the result page needs, assembled server-side. */
export interface SessionResultView extends SessionMeta {
  result: TestResult;
  aiSummary: string;
  answers: GradedAnswer[];
  questions: QuestionSnapshot[];
  completedAt: string | null;
}

export function toSanitizedQuestion(q: QuestionSnapshot): SanitizedQuestion {
  return {
    id: q.id,
    questionText: q.questionText,
    options: [q.optionA, q.optionB, q.optionC, q.optionD],
    cefrLevel: q.cefrLevel,
    skillTag: q.skillTag,
  };
}
