import { describe, expect, it } from "vitest";
import { BASICS_QUIZ } from "@/lib/public/basics";
import { BASICS_QUIZ_TRANSLATIONS, basicsQuiz } from "@/lib/public/basics-quiz-i18n";

describe("basics quiz translations", () => {
  it("has every question in every language", () => {
    for (const questions of Object.values(BASICS_QUIZ_TRANSLATIONS)) expect(questions).toHaveLength(BASICS_QUIZ.length);
  });

  it("keeps the answers and the number of options", () => {
    for (const lang of ["ml", "tr", "bs", "hi"] as const) {
      basicsQuiz(lang).forEach((q, i) => {
        expect(q.answer).toBe(BASICS_QUIZ[i].answer);
        expect(q.options).toHaveLength(BASICS_QUIZ[i].options.length);
        expect(q.prompt).not.toBe(BASICS_QUIZ[i].prompt);
      });
    }
  });

  it("returns the English quiz unchanged", () => {
    expect(basicsQuiz("en")).toBe(BASICS_QUIZ);
  });
});
