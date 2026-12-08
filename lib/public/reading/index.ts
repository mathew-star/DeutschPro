import { LISTENING_PROFESSIONS } from "./listening-stories";
import { READING_PROFESSIONS } from "./stories";
import type { ReadingProfession, ReadingQuestion, ReadingStory } from "./types";

export type { KeyWord, ReadingLevel, ReadingProfession, ReadingQuestion, ReadingStory } from "./types";
export { LISTENING_PROFESSIONS, READING_PROFESSIONS };

/**
 * Two kinds of practice: stories read on screen, and different stories heard
 * with the text hidden. Both use the same professions and the same shape.
 */
export type PracticeMode = "reading" | "listening";

export const PRACTICE_PROFESSIONS: Record<PracticeMode, ReadingProfession[]> = {
  reading: READING_PROFESSIONS,
  listening: LISTENING_PROFESSIONS,
};

export const PRACTICE_PATH: Record<PracticeMode, string> = {
  reading: "/reading",
  listening: "/listening",
};
export const practiceProfessionPath = (mode: PracticeMode, profession: string) =>
  `${PRACTICE_PATH[mode]}/${profession}`;
export const practiceStoryPath = (mode: PracticeMode, profession: string, story: string) =>
  `${PRACTICE_PATH[mode]}/${profession}/${story}`;

export const READING_PATH = PRACTICE_PATH.reading;
export const LISTENING_PATH = PRACTICE_PATH.listening;
export const readingProfessionPath = (profession: string) => practiceProfessionPath("reading", profession);
export const readingStoryPath = (profession: string, story: string) =>
  practiceStoryPath("reading", profession, story);

export function getPracticeProfession(mode: PracticeMode, slug: string): ReadingProfession | null {
  return PRACTICE_PROFESSIONS[mode].find((p) => p.slug === slug) ?? null;
}

export function getReadingProfession(slug: string): ReadingProfession | null {
  return getPracticeProfession("reading", slug);
}

export interface StoryLookup {
  profession: ReadingProfession;
  story: ReadingStory;
  /** The next story in the same profession, if any. */
  next: ReadingStory | null;
}

export function getPracticeStory(mode: PracticeMode, professionSlug: string, storySlug: string): StoryLookup | null {
  const profession = getPracticeProfession(mode, professionSlug);
  if (!profession) return null;
  const index = profession.stories.findIndex((s) => s.slug === storySlug);
  if (index === -1) return null;
  return {
    profession,
    story: profession.stories[index],
    next: profession.stories[index + 1] ?? null,
  };
}

export function getReadingStory(professionSlug: string, storySlug: string): StoryLookup | null {
  return getPracticeStory("reading", professionSlug, storySlug);
}

/** Every profession/story pair of one mode, for static generation and the sitemap. */
export function allPracticeStoryParams(mode: PracticeMode): { profession: string; story: string }[] {
  return PRACTICE_PROFESSIONS[mode].flatMap((p) => p.stories.map((s) => ({ profession: p.slug, story: s.slug })));
}

export function allReadingStoryParams(): { profession: string; story: string }[] {
  return allPracticeStoryParams("reading");
}

export function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

/** One entry per question: the chosen option index, or null when unanswered. */
export type ReadingAnswers = (number | null)[];

export interface ReadingScore {
  correct: number;
  total: number;
  /** Per question: was the chosen option the right one? */
  results: boolean[];
}

export function scoreReading(questions: ReadingQuestion[], answers: ReadingAnswers): ReadingScore {
  const results = questions.map((q, i) => answers[i] === q.answer);
  return { correct: results.filter(Boolean).length, total: questions.length, results };
}

/**
 * Splits a story into sentences for read-aloud. Browsers cut off long
 * utterances (Chrome stops after about 15 seconds), so the story is spoken
 * one sentence at a time. A closing quotation mark stays with its sentence.
 */
export function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?][“”"]?)\s+(?=[A-ZÄÖÜ„"“])/)
    .map((s) => s.trim())
    .filter(Boolean);
}
