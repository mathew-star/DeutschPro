import { sql } from "drizzle-orm";
import {
  bigint,
  boolean,
  check,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { professions } from "./professions";

/**
 * Better Auth core tables. Property names are what Better Auth expects;
 * column names are snake_case. IDs are UUIDs so user ids migrated from
 * Supabase `auth.users` keep working as foreign keys.
 *
 * `username` and `role` replace the old Supabase `profiles` table. `role` is
 * declared `input: false` in the auth config so sign-up can never set it.
 *
 * Identity: `name` is the free-form display name; `username` is the unique,
 * lowercase public handle used in profile URLs (/u/[username]). Its format is
 * enforced in lib/auth/username.ts and by a CHECK constraint here.
 */
export const user = pgTable(
  "user",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    emailVerified: boolean("email_verified").notNull().default(false),
    image: text("image"),
    username: text("username"),
    role: text("role").notNull().default("user"),
    bio: text("bio"),
    professionId: uuid("profession_id").references(() => professions.id, {
      onDelete: "set null",
    }),
    /** Show the daily-practice calendar on the public profile. Off by default (privacy by default). */
    showActivity: boolean("show_activity").notNull().default(false),
    /** Set when this browser's local daily streak was imported; it's only imported once. */
    dailyImportedAt: timestamp("daily_imported_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [
    check(
      "user_role_check",
      sql`${t.role} IN ('user', 'moderator', 'editor', 'admin', 'super_admin')`
    ),
    check("user_username_format_check", sql`${t.username} ~ '^[a-z0-9_]{3,30}$'`),
    check("user_bio_length_check", sql`char_length(${t.bio}) <= 280`),
    uniqueIndex("idx_user_username").on(t.username),
    index("idx_user_admin_role")
      .on(t.role)
      .where(sql`${t.role} IN ('admin', 'super_admin')`),
  ]
);

export const session = pgTable(
  "session",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (t) => [index("idx_session_user_id").on(t.userId)]
);

export const account = pgTable(
  "account",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [index("idx_account_user_id").on(t.userId)]
);

export const verification = pgTable(
  "verification",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [index("idx_verification_identifier").on(t.identifier)]
);

/** Better Auth's own limiter storage (for /api/auth/* endpoints). */
export const rateLimit = pgTable("rate_limit", {
  id: uuid("id").primaryKey().defaultRandom(),
  key: text("key").notNull().unique(),
  count: integer("count").notNull(),
  lastRequest: bigint("last_request", { mode: "number" }).notNull(),
});
