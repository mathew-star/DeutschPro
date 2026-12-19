import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  date,
  index,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  smallint,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";
import type { DailyQuestionSnapshot, DailyWordSnapshot } from "@/lib/daily/schemas";
import { user } from "./auth";
import { cefrLevel } from "./enums";
import { professions } from "./professions";

/**
 * Daily practice (/today). See docs/plans/daily-practice-plan.md.
 *
 * A track is General (`profession_id IS NULL`) or one profession. Each track
 * gets one set per calendar day, created on first request and stored as a
 * snapshot so later edits to the bank never change a day people are playing.
 */

export const dailyQuestionKind = pgEnum("daily_question_kind", ["vocabulary", "grammar", "situation"]);
export const dailySetSource = pgEnum("daily_set_source", ["auto", "admin"]);
export const dailyActivitySource = pgEnum("daily_activity_source", ["live", "import"]);

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

/** Admin-written questions, mixed into the daily sets automatically. */
export const dailyQuestions = pgTable(
  "daily_questions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    professionId: uuid("profession_id").references(() => professions.id, { onDelete: "cascade" }),
    kind: dailyQuestionKind("kind").notNull().default("situation"),
    level: cefrLevel("level"),
    prompt: text("prompt").notNull(),
    hint: text("hint"),
    optionsJson: jsonb("options_json").$type<string[]>().notNull(),
    correctIndex: smallint("correct_index").notNull(),
    explanation: text("explanation").notNull(),
    /** When set, the question is shown on this day only. */
    scheduledFor: date("scheduled_for", { mode: "string" }),
    isActive: boolean("is_active").notNull().default(true),
    ...timestamps,
  },
  (t) => [
    check(
      "daily_questions_correct_index_check",
      sql`${t.correctIndex} >= 0 AND ${t.correctIndex} < jsonb_array_length(${t.optionsJson})`
    ),
    check("daily_questions_options_check", sql`jsonb_array_length(${t.optionsJson}) BETWEEN 2 AND 4`),
    index("idx_daily_questions_track").on(t.professionId, t.isActive),
    index("idx_daily_questions_scheduled").on(t.scheduledFor).where(sql`${t.scheduledFor} IS NOT NULL`),
  ]
);

export const dailySets = pgTable(
  "daily_sets",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    day: date("day", { mode: "string" }).notNull(),
    professionId: uuid("profession_id").references(() => professions.id, { onDelete: "cascade" }),
    wordJson: jsonb("word_json").$type<DailyWordSnapshot>(),
    /** Includes the answers: never select this for a response before the learner answers. */
    questionsJson: jsonb("questions_json").$type<DailyQuestionSnapshot[]>().notNull(),
    /** What the set used, for the no-repeat rule (see lib/daily/compose.ts). */
    itemKeys: text("item_keys").array().notNull().default(sql`'{}'::text[]`),
    source: dailySetSource("source").notNull().default("auto"),
    ...timestamps,
  },
  // One set per track and day; also serves range scans by track.
  (t) => [unique("uq_daily_sets_track_day").on(t.professionId, t.day).nullsNotDistinct()]
);

/** One row per learner per day they practised. Streaks and the calendar come from here. */
export const userDailyActivity = pgTable(
  "user_daily_activity",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    day: date("day", { mode: "string" }).notNull(),
    setId: uuid("set_id").references(() => dailySets.id, { onDelete: "set null" }),
    /** The learner's choice per question; NULL until answered. The first answer counts. */
    answers: smallint("answers").array(),
    /** Set once, when the last question is answered. A day with a score counts for the streak. */
    score: smallint("score"),
    total: smallint("total"),
    wordLearned: boolean("word_learned").notNull().default(false),
    reviewed: boolean("reviewed").notNull().default(false),
    /** Calendar intensity. Computed by Postgres so the client can never send XP. */
    xp: smallint("xp")
      .notNull()
      .generatedAlwaysAs(
        sql`((CASE WHEN word_learned THEN 5 ELSE 0 END) + (CASE WHEN reviewed THEN 5 ELSE 0 END) + (CASE WHEN score IS NULL THEN 0 ELSE 10 + 2 * score END))::smallint`
      ),
    source: dailyActivitySource("source").notNull().default("live"),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [
    primaryKey({ columns: [t.userId, t.day] }),
    check("user_daily_activity_score_check", sql`${t.score} IS NULL OR ${t.score} BETWEEN 0 AND 10`),
    index("idx_user_daily_activity_day").on(t.day),
  ]
);
