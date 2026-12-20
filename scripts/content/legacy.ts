/**
 * Turns the learning content that used to live in TypeScript files into rows
 * for the content tables (db/schema/content.ts). Pure: no database, no clock.
 * Every jsonb body is validated with lib/content/schemas.ts, so a malformed
 * item stops the import before anything is written.
 *
 * Delete this module (and the legacy files) once each content type is read
 * from the database and verified; see docs/plans/learning-platform-plan.md.
 */
import { z } from "zod";
import { GRAMMAR_TOPICS, GRAMMAR_PATH } from "../../lib/public/grammar";
import { LISTENING_PROFESSIONS, READING_PROFESSIONS, type ReadingProfession } from "../../lib/public/reading";
import { CHALLENGES } from "../../lib/public/challenge";
import { ROADMAP } from "../../lib/public/roadmap";
import { MOCK_EXAMS, PASS_RATE } from "../../lib/public/exam";
import {
  chainStepsSchema,
  examGroupsSchema,
  exerciseOptionsSchema,
  keyWordsSchema,
  lessonBodySchema,
  roadmapToolsSchema,
  stringListSchema,
  writingTasksSchema,
} from "../../lib/content/schemas";

type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface ExerciseSeed {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string | null;
  sortOrder: number;
  groupIndex: number | null;
}

export interface LessonSeed {
  slug: string;
  level: Level;
  title: string;
  question: string;
  summary: string;
  body: z.infer<typeof lessonBodySchema>;
  sortOrder: number;
  exercises: ExerciseSeed[];
}

export interface StorySeed {
  kind: "reading" | "listening";
  professionSlug: string;
  slug: string;
  level: Level;
  title: string;
  titleEn: string;
  textDe: string;
  textEn: string;
  keyWords: z.infer<typeof keyWordsSchema>;
  sortOrder: number;
  exercises: ExerciseSeed[];
}

export interface StoryIntroSeed {
  kind: "reading" | "listening";
  professionSlug: string;
  intro: string;
}

export interface ChallengeSeed {
  slug: string;
  word: string;
  translation: string;
  trade: string;
  badge: string | null;
  steps: z.infer<typeof chainStepsSchema>;
  sentenceDe: string;
  sentenceEn: string;
  context: string;
  sortOrder: number;
}

export interface RoadmapItemSeed {
  key: string;
  kind: "grammar" | "vocabulary";
  title: string;
  lessonSlug: string | null;
  sortOrder: number;
}

export interface RoadmapLevelSeed {
  level: Level;
  name: string;
  tagline: string;
  color: string;
  hoursMin: number;
  hoursMax: number;
  canDo: string[];
  exams: string[];
  tools: z.infer<typeof roadmapToolsSchema>;
  sortOrder: number;
  items: RoadmapItemSeed[];
}

export interface ExamPartSeed {
  title: string;
  instructions: string;
  groups: z.infer<typeof examGroupsSchema>;
  sortOrder: number;
  exercises: ExerciseSeed[];
}

export interface ExamSectionSeed {
  section: "lesen" | "hoeren" | "sprachbausteine" | "schreiben";
  title: string;
  titleDe: string;
  minutes: number;
  sortOrder: number;
  writingTasks: z.infer<typeof writingTasksSchema> | null;
  parts: ExamPartSeed[];
}

export interface MockExamSeed {
  slug: string;
  level: Level;
  title: string;
  description: string;
  passPercent: number;
  sortOrder: number;
  sections: ExamSectionSeed[];
}

export interface ContentSeed {
  lessons: LessonSeed[];
  stories: StorySeed[];
  storyIntros: StoryIntroSeed[];
  challenges: ChallengeSeed[];
  roadmap: RoadmapLevelSeed[];
  mockExams: MockExamSeed[];
}

function exercise(
  q: { prompt: string; options: readonly string[]; answer: number; explanation?: string; reason?: string },
  sortOrder: number,
  groupIndex: number | null = null
): ExerciseSeed {
  const options = exerciseOptionsSchema.parse([...q.options]);
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= options.length) {
    throw new Error(`Answer index ${q.answer} is out of range for "${q.prompt}"`);
  }
  return {
    prompt: q.prompt,
    options,
    correctIndex: q.answer,
    explanation: q.explanation ?? q.reason ?? null,
    sortOrder,
    groupIndex,
  };
}

function lessonSlugFromHref(href: string | undefined): string | null {
  const prefix = `${GRAMMAR_PATH}/`;
  return href?.startsWith(prefix) ? href.slice(prefix.length) : null;
}

function storiesFor(kind: "reading" | "listening", professions: readonly ReadingProfession[]) {
  const stories: StorySeed[] = [];
  const intros: StoryIntroSeed[] = [];
  for (const profession of professions) {
    intros.push({ kind, professionSlug: profession.slug, intro: profession.intro });
    profession.stories.forEach((story, i) => {
      stories.push({
        kind,
        professionSlug: profession.slug,
        slug: story.slug,
        level: story.level,
        title: story.title,
        titleEn: story.titleEn,
        textDe: story.text,
        textEn: story.textEn,
        keyWords: keyWordsSchema.parse(story.keyWords),
        sortOrder: i,
        exercises: story.questions.map((q, qi) => exercise(q, qi)),
      });
    });
  }
  return { stories, intros };
}

/** Everything the import writes, built from the legacy TypeScript content. */
export function buildLegacyContent(): ContentSeed {
  const lessons: LessonSeed[] = GRAMMAR_TOPICS.map((topic, i) => ({
    slug: topic.slug,
    level: topic.level,
    title: topic.title,
    question: topic.question,
    summary: topic.summary,
    body: lessonBodySchema.parse(topic.sections),
    sortOrder: i,
    exercises: topic.questions.map((q, qi) => exercise(q, qi)),
  }));

  const reading = storiesFor("reading", READING_PROFESSIONS);
  const listening = storiesFor("listening", LISTENING_PROFESSIONS);

  const challenges: ChallengeSeed[] = CHALLENGES.map((c, i) => ({
    slug: c.slug,
    word: c.word,
    translation: c.en,
    trade: c.trade,
    badge: c.badge ?? null,
    steps: chainStepsSchema.parse(c.steps.map((s) => ({ de: s.de, en: s.en }))),
    sentenceDe: c.sentenceDe,
    sentenceEn: c.sentenceEn,
    context: c.context,
    sortOrder: i,
  }));

  const roadmap: RoadmapLevelSeed[] = ROADMAP.map((level, i) => ({
    level: level.id,
    name: level.name,
    tagline: level.tagline,
    color: level.color,
    hoursMin: level.hours[0],
    hoursMax: level.hours[1],
    canDo: stringListSchema.parse(level.canDo),
    exams: stringListSchema.parse(level.exams),
    tools: roadmapToolsSchema.parse(level.tools),
    sortOrder: i,
    items: [
      ...level.grammar.map((item, ii) => ({
        key: item.id,
        kind: "grammar" as const,
        title: item.title,
        lessonSlug: lessonSlugFromHref(item.href),
        sortOrder: ii,
      })),
      ...level.vocabulary.map((item, ii) => ({
        key: item.id,
        kind: "vocabulary" as const,
        title: item.title,
        lessonSlug: null,
        sortOrder: ii,
      })),
    ],
  }));

  const mockExams: MockExamSeed[] = MOCK_EXAMS.map((mock, i) => ({
    slug: mock.slug,
    level: mock.level,
    title: mock.title,
    description: mock.description,
    passPercent: Math.round(PASS_RATE * 100),
    sortOrder: i,
    // Speaking is marked live from the browser; the content database has no table for it.
    sections: mock.sections
      .filter((section): section is typeof section & { id: ExamSectionSeed["section"] } => section.id !== "sprechen")
      .map((section, si) => ({
      section: section.id,
      title: section.title,
      titleDe: section.titleDe,
      minutes: section.minutes,
      sortOrder: si,
      writingTasks: section.writing ? writingTasksSchema.parse(section.writing) : null,
      parts: section.parts.map((part, pi) => ({
        title: part.title,
        instructions: part.instructions,
        // Questions (with answers) leave the group and become exercises.
        groups: examGroupsSchema.parse(
          part.groups.map(({ texts, audio, gapText }) => ({ texts, audio, gapText }))
        ),
        sortOrder: pi,
        exercises: part.groups.flatMap((group, gi) => group.questions.map((q, qi) => exercise(q, qi, gi))),
      })),
    })),
  }));

  return {
    lessons,
    stories: [...reading.stories, ...listening.stories],
    storyIntros: [...reading.intros, ...listening.intros],
    challenges,
    roadmap,
    mockExams,
  };
}
