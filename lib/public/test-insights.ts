import "server-only";
import { createHash } from "node:crypto";
import { groqChat } from "@/lib/ai/groq";
import { SKILL_LABEL } from "@/lib/public/test-config";
import { weakSkills } from "@/lib/public/test-scoring";
import type {
  GradedAnswer,
  QuestionSnapshot,
  TestResult,
} from "@/lib/public/test-types";

export interface InsightInput {
  testType: "general" | "profession";
  professionName: string | null;
  professionSlug: string | null;
  result: TestResult;
  snapshots: QuestionSnapshot[];
  graded: GradedAnswer[];
}

/** Coarse score bucket keeps the cache key stable for near-identical outcomes. */
function scoreBucket(percent: number): string {
  return String(Math.floor(percent / 10) * 10);
}

export function buildCacheKey(input: InsightInput): string {
  const weak = weakSkills(input.result.skillBreakdown).sort();
  const wrongIds = input.graded
    .filter((g) => !g.isCorrect)
    .map((g) => g.questionId)
    .sort();

  const payload = JSON.stringify({
    // v2: summaries cached before the Groq model fix may be fallback text.
    v: 2,
    t: input.testType,
    p: input.professionSlug ?? "general",
    c: input.result.cefrEstimate,
    b: input.result.levelBound ?? "exact",
    s: scoreBucket(input.result.scorePercent),
    w: weak,
    q: wrongIds,
  });

  return createHash("sha256").update(payload).digest("hex").slice(0, 40);
}

function fallbackInsight(input: InsightInput): string {
  const { result } = input;
  const weak = weakSkills(result.skillBreakdown);
  const context =
    input.testType === "profession" && input.professionName
      ? `your ${input.professionName} German`
      : "your general German";

  const weakPhrase =
    weak.length > 0
      ? `Your weakest area was ${weak
          .slice(0, 2)
          .map((s) => SKILL_LABEL[s].toLowerCase())
          .join(" and ")}, so focused practice there will move your level fastest.`
      : "Your skills were fairly balanced across the test, so keep reinforcing all areas evenly.";

  return (
    `You scored ${result.scorePercent}% (${result.correctCount} of ${result.totalCount}) on ${context}, ` +
    `which places you at an estimated ${result.cefrEstimate}${boundSuffix(result)} level. ${weakPhrase} ` +
    `Review the explanations for the questions you missed, then take another test in a week to track your progress.`
  );
}

function boundSuffix(result: InsightInput["result"]): string {
  return result.levelBound === "atLeast" ? " or higher" : result.levelBound === "atMost" ? " or lower" : "";
}

function buildPrompt(input: InsightInput): { system: string; user: string } {
  const { result } = input;
  const correctById = new Map(input.graded.map((g) => [g.questionId, g]));

  const wrong = input.snapshots
    .filter((q) => !correctById.get(q.id)?.isCorrect)
    .slice(0, 8)
    .map((q) => {
      const g = correctById.get(q.id);
      const options = [q.optionA, q.optionB, q.optionC, q.optionD];
      const chosen =
        g && g.selectedOption != null ? options[g.selectedOption] : "(skipped)";
      return [
        `Q (${q.cefrLevel}, ${SKILL_LABEL[q.skillTag]}): ${q.questionText}`,
        `Their answer: ${chosen}`,
        `Correct answer: ${options[q.correctOption]}`,
        q.explanation ? `Why: ${q.explanation}` : null,
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n");

  const breakdown = result.skillBreakdown
    .map((b) => `${SKILL_LABEL[b.skill]}: ${b.correct}/${b.total} (${b.percent}%)`)
    .join(", ");

  const contextLine =
    input.testType === "profession" && input.professionName
      ? `This was a profession-specific German test for: ${input.professionName}.`
      : "This was a general German proficiency test.";

  const system =
    "You are an expert German language examiner coaching migrant workers who are moving to Germany for employment. " +
    "You follow the CEFR framework. You write like a senior colleague on a shift — direct, warm, and specific. " +
    "Respond with ONE plain-text paragraph of exactly 3 to 5 sentences. " +
    "Never use markdown, bullet points, numbered lists, headings, or the word 'Overall'.";

  const user = [
    contextLine,
    `Estimated CEFR level: ${result.cefrEstimate}${boundSuffix(result)}` +
      (result.levelBound === "atLeast"
        ? " (the learner passed the hardest level this test contained, so they may be higher; suggest a harder test)."
        : result.levelBound === "atMost"
          ? " (the learner missed the easiest level this test contained; suggest an easier test)."
          : "."),
    `Score: ${result.scorePercent}% (${result.correctCount} of ${result.totalCount} correct).`,
    `Skill breakdown: ${breakdown || "n/a"}.`,
    "",
    wrong
      ? `Questions they got wrong (with context):\n${wrong}`
      : "They answered every question correctly — acknowledge this and suggest how to push to the next CEFR band.",
    "",
    "Write personalised feedback that:",
    "1) Opens by acknowledging their current level honestly.",
    "2) Names ONE concrete grammar or vocabulary pattern they missed — quote German if helpful.",
    "3) Connects the gap to their real workplace if this is a profession test.",
    "4) Ends with ONE specific action they can take this week.",
    "Maximum 90 words. Sound human, not like a chatbot.",
  ].join("\n");

  return { system, user };
}

export interface InsightResult {
  summary: string;
  cacheKey: string;
  source: "groq" | "fallback";
}

/**
 * Generate the AI insight. Caller is responsible for checking the cache first;
 * this only produces a fresh summary (Groq when available, deterministic
 * fallback otherwise) so the result page never breaks.
 */
export async function generateInsight(
  input: InsightInput
): Promise<InsightResult> {
  const cacheKey = buildCacheKey(input);
  const { system, user } = buildPrompt(input);

  const aiText = await groqChat({ system, user, temperature: 0.6, maxTokens: 320 });

  if (aiText) {
    return { summary: aiText, cacheKey, source: "groq" };
  }

  return { summary: fallbackInsight(input), cacheKey, source: "fallback" };
}
