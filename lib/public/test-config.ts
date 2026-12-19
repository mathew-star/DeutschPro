import type { CefrLevel, SkillTag } from "@/lib/admin/types";
import type { TestDifficulty } from "@/lib/public/test-types";

export const CEFR_ORDER: CefrLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

export function cefrIndex(level: CefrLevel): number {
  return CEFR_ORDER.indexOf(level);
}

/** Which CEFR levels each difficulty preset draws from. */
export const DIFFICULTY_CEFR: Record<TestDifficulty, CefrLevel[]> = {
  beginner: ["A1", "A2"],
  intermediate: ["B1", "B2"],
  advanced: ["C1", "C2"],
  mixed: ["A1", "A2", "B1", "B2", "C1", "C2"],
};

export interface DifficultyOption {
  value: TestDifficulty;
  label: string;
  description: string;
}

export const DIFFICULTY_OPTIONS: DifficultyOption[] = [
  { value: "beginner", label: "Beginner", description: "A1 – A2 · everyday basics" },
  { value: "intermediate", label: "Intermediate", description: "B1 – B2 · workplace fluency" },
  { value: "advanced", label: "Advanced", description: "C1 – C2 · near-native nuance" },
  { value: "mixed", label: "Mixed", description: "A1 – C2 · place my level" },
];

export const QUESTION_COUNT_OPTIONS = [10, 15, 20, 25] as const;
export const DEFAULT_QUESTION_COUNT = 20;
export const MIN_QUESTION_COUNT = 1;
export const MAX_QUESTION_COUNT = 25;

export interface TimerOption {
  seconds: number | null;
  label: string;
}

/** Total-time presets (whole test). */
export const TOTAL_TIMER_OPTIONS: TimerOption[] = [
  { seconds: 300, label: "5 minutes" },
  { seconds: 600, label: "10 minutes" },
  { seconds: 900, label: "15 minutes" },
  { seconds: 1500, label: "25 minutes" },
];

/** Per-question presets. */
export const PER_QUESTION_TIMER_OPTIONS: TimerOption[] = [
  { seconds: 30, label: "30 seconds" },
  { seconds: 45, label: "45 seconds" },
  { seconds: 60, label: "60 seconds" },
  { seconds: 90, label: "90 seconds" },
];

export const TIMER_BOUNDS = {
  total: { min: 60, max: 7200 },
  perQuestion: { min: 10, max: 600 },
} as const;

export const SKILL_FOCUS_OPTIONS: { value: SkillTag | "all"; label: string }[] = [
  { value: "all", label: "All skills" },
  { value: "grammar", label: "Grammar" },
  { value: "vocabulary", label: "Vocabulary" },
  { value: "reading", label: "Reading" },
  { value: "comprehension", label: "Comprehension" },
];

export const SKILL_LABEL: Record<SkillTag, string> = {
  grammar: "Grammar",
  vocabulary: "Vocabulary",
  reading: "Reading",
  comprehension: "Comprehension",
};

/** CEFR estimate thresholds used by the scoring engine. */
export const CEFR_THRESHOLDS = {
  comfortable: 0.6,
  borderline: 0.35,
} as const;

/** Difficulty presets in the order a learner would step through them. */
const PRESET_FOR_LEVEL: Record<CefrLevel, TestDifficulty> = {
  A1: "beginner",
  A2: "beginner",
  B1: "intermediate",
  B2: "intermediate",
  C1: "advanced",
  C2: "advanced",
};

/**
 * The difficulty preset for a CEFR level from a link such as `/test/nurse?level=B1`
 * (the homepage's profession test card). Null for anything that isn't a level.
 */
export function difficultyForLevel(value: string | null | undefined): TestDifficulty | null {
  const level = value?.toUpperCase();
  return level && Object.hasOwn(PRESET_FOR_LEVEL, level) ? PRESET_FOR_LEVEL[level as CefrLevel] : null;
}

const PRESET_LABEL: Record<TestDifficulty, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  mixed: "Mixed",
};

/**
 * Wording for an estimate the test could not see past, with the preset to
 * try next. Returns null when the estimate is pinned down from both sides.
 */
export function levelBoundNote(
  level: CefrLevel,
  bound: "exact" | "atLeast" | "atMost" | undefined
): { suffix: string; hint: string } | null {
  const i = cefrIndex(level);
  if (bound === "atLeast") {
    const next = PRESET_LABEL[PRESET_FOR_LEVEL[CEFR_ORDER[Math.min(i + 1, CEFR_ORDER.length - 1)]]];
    return {
      suffix: "or higher",
      hint: `You passed the hardest questions in this test. Take the ${next} test to see how far you get.`,
    };
  }
  if (bound === "atMost") {
    const below = PRESET_LABEL[PRESET_FOR_LEVEL[level]];
    return {
      suffix: "or lower",
      hint: `This test started above ${level}. Take the ${below} test to pin down your level.`,
    };
  }
  return null;
}
