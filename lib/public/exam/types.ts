/** The three automatically marked parts of the mock exam. Writing and speaking come later. */
export type ExamSectionId = "lesen" | "hoeren" | "sprachbausteine";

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

export interface ExamSection {
  id: ExamSectionId;
  title: string;
  titleDe: string;
  minutes: number;
  parts: ExamPart[];
}

export interface MockExam {
  slug: string;
  level: "B1";
  title: string;
  description: string;
  sections: ExamSection[];
}
