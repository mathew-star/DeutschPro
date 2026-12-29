import { sql } from "drizzle-orm";
import { check, date, index, pgTable, smallint, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import { user } from "./auth";

/**
 * Browsers that opted in to the daily reminder (docs/plans/push-notifications-plan.md).
 * A device is anonymous: it is identified by its Firebase Installation ID and
 * changed only with the secret handed out on registration. `user_id` links it
 * to an account when the learner was signed in, so a practice day on another
 * device also counts.
 */
export const pushDevices = pgTable(
  "push_devices",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    fid: text("fid").notNull(),
    /** SHA-256 of the device secret; the secret itself lives only in the browser. */
    secretHash: text("secret_hash").notNull(),
    userId: uuid("user_id").references(() => user.id, { onDelete: "set null" }),
    timeZone: text("time_zone").notNull(),
    /** Local time of day for the reminder, in minutes after midnight. */
    reminderMinute: smallint("reminder_minute").notNull(),
    /** Site language the reminder is written in (lib/public/site-langs.ts). */
    lang: text("lang").notNull().default("en"),
    /** Snapshot sent by the browser: the last day the challenge was finished, the streak and reviews due. */
    lastPracticeDay: date("last_practice_day", { mode: "string" }),
    streak: smallint("streak").notNull().default(0),
    dueCount: smallint("due_count").notNull().default(0),
    /** Last day the learner opened /today or changed the reminder; drives the back-off. */
    engagedDay: date("engaged_day", { mode: "string" }).notNull(),
    /** Last local day a reminder was sent or deliberately skipped: at most one per day. */
    lastSentDay: date("last_sent_day", { mode: "string" }),
    /** NULL when nothing is planned (stopped after inactivity, or failing). */
    nextSendAt: timestamp("next_send_at", { withTimezone: true }),
    failureCount: smallint("failure_count").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [
    uniqueIndex("uq_push_devices_fid").on(t.fid),
    index("idx_push_devices_user").on(t.userId),
    // The dispatcher's only query: due devices, oldest first.
    index("idx_push_devices_next_send").on(t.nextSendAt).where(sql`${t.nextSendAt} IS NOT NULL`),
    check("push_devices_reminder_minute_check", sql`${t.reminderMinute} BETWEEN 420 AND 1290`),
    check("push_devices_lang_check", sql`${t.lang} IN ('en', 'ml', 'tr', 'bs', 'hi')`),
    check("push_devices_counts_check", sql`${t.streak} >= 0 AND ${t.dueCount} >= 0 AND ${t.failureCount} >= 0`),
  ]
);
