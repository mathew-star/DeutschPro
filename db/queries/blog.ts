import "server-only";
import { and, asc, desc, eq, ilike, inArray, ne, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { blogPosts, blogUpvoteTokens, comments, user } from "@/db/schema";
import { escapeLike } from "@/db/sql-utils";

export const PUBLISHED_STATUSES = ["approved", "featured"] as const;
const MAX_LIST = 100;

const postColumns = {
  id: blogPosts.id,
  userId: blogPosts.userId,
  title: blogPosts.title,
  slug: blogPosts.slug,
  bodyMarkdown: blogPosts.bodyMarkdown,
  professionTag: blogPosts.professionTag,
  levelTag: blogPosts.levelTag,
  status: blogPosts.status,
  upvotes: blogPosts.upvotes,
  viewCount: blogPosts.viewCount,
  rejectionReason: blogPosts.rejectionReason,
  createdAt: blogPosts.createdAt,
  publishedAt: blogPosts.publishedAt,
  updatedAt: blogPosts.updatedAt,
  authorName: user.name,
  authorUsername: user.username,
};

export type BlogPostRow = Awaited<ReturnType<typeof listPublishedPosts>>[number];

export function listPublishedPosts(options: {
  featuredOnly?: boolean;
  authorId?: string;
  professionTag?: string;
  levelTag?: string;
  limit?: number;
}) {
  const filters: SQL[] = [
    options.featuredOnly
      ? eq(blogPosts.status, "featured")
      : inArray(blogPosts.status, [...PUBLISHED_STATUSES]),
  ];
  if (options.professionTag) {
    filters.push(ilike(blogPosts.professionTag, escapeLike(options.professionTag)));
  }
  if (options.levelTag) filters.push(eq(blogPosts.levelTag, options.levelTag));
  if (options.authorId) filters.push(eq(blogPosts.userId, options.authorId));

  return db
    .select(postColumns)
    .from(blogPosts)
    .innerJoin(user, eq(blogPosts.userId, user.id))
    .where(and(...filters))
    .orderBy(sql`${blogPosts.publishedAt} DESC NULLS LAST`, desc(blogPosts.createdAt))
    .limit(Math.min(options.limit ?? MAX_LIST, MAX_LIST));
}

export async function findPublishedPostBySlug(slug: string) {
  const [row] = await db
    .select(postColumns)
    .from(blogPosts)
    .innerJoin(user, eq(blogPosts.userId, user.id))
    .where(and(eq(blogPosts.slug, slug), inArray(blogPosts.status, [...PUBLISHED_STATUSES])))
    .limit(1);
  return row ?? null;
}

export function listPublishedSlugs() {
  return db
    .select({ slug: blogPosts.slug, publishedAt: blogPosts.publishedAt, createdAt: blogPosts.createdAt })
    .from(blogPosts)
    .where(inArray(blogPosts.status, [...PUBLISHED_STATUSES]))
    .limit(1000);
}

export function listPostsByAuthor(userId: string) {
  return db
    .select(postColumns)
    .from(blogPosts)
    .innerJoin(user, eq(blogPosts.userId, user.id))
    .where(eq(blogPosts.userId, userId))
    .orderBy(desc(blogPosts.createdAt))
    .limit(MAX_LIST);
}

export function listCommentsForPost(postId: string) {
  return db
    .select({
      id: comments.id,
      postId: comments.postId,
      userId: comments.userId,
      body: comments.body,
      createdAt: comments.createdAt,
      authorName: user.name,
      authorUsername: user.username,
    })
    .from(comments)
    .innerJoin(user, eq(comments.userId, user.id))
    .where(eq(comments.postId, postId))
    .orderBy(asc(comments.createdAt))
    .limit(500);
}

export async function slugTaken(slug: string, excludeId?: string): Promise<boolean> {
  const [row] = await db
    .select({ id: blogPosts.id })
    .from(blogPosts)
    .where(excludeId ? and(eq(blogPosts.slug, slug), ne(blogPosts.id, excludeId)) : eq(blogPosts.slug, slug))
    .limit(1);
  return Boolean(row);
}

export async function insertPendingPost(values: {
  userId: string;
  title: string;
  slug: string;
  bodyMarkdown: string;
  professionTag: string | null;
  levelTag: string | null;
}) {
  const [row] = await db
    .insert(blogPosts)
    .values({ ...values, status: "pending" })
    .returning({
      id: blogPosts.id,
      slug: blogPosts.slug,
      status: blogPosts.status,
      createdAt: blogPosts.createdAt,
    });
  return row;
}

/**
 * Ownership and "still pending" are enforced in the WHERE clause, so there is
 * no check-then-write race and no way to edit someone else's post (IDOR).
 * Returns null when nothing matched.
 */
export async function updateOwnPendingPost(
  id: string,
  userId: string,
  patch: Partial<{
    title: string;
    slug: string;
    bodyMarkdown: string;
    professionTag: string | null;
    levelTag: string | null;
  }>
) {
  const [row] = await db
    .update(blogPosts)
    .set(patch)
    .where(and(eq(blogPosts.id, id), eq(blogPosts.userId, userId), eq(blogPosts.status, "pending")))
    .returning({
      id: blogPosts.id,
      slug: blogPosts.slug,
      status: blogPosts.status,
      updatedAt: blogPosts.updatedAt,
    });
  return row ?? null;
}

/** Inserts only when the post is published; returns null otherwise. */
export async function insertCommentOnPublishedPost(postId: string, userId: string, body: string) {
  const result = await db.execute<{ id: string; created_at: string }>(sql`
    INSERT INTO ${comments} (post_id, user_id, body)
    SELECT ${postId}, ${userId}, ${body}
    WHERE EXISTS (
      SELECT 1 FROM ${blogPosts}
      WHERE ${blogPosts.id} = ${postId} AND ${blogPosts.status} IN ('approved', 'featured')
    )
    RETURNING id, created_at
  `);
  return result.rows[0] ?? null;
}

/**
 * Atomic, deduplicated upvote: the vote row and the counter change in one
 * statement. Returns the current count, or null if the post isn't published.
 */
export async function upvotePublishedPost(postId: string, voterHash: string) {
  const result = await db.execute<{ upvotes: number }>(sql`
    WITH target AS (
      SELECT id FROM ${blogPosts}
      WHERE id = ${postId} AND status IN ('approved', 'featured')
    ),
    ins AS (
      INSERT INTO ${blogUpvoteTokens} (post_id, voter_hash)
      SELECT id, ${voterHash} FROM target
      ON CONFLICT DO NOTHING
      RETURNING 1
    )
    UPDATE ${blogPosts}
    SET upvotes = upvotes + (SELECT count(*) FROM ins)
    WHERE id IN (SELECT id FROM target)
    RETURNING upvotes
  `);
  const row = result.rows[0];
  return row ? Number(row.upvotes) : null;
}

export async function incrementPublishedPostViews(postId: string) {
  const [row] = await db
    .update(blogPosts)
    .set({ viewCount: sql`${blogPosts.viewCount} + 1` })
    .where(and(eq(blogPosts.id, postId), inArray(blogPosts.status, [...PUBLISHED_STATUSES])))
    .returning({ viewCount: blogPosts.viewCount });
  return row?.viewCount ?? null;
}
