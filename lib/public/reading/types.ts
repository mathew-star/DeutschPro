import type { CategoryKey } from "@/lib/design/tokens";

/** Levels the reading pilot covers. */
export type ReadingLevel = "A2" | "B1";

export interface ReadingQuestion {
  /** The question, in German. */
  prompt: string;
  /** Two choices (Richtig/Falsch) or three (multiple choice). */
  options: string[];
  /** Index into `options` of the one correct choice. */
  answer: number;
  /** Short English reason shown after checking, when the answer needs one. */
  reason?: string;
}

export interface KeyWord {
  de: string;
  en: string;
}

export interface ReadingStory {
  /** URL segment, unique within its profession. */
  slug: string;
  level: ReadingLevel;
  title: string;
  titleEn: string;
  /** The German story as learners read it. */
  text: string;
  /** English translation, shown after the questions are checked. */
  textEn: string;
  questions: ReadingQuestion[];
  keyWords: KeyWord[];
}

export interface ReadingProfession {
  /** Same slug as the profession's test and vocabulary pages. */
  slug: string;
  nameEn: string;
  nameDe: string;
  category: CategoryKey;
  intro: string;
  stories: ReadingStory[];
}
