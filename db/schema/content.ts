import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  smallint,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import type { z } from "zod";
import type {
  chainStepsSchema,
  examGroupsSchema,
  exerciseOptionsSchema,
  keyWordsSchema,
  lessonBodySchema,
  roadmapToolsSchema,
  stringListSchema,
  writingTasksSchema,
} from "@/lib/content/schemas";
import { cefrLevel } from "./enums";
import { professions } from "./professions";

/**
 * Learning content managed in the admin panel (see
 * docs/plans/learning-platform-plan.md). Public pages read `published` rows
 * only and stay statically rendered (ISR + revalidatePath on admin writes).
 * jsonb bodies are validated with the schemas in lib/content/schemas.ts.
 */

export const contentStatus = pgEnum("content_status", ["draft", "published", "archived"]);
export const storyKind = pgEnum("story_kind", ["reading", "listening"]);
export const examSectionId = pgEnum("exam_section_id", ["lesen", "hoeren", "sprachbausteine", "schreiben"]);
export const roadmapItemKind = pgEnum("roadmap_item_kind", ["grammar", "vocabulary"]);

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

// ── Grammar lessons ──────────────────────────────────────────────────────────

export const lessons = pgTable(
  "lessons",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    level: cefrLevel("level").notNull(),
    title: text("title").notNull(),
    question: text("question").notNull(),
    summary: text("summary").notNull(),
    bodyJson: jsonb("body_json").$type<z.infer<typeof lessonBodySchema>>().notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    status: contentStatus("status").notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("idx_lessons_status_level_sort").on(t.status, t.level, t.sortOrder)]
);

// ── Reading and listening stories ────────────────────────────────────────────

export const stories = pgTable(
  "stories",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    kind: storyKind("kind").notNull(),
    // Restrict: a profession with stories must have them moved or removed first.
    professionId: uuid("profession_id")
      .notNull()
      .references(() => professions.id, { onDelete: "restrict" }),
    slug: text("slug").notNull(),
    level: cefrLevel("level").notNull(),
    title: text("title").notNull(),
    titleEn: text("title_en").notNull(),
    textDe: text("text_de").notNull(),
    textEn: text("text_en").notNull(),
    keyWordsJson: jsonb("key_words_json").$type<z.infer<typeof keyWordsSchema>>().notNull().default([]),
    sortOrder: integer("sort_order").notNull().default(0),
    status: contentStatus("status").notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [
    uniqueIndex("uq_stories_kind_profession_slug").on(t.kind, t.professionId, t.slug),
    index("idx_stories_listing").on(t.kind, t.professionId, t.status, t.sortOrder),
  ]
);

/** The intro shown above a profession's reading or listening list. */
export const storyIntros = pgTable(
  "story_intros",
  {
    kind: storyKind("kind").notNull(),
    professionId: uuid("profession_id")
      .notNull()
      .references(() => professions.id, { onDelete: "cascade" }),
    intro: text("intro").notNull(),
    ...timestamps,
  },
  (t) => [primaryKey({ columns: [t.kind, t.professionId] })]
);

// ── Mock exams ───────────────────────────────────────────────────────────────

export const mockExams = pgTable(
  "mock_exams",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    level: cefrLevel("level").notNull(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    passPercent: smallint("pass_percent").notNull().default(60),
    sortOrder: integer("sort_order").notNull().default(0),
    status: contentStatus("status").notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [
    check("mock_exams_pass_percent_check", sql`${t.passPercent} BETWEEN 1 AND 100`),
    index("idx_mock_exams_status_sort").on(t.status, t.sortOrder),
  ]
);

export const examSections = pgTable(
  "exam_sections",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    mockExamId: uuid("mock_exam_id")
      .notNull()
      .references(() => mockExams.id, { onDelete: "cascade" }),
    section: examSectionId("section").notNull(),
    title: text("title").notNull(),
    titleDe: text("title_de").notNull(),
    minutes: smallint("minutes").notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    /** Writing section only. */
    writingTasksJson: jsonb("writing_tasks_json").$type<z.infer<typeof writingTasksSchema>>(),
    ...timestamps,
  },
  (t) => [uniqueIndex("uq_exam_sections_mock_section").on(t.mockExamId, t.section)]
);

export const examParts = pgTable(
  "exam_parts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    examSectionId: uuid("exam_section_id")
      .notNull()
      .references(() => examSections.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    instructions: text("instructions").notNull(),
    /** Texts, audio scripts and gap texts. Never answers: those stay in `exercises`. */
    groupsJson: jsonb("groups_json").$type<z.infer<typeof examGroupsSchema>>().notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps,
  },
  (t) => [index("idx_exam_parts_section_sort").on(t.examSectionId, t.sortOrder)]
);

// ── Exercises: every choice question in lessons, stories and exams ───────────

export const exercises = pgTable(
  "exercises",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    lessonId: uuid("lesson_id").references(() => lessons.id, { onDelete: "cascade" }),
    storyId: uuid("story_id").references(() => stories.id, { onDelete: "cascade" }),
    examPartId: uuid("exam_part_id").references(() => examParts.id, { onDelete: "cascade" }),
    /** Exam questions only: which group of the part they belong to. */
    groupIndex: smallint("group_index"),
    prompt: text("prompt").notNull(),
    optionsJson: jsonb("options_json").$type<z.infer<typeof exerciseOptionsSchema>>().notNull(),
    /**
     * Never selected for exam parts on public pages. Practice quizzes may send
     * it for instant marking; XP is only awarded after the server re-checks.
     */
    correctIndex: smallint("correct_index").notNull(),
    explanation: text("explanation"),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps,
  },
  (t) => [
    check("exercises_one_owner", sql`num_nonnulls(${t.lessonId}, ${t.storyId}, ${t.examPartId}) = 1`),
    check("exercises_correct_index_check", sql`${t.correctIndex} BETWEEN 0 AND 5`),
    check("exercises_group_only_for_exams", sql`${t.groupIndex} IS NULL OR ${t.examPartId} IS NOT NULL`),
    index("idx_exercises_lesson").on(t.lessonId, t.sortOrder),
    index("idx_exercises_story").on(t.storyId, t.sortOrder),
    index("idx_exercises_exam_part").on(t.examPartId, t.groupIndex, t.sortOrder),
  ]
);

// ── Say-it challenges ────────────────────────────────────────────────────────

export const sayItChallenges = pgTable(
  "say_it_challenges",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    word: text("word").notNull(),
    translation: text("translation").notNull(),
    trade: text("trade").notNull(),
    badge: text("badge"),
    stepsJson: jsonb("steps_json").$type<z.infer<typeof chainStepsSchema>>().notNull(),
    sentenceDe: text("sentence_de").notNull(),
    sentenceEn: text("sentence_en").notNull(),
    context: text("context").notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    status: contentStatus("status").notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("idx_say_it_challenges_status_sort").on(t.status, t.sortOrder)]
);

// ── Roadmap ──────────────────────────────────────────────────────────────────

export const roadmapLevels = pgTable(
  "roadmap_levels",
  {
    level: cefrLevel("level").primaryKey(),
    name: text("name").notNull(),
    tagline: text("tagline").notNull(),
    color: text("color").notNull(),
    hoursMin: smallint("hours_min").notNull(),
    hoursMax: smallint("hours_max").notNull(),
    canDoJson: jsonb("can_do_json").$type<z.infer<typeof stringListSchema>>().notNull(),
    examsJson: jsonb("exams_json").$type<z.infer<typeof stringListSchema>>().notNull(),
    toolsJson: jsonb("tools_json").$type<z.infer<typeof roadmapToolsSchema>>().notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps,
  },
  (t) => [check("roadmap_levels_hours_check", sql`${t.hoursMin} <= ${t.hoursMax}`)]
);

export const roadmapItems = pgTable(
  "roadmap_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    /** Stable public key ("A1-g-articles"); learners' saved ticks point at it. */
    key: text("key").notNull().unique(),
    level: cefrLevel("level")
      .notNull()
      .references(() => roadmapLevels.level, { onDelete: "cascade" }),
    kind: roadmapItemKind("kind").notNull(),
    title: text("title").notNull(),
    lessonId: uuid("lesson_id").references(() => lessons.id, { onDelete: "set null" }),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps,
  },
  (t) => [
    index("idx_roadmap_items_level_kind_sort").on(t.level, t.kind, t.sortOrder),
    index("idx_roadmap_items_lesson").on(t.lessonId),
  ]
);
