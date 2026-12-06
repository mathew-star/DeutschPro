import type { CefrLevel, SkillTag } from "@/lib/admin/types";
import {
  CEFR_ORDER,
  CEFR_THRESHOLDS,
  cefrIndex,
} from "@/lib/public/test-config";
import type {
  GradedAnswer,
  LevelBound,
  QuestionSnapshot,
  SkillBreakdownEntry,
  SubmittedAnswer,
  TestResult,
} from "@/lib/public/test-types";

/**
 * Grade submitted answers against the stored question snapshots.
 *
 * Grading is anchored to the server-stored snapshots, not to client-provided
 * question data, so a tampered payload cannot change correctness. Only answers
 * whose questionId exists in the snapshot set are graded; unknown ids are
 * ignored, and unanswered snapshot questions are scored as incorrect.
 */
export function gradeAnswers(
  snapshots: QuestionSnapshot[],
  submitted: SubmittedAnswer[]
): GradedAnswer[] {
  const byId = new Map(submitted.map((a) => [a.questionId, a]));

  return snapshots.map((q) => {
    const answer = byId.get(q.id);
    const selectedOption = answer?.selectedOption ?? null;
    return {
      questionId: q.id,
      selectedOption,
      elapsedMs: answer?.elapsedMs,
      isCorrect: selectedOption === q.correctOption,
    };
  });
}

export function computeSkillBreakdown(
  snapshots: QuestionSnapshot[],
  graded: GradedAnswer[]
): SkillBreakdownEntry[] {
  const correctById = new Map(graded.map((g) => [g.questionId, g.isCorrect]));
  const totals = new Map<SkillTag, { correct: number; total: number }>();

  for (const q of snapshots) {
    const bucket = totals.get(q.skillTag) ?? { correct: 0, total: 0 };
    bucket.total += 1;
    if (correctById.get(q.id)) bucket.correct += 1;
    totals.set(q.skillTag, bucket);
  }

  return Array.from(totals.entries())
    .map(([skill, { correct, total }]) => ({
      skill,
      correct,
      total,
      percent: total === 0 ? 0 : Math.round((correct / total) * 100),
    }))
    .sort((a, b) => a.skill.localeCompare(b.skill));
}

/**
 * Estimate a CEFR level from per-level accuracy rather than raw percentage.
 *
 * Walking from A1 upward:
 *   - a comfortable pass (>= 60%) provisionally places the learner AT that level
 *     and lets the walk test the next, higher level;
 *   - a borderline result (>= 35%) parks them at that level and stops climbing;
 *   - a clear miss (< 35%) caps the estimate just below the failing level.
 * Levels with no questions are skipped so sparse banks don't distort results.
 */
function accuracyByLevel(
  snapshots: QuestionSnapshot[],
  graded: GradedAnswer[]
): Map<CefrLevel, { correct: number; total: number }> {
  const correctById = new Map(graded.map((g) => [g.questionId, g.isCorrect]));
  const byLevel = new Map<CefrLevel, { correct: number; total: number }>();

  for (const q of snapshots) {
    const bucket = byLevel.get(q.cefrLevel) ?? { correct: 0, total: 0 };
    bucket.total += 1;
    if (correctById.get(q.id)) bucket.correct += 1;
    byLevel.set(q.cefrLevel, bucket);
  }
  return byLevel;
}

export function estimateCefr(
  snapshots: QuestionSnapshot[],
  graded: GradedAnswer[]
): CefrLevel {
  const byLevel = accuracyByLevel(snapshots, graded);

  let estimateIdx = 0;
  let placed = false;

  for (let i = 0; i < CEFR_ORDER.length; i++) {
    const stats = byLevel.get(CEFR_ORDER[i]);
    if (!stats || stats.total === 0) continue;

    const accuracy = stats.correct / stats.total;

    if (accuracy >= CEFR_THRESHOLDS.comfortable) {
      estimateIdx = i;
      placed = true;
    } else if (accuracy >= CEFR_THRESHOLDS.borderline) {
      estimateIdx = i;
      placed = true;
      break;
    } else {
      estimateIdx = placed ? Math.max(estimateIdx, i - 1) : Math.max(0, i - 1);
      break;
    }
  }

  return CEFR_ORDER[Math.min(Math.max(estimateIdx, 0), CEFR_ORDER.length - 1)];
}

/**
 * Says whether the test could actually see past the estimate. A learner who
 * passes the hardest level a test contains (say A2 on the Beginner preset) is
 * "at least" that level; one who misses the easiest level it contains (say B1
 * on Intermediate) is placed below anything they were tested on.
 */
export function estimateLevelBound(
  snapshots: QuestionSnapshot[],
  graded: GradedAnswer[],
  estimate: CefrLevel
): LevelBound {
  const byLevel = accuracyByLevel(snapshots, graded);
  const tested = CEFR_ORDER.filter((l) => (byLevel.get(l)?.total ?? 0) > 0);
  if (tested.length === 0) return "exact";

  const highest = tested[tested.length - 1];
  const top = byLevel.get(highest)!;
  if (
    estimate === highest &&
    highest !== CEFR_ORDER[CEFR_ORDER.length - 1] &&
    top.correct / top.total >= CEFR_THRESHOLDS.comfortable
  ) {
    return "atLeast";
  }
  if (cefrIndex(estimate) < cefrIndex(tested[0])) return "atMost";
  return "exact";
}

export function buildResult(
  snapshots: QuestionSnapshot[],
  submitted: SubmittedAnswer[]
): { result: TestResult; graded: GradedAnswer[] } {
  const graded = gradeAnswers(snapshots, submitted);
  const correctCount = graded.filter((g) => g.isCorrect).length;
  const totalCount = snapshots.length;
  const scorePercent =
    totalCount === 0 ? 0 : Math.round((correctCount / totalCount) * 100);

  const cefrEstimate = estimateCefr(snapshots, graded);
  const result: TestResult = {
    scorePercent,
    correctCount,
    totalCount,
    cefrEstimate,
    levelBound: estimateLevelBound(snapshots, graded, cefrEstimate),
    skillBreakdown: computeSkillBreakdown(snapshots, graded),
  };

  return { result, graded };
}

/** Weak skills (below 60%) sorted worst-first, used for AI feedback + tips. */
export function weakSkills(breakdown: SkillBreakdownEntry[]): SkillTag[] {
  return breakdown
    .filter((b) => b.total > 0 && b.percent < 60)
    .sort((a, b) => a.percent - b.percent)
    .map((b) => b.skill);
}

export { cefrIndex };
