import { B1_MOCK_1 } from "./b1-mock-1";
import type { ExamQuestion, ExamSection, ExamSectionId, MockExam } from "./types";

export type * from "./types";

export const MOCK_EXAMS: MockExam[] = [B1_MOCK_1];

export const EXAM_PATH = "/exam";
export const mockExamPath = (mock: string) => `${EXAM_PATH}/${mock}`;
export const examSectionPath = (mock: string, section: ExamSectionId) => `${EXAM_PATH}/${mock}/${section}`;

/** Share of points needed to pass a part; most B1 exams use 60%. */
export const PASS_RATE = 0.6;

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
  if (section.writing) return `${section.writing.length} ${section.writing.length === 1 ? "task" : "tasks"}`;
  const n = sectionQuestions(section).length;
  return `${n} ${n === 1 ? "question" : "questions"}`;
}
