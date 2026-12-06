import { index, pgEnum, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import { testSessions } from "./test-sessions";

export const levelFeedbackRating = pgEnum("level_feedback_rating", [
  "accurate",
  "too_high",
  "too_low",
]);

/** A learner's verdict on their CEFR estimate: one row per completed session. */
export const resultFeedback = pgTable(
  "result_feedback",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    sessionId: uuid("session_id")
      .notNull()
      .references(() => testSessions.id, { onDelete: "cascade" }),
    rating: levelFeedbackRating("rating").notNull(),
    comment: text("comment"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("idx_result_feedback_session").on(t.sessionId),
    index("idx_result_feedback_created").on(t.createdAt),
  ]
);
