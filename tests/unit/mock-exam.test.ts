import { describe, expect, it } from "vitest";
import {
  MOCK_EXAMS,
  PASS_RATE,
  allExamSectionParams,
  getExamSection,
  getMockExam,
  passRule,
  scoreSection,
  sectionQuestions,
  sectionSummary,
  splitGapText,
} from "@/lib/public/exam";

describe("mock exam content", () => {
  it.each(MOCK_EXAMS.map((m) => [m.slug, m] as const))("%s is well formed", (_slug, m) => {
    // A1 and A2 exams have no grammar part, as in the real exams.
    const expected =
      m.level === "A1" || m.level === "A2"
        ? ["lesen", "hoeren", "schreiben", "sprechen"]
        : ["lesen", "hoeren", "sprachbausteine", "schreiben", "sprechen"];
    expect(m.sections.map((s) => s.id)).toEqual(expected);
    for (const section of m.sections) {
      expect(section.minutes).toBeGreaterThan(0);
      if (section.speaking) {
        expect(section.id).toBe("sprechen");
        expect(section.parts).toHaveLength(0);
        expect(section.speaking.length).toBeGreaterThan(0);
        expect(section.speaking.reduce((n, w) => n + w.minutes, 0)).toBe(section.minutes);
        for (const task of section.speaking) {
          expect(task.points.length).toBeGreaterThan(0);
          expect(task.seconds).toBeGreaterThanOrEqual(15);
          expect(task.id.startsWith(`${m.slug}-s`)).toBe(true);
          expect(task.id).toMatch(/^[a-z0-9-]+$/);
          if (task.kind === "dialogue") {
            expect(task.examiner?.length ?? 0).toBeGreaterThanOrEqual(2);
            expect(task.examiner!.length).toBeLessThanOrEqual(6);
          } else {
            expect(task.examiner).toBeUndefined();
          }
        }
        continue;
      }
      if (section.writing) {
        expect(section.parts).toHaveLength(0);
        expect(section.writing.length).toBeGreaterThan(0);
        expect(section.writing.reduce((n, w) => n + w.minutes, 0)).toBe(section.minutes);
        for (const w of section.writing) {
          expect(w.points.length).toBeGreaterThan(0);
          expect(w.words).toBeGreaterThanOrEqual(30);
          expect(w.id.startsWith(`${m.slug}-`)).toBe(true);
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
      for (const s of m.sections.filter((x) => !x.writing && !x.speaking)) {
        const answers = new Set(sectionQuestions(s).map((q) => q.answer));
        expect(answers.size).toBeGreaterThan(1);
      }
    }
  });
});

describe("levels", () => {
  it("offers two mocks per level from A1 to C1, in order, then the Pflege mock", () => {
    expect(MOCK_EXAMS.map((m) => m.slug)).toEqual([
      "a1-1",
      "a1-2",
      "a2-1",
      "a2-2",
      "b1-1",
      "b1-2",
      "b2-1",
      "b2-2",
      "c1-1",
      "c1-2",
      "pflege-1",
    ]);
    for (const m of MOCK_EXAMS.filter((x) => !x.slug.startsWith("pflege"))) {
      expect(m.slug.startsWith(m.level.toLowerCase())).toBe(true);
    }
    expect(new Set(MOCK_EXAMS.map((m) => m.title)).size).toBe(MOCK_EXAMS.length);
  });

  it("keeps the second mocks the same shape as the first", () => {
    for (const level of ["A1", "A2", "B1", "B2", "C1"]) {
      const [first, second] = MOCK_EXAMS.filter((m) => m.level === level);
      const shape = (m: typeof first) =>
        m.sections.map((s) => ({
          id: s.id,
          minutes: s.minutes,
          parts: s.parts.map((p) => p.groups.map((g) => g.questions.length)),
          writing: s.writing?.map((w) => [w.words, w.minutes]),
          speaking: s.speaking?.map((t) => [t.kind, t.seconds, t.minutes]),
        }));
      expect(shape(second)).toEqual(shape(first));
    }
  });

  it("passes A1 and A2 on the total, later levels part by part", () => {
    expect(passRule("A1")).toBe("total");
    expect(passRule("A2")).toBe("total");
    expect(passRule("B1")).toBe("each-part");
    expect(passRule("C1")).toBe("each-part");
  });

  it("asks for more writing at higher levels", () => {
    const words = (slug: string) => Math.max(...(getMockExam(slug)?.sections.flatMap((s) => s.writing ?? []).map((w) => w.words) ?? [0]));
    expect(words("a1-1")).toBeLessThan(words("b1-1"));
    expect(words("b1-1")).toBeLessThan(words("b2-1"));
    expect(words("b2-1")).toBeLessThan(words("c1-1"));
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
    const [lesen, , , schreiben] = getMockExam("b1-1")!.sections;
    expect(sectionSummary(lesen)).toBe("15 questions");
    expect(sectionSummary(schreiben)).toBe("3 tasks");
    expect(allExamSectionParams()).toContainEqual({ mock: "c1-1", section: "sprechen" });
    expect(sectionSummary(getExamSection("b2-1", "sprechen")!.section)).toBe("2 tasks");
  });
});

describe("scoreSection", () => {
  const section = getMockExam("b1-1")!.sections[2];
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

describe("Pflege mock exam", () => {
  it("follows the B1·B2 Pflege layout: 18 reading, 23 listening and 18 language items", () => {
    const m = getMockExam("pflege-1")!;
    const count = (id: string) => sectionQuestions(m.sections.find((s) => s.id === id)!).length;
    expect(count("lesen")).toBe(18);
    expect(count("hoeren")).toBe(23);
    expect(count("sprachbausteine")).toBe(18);
    expect(m.sections.find((s) => s.id === "schreiben")!.writing).toHaveLength(1);
    expect(m.sections.find((s) => s.id === "sprechen")!.speaking).toHaveLength(3);
  });
});
