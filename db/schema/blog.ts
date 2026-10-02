import {
  index,
  integer,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { user } from "./auth";
import { blogStatus } from "./enums";

export const blogPosts = pgTable(
  "blog_posts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    bodyMarkdown: text("body_markdown").notNull(),
    professionTag: text("profession_tag"),
    levelTag: text("level_tag"),
    status: blogStatus("status").notNull().default("pending"),
    upvotes: integer("upvotes").notNull().default(0),
    viewCount: integer("view_count").notNull().default(0),
    rejectionReason: text("rejection_reason"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [
    index("idx_blog_posts_status_published").on(t.status, t.publishedAt.desc()),
    index("idx_blog_posts_user_id").on(t.userId),
    index("idx_blog_posts_created_at").on(t.createdAt.desc()),
  ]
);

export const comments = pgTable(
  "comments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    postId: uuid("post_id")
      .notNull()
      .references(() => blogPosts.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    body: text("body").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("idx_comments_post_created").on(t.postId, t.createdAt),
    index("idx_comments_user_id").on(t.userId),
  ]
);

/** One row per (post, hashed voter) — dedupes anonymous upvotes. */
export const blogUpvoteTokens = pgTable(
  "blog_upvote_tokens",
  {
    postId: uuid("post_id")
      .notNull()
      .references(() => blogPosts.id, { onDelete: "cascade" }),
    voterHash: text("voter_hash").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.postId, t.voterHash] })]
);
