import { describe, expect, it } from "vitest";
import { buildResult, estimateCefr, estimateLevelBound } from "@/lib/public/test-scoring";
import { levelBoundNote } from "@/lib/public/test-config";
import { levelFeedbackSchema } from "@/lib/public/test-validation";
import type { CefrLevel } from "@/lib/admin/types";
import type { GradedAnswer, QuestionSnapshot } from "@/lib/public/test-types";

/** Builds a test from "level:correct/total" specs, e.g. "A1:4/5". */
function exam(...specs: string[]) {
  const snapshots: QuestionSnapshot[] = [];
  const graded: GradedAnswer[] = [];
  for (const spec of specs) {
    const [level, frac] = spec.split(":");
    const [correct, total] = frac.split("/").map(Number);
    for (let i = 0; i < total; i++) {
      const id = `${level}-${i}`;
      snapshots.push({
        id,
        questionText: "q",
        optionA: "a",
        optionB: "b",
        optionC: "c",
        optionD: "d",
        correctOption: 0,
        explanation: "",
        cefrLevel: level as CefrLevel,
        skillTag: "grammar",
      });
      graded.push({ questionId: id, selectedOption: i < correct ? 0 : 1, isCorrect: i < correct });
    }
  }
  return { snapshots, graded };
}

function bound(...specs: string[]) {
  const { snapshots, graded } = exam(...specs);
  const level = estimateCefr(snapshots, graded);
  return { level, bound: estimateLevelBound(snapshots, graded, level) };
}

describe("estimateLevelBound", () => {
  it("flags a strong learner on the Beginner preset as A2 or higher", () => {
    expect(bound("A1:5/5", "A2:5/5")).toEqual({ level: "A2", bound: "atLeast" });
  });

  it("flags an Intermediate run that aces B2 as B2 or higher", () => {
    expect(bound("B1:5/5", "B2:5/5")).toEqual({ level: "B2", bound: "atLeast" });
  });

  it("is exact when the learner stops climbing inside the test", () => {
    expect(bound("A1:5/5", "A2:1/5")).toEqual({ level: "A1", bound: "exact" });
    expect(bound("A1:5/5", "A2:2/5")).toEqual({ level: "A2", bound: "exact" });
  });

  it("is exact for a borderline result at the top level (not a comfortable pass)", () => {
    expect(bound("A1:5/5", "A2:2/5").bound).toBe("exact");
  });

  it("flags a learner who misses the easiest level of an Intermediate run as 'or lower'", () => {
    expect(bound("B1:0/5", "B2:0/5")).toEqual({ level: "A2", bound: "atMost" });
  });

  it("does not flag A1 when the learner misses A1 (nothing lower exists)", () => {
    expect(bound("A1:0/5", "A2:0/5")).toEqual({ level: "A1", bound: "exact" });
  });

  it("never says 'or higher' for C2", () => {
    expect(bound("C1:5/5", "C2:5/5")).toEqual({ level: "C2", bound: "exact" });
  });

  it("is exact for a mixed test that finds the ceiling", () => {
    expect(bound("A1:3/3", "A2:3/3", "B1:3/3", "B2:0/3", "C1:0/3", "C2:0/3")).toEqual({
      level: "B1",
      bound: "exact",
    });
  });

  it("is carried on the built result", () => {
    const { snapshots, graded } = exam("A1:5/5", "A2:5/5");
    const submitted = graded.map((g) => ({ questionId: g.questionId, selectedOption: g.selectedOption }));
    expect(buildResult(snapshots, submitted).result.levelBound).toBe("atLeast");
  });
});

describe("levelBoundNote", () => {
  it("suggests the next harder preset", () => {
    expect(levelBoundNote("A2", "atLeast")).toMatchObject({ suffix: "or higher" });
    expect(levelBoundNote("A2", "atLeast")?.hint).toContain("Intermediate");
    expect(levelBoundNote("B2", "atLeast")?.hint).toContain("Advanced");
  });

  it("suggests an easier preset", () => {
    expect(levelBoundNote("A2", "atMost")).toMatchObject({ suffix: "or lower" });
    expect(levelBoundNote("A2", "atMost")?.hint).toContain("Beginner");
  });

  it("is silent for exact or old results", () => {
    expect(levelBoundNote("B1", "exact")).toBeNull();
    expect(levelBoundNote("B1", undefined)).toBeNull();
  });
});

describe("levelFeedbackSchema", () => {
  const token = "6f1c2b9e-2d4a-4b8e-9c1f-0a1b2c3d4e5f";

  it("accepts a rating with an optional comment, trimming blanks to null", () => {
    expect(levelFeedbackSchema.parse({ token, rating: "too_low", comment: "  " })).toEqual({
      token,
      rating: "too_low",
      comment: null,
    });
    expect(levelFeedbackSchema.parse({ token, rating: "accurate" }).comment).toBeNull();
  });

  it.each([
    ["bad rating", { token, rating: "great" }],
    ["bad token", { token: "nope", rating: "accurate" }],
    ["long comment", { token, rating: "accurate", comment: "x".repeat(501) }],
  ])("rejects %s", (_l, input) => {
    expect(levelFeedbackSchema.safeParse(input).success).toBe(false);
  });
});
