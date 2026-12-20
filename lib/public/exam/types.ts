/** Mock exam parts. Writing is marked by the AI; speaking comes later. A1 and A2 have no grammar part. */
export type ExamSectionId = "lesen" | "hoeren" | "sprachbausteine" | "schreiben";

export interface ExamQuestion {
  /** The question or statement, in German. For gap texts, the gap number is implied by order. */
  prompt: string;
  options: string[];
  /** Index into `options` of the correct choice. */
  answer: number;
}

export interface ExamText {
  /** Shown above the text; for small ads, the letter (a, b, c …). */
  label?: string;
  title?: string;
  /** Paragraphs separated by a blank line. */
  body: string;
}

export interface AudioLine {
  /** Set for dialogues; each speaker gets a different voice or pitch. */
  speaker?: string;
  text: string;
}

export interface ExamAudio {
  lines: AudioLine[];
  /** How often it may be played, as in the real exam (usually 1 or 2). */
  plays: number;
}

/** One stimulus (text, ads, audio or gap text) and the questions about it. */
export interface ExamGroup {
  texts?: ExamText[];
  audio?: ExamAudio;
  /** A text with numbered gaps written as [1], [2] … matching the question order. */
  gapText?: string;
  questions: ExamQuestion[];
}

export interface ExamPart {
  title: string;
  /** What to do, in English. */
  instructions: string;
  groups: ExamGroup[];
}

/** One free writing task, marked by the AI against the B1 criteria. */
export interface WritingTask {
  /** Stable id, unique within the mock. */
  id: string;
  title: string;
  /** What kind of text and which register the learner must use. */
  textType: string;
  register: "informal" | "formal" | "neutral";
  /** The situation, in German, as the exam paper states it. */
  situation: string;
  /** Content points the text must cover, in German. */
  points: string[];
  /** Target length in words (the exam says "circa"). */
  words: number;
  /** Suggested minutes for this task within the section time. */
  minutes: number;
}

export interface ExamSection {
  id: ExamSectionId;
  title: string;
  titleDe: string;
  minutes: number;
  /** Choice questions; empty for the writing section. */
  parts: ExamPart[];
  /** Set only on the writing section. */
  writing?: WritingTask[];
}

export type ExamLevel = "A1" | "A2" | "B1" | "B2" | "C1";

/**
 * How the result is passed. A1 and A2 exams usually count the total score;
 * from B1 on each part (module) must be passed on its own.
 */
export type PassRule = "total" | "each-part";

export interface MockExam {
  slug: string;
  level: ExamLevel;
  title: string;
  description: string;
  sections: ExamSection[];
}
