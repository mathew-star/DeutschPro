import { describe, expect, it } from "vitest";
import {
  MOCK_EXAMS,
  PASS_RATE,
  allExamSectionParams,
  getExamSection,
  getMockExam,
  scoreSection,
  sectionQuestions,
  sectionSummary,
  splitGapText,
} from "@/lib/public/exam";

describe("mock exam content", () => {
  it.each(MOCK_EXAMS.map((m) => [m.slug, m] as const))("%s is well formed", (_slug, m) => {
    expect(m.sections.map((s) => s.id)).toEqual(["lesen", "hoeren", "sprachbausteine", "schreiben"]);
    for (const section of m.sections) {
      expect(section.minutes).toBeGreaterThan(0);
      if (section.writing) {
        expect(section.parts).toHaveLength(0);
        expect(section.writing.length).toBeGreaterThan(0);
        expect(section.writing.reduce((n, w) => n + w.minutes, 0)).toBe(section.minutes);
        for (const w of section.writing) {
          expect(w.points.length).toBeGreaterThan(0);
          expect(w.words).toBeGreaterThanOrEqual(30);
          expect(w.id).toMatch(/^[a-z0-9-]+$/);
        }
        continue;
      }
      expect(sectionQuestions(section).length).toBeGreaterThanOrEqual(10);
      for (const part of section.parts) {
        for (const group of part.groups) {
          expect(group.questions.length).toBeGreaterThan(0);
          for (const q of group.questions) {
            expect(q.options.length).toBeGreaterThanOrEqual(2);
            expect(new Set(q.options).size).toBe(q.options.length);
            expect(q.answer).toBeGreaterThanOrEqual(0);
            expect(q.answer).toBeLessThan(q.options.length);
          }
          if (group.audio) {
            expect([1, 2]).toContain(group.audio.plays);
            expect(group.audio.lines.length).toBeGreaterThan(0);
          }
          if (group.gapText) {
            const gaps = splitGapText(group.gapText).filter((p): p is number => typeof p === "number");
            expect(gaps).toEqual(group.questions.map((_, i) => i + 1));
          }
        }
      }
    }
  });

  it("only uses listening audio in the listening section", () => {
    for (const m of MOCK_EXAMS) {
      for (const s of m.sections) {
        const hasAudio = s.parts.some((p) => p.groups.some((g) => g.audio));
        expect(hasAudio).toBe(s.id === "hoeren");
      }
    }
  });

  it("does not put every answer on the same option", () => {
    for (const m of MOCK_EXAMS) {
      for (const s of m.sections.filter((x) => !x.writing)) {
        const answers = new Set(sectionQuestions(s).map((q) => q.answer));
        expect(answers.size).toBeGreaterThan(1);
      }
    }
  });
});

describe("lookups", () => {
  it("finds sections and lists static params", () => {
    expect(getMockExam("b1-1")?.level).toBe("B1");
    expect(getExamSection("b1-1", "hoeren")?.section.titleDe).toBe("Hören");
    expect(getExamSection("b1-1", "nope")).toBeNull();
    expect(getMockExam("nope")).toBeNull();
    expect(allExamSectionParams()).toContainEqual({ mock: "b1-1", section: "lesen" });
    expect(allExamSectionParams()).toContainEqual({ mock: "b1-1", section: "schreiben" });
    const [lesen, , , schreiben] = MOCK_EXAMS[0].sections;
    expect(sectionSummary(lesen)).toBe("15 questions");
    expect(sectionSummary(schreiben)).toBe("3 tasks");
  });
});

describe("scoreSection", () => {
  const section = MOCK_EXAMS[0].sections[2];
  const questions = sectionQuestions(section);

  it("gives full marks for all correct answers", () => {
    const s = scoreSection(section, questions.map((q) => q.answer));
    expect(s).toEqual({ correct: questions.length, total: questions.length, passed: true });
  });

  it("fails below the pass line and counts unanswered as wrong", () => {
    const needed = Math.ceil(questions.length * PASS_RATE);
    const answers = questions.map((q, i) => (i < needed - 1 ? q.answer : null));
    const s = scoreSection(section, answers);
    expect(s.correct).toBe(needed - 1);
    expect(s.passed).toBe(false);
  });

  it("passes exactly at the pass line", () => {
    const needed = Math.ceil(questions.length * PASS_RATE);
    const answers = questions.map((q, i) => (i < needed ? q.answer : null));
    expect(scoreSection(section, answers).passed).toBe(true);
  });
});

describe("splitGapText", () => {
  it("splits text and gap numbers", () => {
    expect(splitGapText("Ich freue mich, [1] du kommst, [2] ich habe Zeit.")).toEqual([
      "Ich freue mich, ",
      1,
      " du kommst, ",
      2,
      " ich habe Zeit.",
    ]);
  });
});
