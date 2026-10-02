import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  pgTable,
  smallint,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { cefrLevel, skillTag } from "./enums";
import { professions } from "./professions";

export const questions = pgTable(
  "questions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    questionText: text("question_text").notNull(),
    optionA: text("option_a").notNull(),
    optionB: text("option_b").notNull(),
    optionC: text("option_c").notNull(),
    optionD: text("option_d").notNull(),
    correctOption: smallint("correct_option").notNull(),
    explanation: text("explanation"),
    cefrLevel: cefrLevel("cefr_level").notNull(),
    skillTag: skillTag("skill_tag").notNull(),
    professionId: uuid("profession_id").references(() => professions.id, {
      onDelete: "set null",
    }),
    difficultyScore: smallint("difficulty_score").notNull().default(5),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [
    check("questions_correct_option_check", sql`${t.correctOption} BETWEEN 0 AND 3`),
    check("questions_difficulty_score_check", sql`${t.difficultyScore} BETWEEN 1 AND 10`),
    // Sampling filters on all four columns together.
    index("idx_questions_sampling").on(t.isActive, t.professionId, t.cefrLevel, t.skillTag),
    index("idx_questions_profession_id").on(t.professionId),
    index("idx_questions_created_at").on(t.createdAt.desc()),
  ]
);
