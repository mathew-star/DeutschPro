import { A1_MOCK_1 } from "./a1-mock-1";
import { A1_MOCK_2 } from "./a1-mock-2";
import { A2_MOCK_1 } from "./a2-mock-1";
import { A2_MOCK_2 } from "./a2-mock-2";
import { B1_MOCK_1 } from "./b1-mock-1";
import { B1_MOCK_2 } from "./b1-mock-2";
import { B2_MOCK_1 } from "./b2-mock-1";
import { B2_MOCK_2 } from "./b2-mock-2";
import { C1_MOCK_1 } from "./c1-mock-1";
import { C1_MOCK_2 } from "./c1-mock-2";
import { PFLEGE_MOCK_1 } from "./pflege-mock-1";
import type { ExamLevel, ExamQuestion, ExamSection, ExamSectionId, MockExam, PassRule } from "./types";

export type * from "./types";

/** In level order, A1 first; within a level, mock 1 first. Job-specific mocks (Pflege) come last. */
export const MOCK_EXAMS: MockExam[] = [
  A1_MOCK_1,
  A1_MOCK_2,
  A2_MOCK_1,
  A2_MOCK_2,
  B1_MOCK_1,
  B1_MOCK_2,
  B2_MOCK_1,
  B2_MOCK_2,
  C1_MOCK_1,
  C1_MOCK_2,
  PFLEGE_MOCK_1,
];

export const EXAM_PATH = "/exam";
export const mockExamPath = (mock: string) => `${EXAM_PATH}/${mock}`;
export const examSectionPath = (mock: string, section: ExamSectionId) => `${EXAM_PATH}/${mock}/${section}`;

/** Share of points needed to pass; most exams from A1 to C1 use 60%. */
export const PASS_RATE = 0.6;

export function passRule(level: ExamLevel): PassRule {
  return level === "A1" || level === "A2" ? "total" : "each-part";
}

export function getMockExam(slug: string): MockExam | null {
  return MOCK_EXAMS.find((m) => m.slug === slug) ?? null;
}

export function getExamSection(mockSlug: string, sectionId: string): { mock: MockExam; section: ExamSection } | null {
  const mock = getMockExam(mockSlug);
  const section = mock?.sections.find((s) => s.id === sectionId);
  return mock && section ? { mock, section } : null;
}

export function allExamSectionParams(): { mock: string; section: ExamSectionId }[] {
  return MOCK_EXAMS.flatMap((m) => m.sections.map((s) => ({ mock: m.slug, section: s.id })));
}

/** Every question of a section in display order; its index is the question number minus one. */
export function sectionQuestions(section: ExamSection): ExamQuestion[] {
  return section.parts.flatMap((p) => p.groups.flatMap((g) => g.questions));
}

export interface SectionScore {
  correct: number;
  total: number;
  passed: boolean;
}

export function scoreSection(section: ExamSection, answers: (number | null)[]): SectionScore {
  const questions = sectionQuestions(section);
  const correct = questions.filter((q, i) => answers[i] === q.answer).length;
  return { correct, total: questions.length, passed: correct / questions.length >= PASS_RATE };
}

export const percent = (s: { correct: number; total: number }) => Math.round((s.correct / s.total) * 100);

/** Splits a gap text into plain strings and gap numbers. */
export function splitGapText(text: string): (string | number)[] {
  return text.split(/\[(\d+)\]/).map((piece, i) => (i % 2 === 1 ? Number(piece) : piece));
}

/** Short size line for a section: "15 questions" or "3 tasks". */
export function sectionSummary(section: ExamSection): string {
  const tasks = section.speaking ?? section.writing;
  if (tasks) return `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
  const n = sectionQuestions(section).length;
  return `${n} ${n === 1 ? "question" : "questions"}`;
}
