import {
  index,
  jsonb,
  numeric,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import type {
  GradedAnswer,
  QuestionSnapshot,
  SkillBreakdownEntry,
  TestSettings,
} from "@/lib/public/test-types";
import { cefrLevel, difficultyLevel, testType } from "./enums";
import { professions } from "./professions";

export const testSessions = pgTable(
  "test_sessions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    sessionToken: uuid("session_token").notNull().defaultRandom(),
    testType: testType("test_type").notNull(),
    professionId: uuid("profession_id").references(() => professions.id, {
      onDelete: "set null",
    }),
    // Null for "mixed" difficulty; the canonical preset lives in settings_json.
    difficultyLevel: difficultyLevel("difficulty_level"),
    // Contains answer keys: server-only, never send to the client as-is.
    questionsJson: jsonb("questions_json").$type<QuestionSnapshot[]>().notNull().default([]),
    answersJson: jsonb("answers_json").$type<{ answers: GradedAnswer[]; durationMs: number }>(),
    scorePercent: numeric("score_percent", { precision: 5, scale: 2, mode: "number" }),
    cefrEstimate: cefrLevel("cefr_estimate"),
    aiSummary: text("ai_summary"),
    settingsJson: jsonb("settings_json").$type<TestSettings>().notNull(),
    skillBreakdownJson: jsonb("skill_breakdown_json").$type<SkillBreakdownEntry[]>(),
    aiCacheKey: text("ai_cache_key"),
    ipHash: text("ip_hash"),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("idx_test_sessions_session_token").on(t.sessionToken),
    index("idx_test_sessions_type_created").on(t.testType, t.createdAt),
    index("idx_test_sessions_profession_created").on(t.professionId, t.createdAt),
    index("idx_test_sessions_ai_cache_key").on(t.aiCacheKey),
    index("idx_test_sessions_completed_at").on(t.completedAt),
  ]
);
