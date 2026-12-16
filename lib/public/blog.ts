import "server-only";
import { cache } from "react";
import {
  findPublishedPostBySlug,
  listCommentsForPost,
  listPostsByAuthor,
  listPublishedPosts,
  listPublishedSlugs,
  type BlogPostRow,
} from "@/db/queries/blog";
import { excerptFromMarkdown, estimateReadTimeMinutes } from "@/lib/blog/read-time";
import type { CategoryKey } from "@/lib/design/tokens";

export type PublicBlogStatus = "pending" | "approved" | "rejected" | "featured";

export interface PublicBlogPost {
  id: string;
  userId: string;
  authorName: string;
  /** Public handle for /u/[username]; null for legacy accounts without one. */
  authorUsername: string | null;
  title: string;
  slug: string;
  bodyMarkdown: string;
  excerpt: string;
  professionTag: string;
  levelTag: string;
  status: PublicBlogStatus;
  upvotes: number;
  viewCount: number;
  readTimeMinutes: number;
  wordCount: number;
  rejectionReason: string | null;
  createdAt: string;
  publishedAt: string | null;
}

export interface PublicBlogComment {
  id: string;
  postId: string;
  userId: string;
  authorName: string;
  authorUsername: string | null;
  body: string;
  createdAt: string;
}

function wordCount(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function mapBlogRow(row: BlogPostRow): PublicBlogPost {
  return {
    id: row.id,
    userId: row.userId,
    authorName: row.authorName,
    authorUsername: row.authorUsername,
    title: row.title,
    slug: row.slug,
    bodyMarkdown: row.bodyMarkdown,
    excerpt: excerptFromMarkdown(row.bodyMarkdown),
    professionTag: row.professionTag ?? "",
    levelTag: row.levelTag ?? "",
    status: row.status,
    upvotes: row.upvotes,
    viewCount: row.viewCount,
    readTimeMinutes: estimateReadTimeMinutes(row.bodyMarkdown),
    wordCount: wordCount(row.bodyMarkdown),
    rejectionReason: row.rejectionReason,
    createdAt: row.createdAt.toISOString(),
    publishedAt: row.publishedAt?.toISOString() ?? null,
  };
}

export async function getPublishedBlogPosts(options: {
  featuredOnly?: boolean;
  authorId?: string;
  professionTag?: string;
  levelTag?: string;
  limit?: number;
} = {}): Promise<PublicBlogPost[]> {
  const rows = await listPublishedPosts(options);
  return rows.map(mapBlogRow);
}

export async function getFeaturedBlogPosts(limit = 3): Promise<PublicBlogPost[]> {
  const featured = await getPublishedBlogPosts({ featuredOnly: true, limit });
  if (featured.length >= limit) return featured;
  const rest = await getPublishedBlogPosts({ limit });
  const seen = new Set(featured.map((p) => p.id));
  return [...featured, ...rest.filter((p) => !seen.has(p.id))].slice(0, limit);
}

/** Deduped per request so `generateMetadata` and the page share one query. */
export const getBlogPostBySlug = cache(async (slug: string): Promise<PublicBlogPost | null> => {
  const row = await findPublishedPostBySlug(slug);
  return row ? mapBlogRow(row) : null;
});

export async function getPublishedBlogSlugs(): Promise<string[]> {
  const rows = await listPublishedSlugs();
  return rows.map((r) => r.slug);
}

/**
 * Published slugs with their publish date, for the sitemap's `lastModified`.
 * Not `updated_at`: view-count increments bump it, so it means "last viewed".
 */
export async function getPublishedBlogSitemapEntries(): Promise<{ slug: string; lastModified: Date }[]> {
  const rows = await listPublishedSlugs();
  return rows.map((r) => ({ slug: r.slug, lastModified: r.publishedAt ?? r.createdAt }));
}

export async function getBlogComments(postId: string): Promise<PublicBlogComment[]> {
  const rows = await listCommentsForPost(postId);
  return rows.map((row) => ({
    id: row.id,
    postId: row.postId,
    userId: row.userId,
    authorName: row.authorName,
    authorUsername: row.authorUsername,
    body: row.body,
    createdAt: row.createdAt.toISOString(),
  }));
}

/** Caller must pass the signed-in user's own id (never a client-supplied one). */
export async function getUserBlogPosts(userId: string): Promise<PublicBlogPost[]> {
  const rows = await listPostsByAuthor(userId);
  return rows.map(mapBlogRow);
}

/** Map profession name to a category color key for cards. */
export function professionCategoryHint(tag: string): CategoryKey {
  const lower = tag.toLowerCase();
  if (/nurs|doctor|health|care|pflege|arzt/.test(lower)) return "healthcare";
  if (/electric|mechanic|plumb|trade|schreiner|maler/.test(lower)) return "trades";
  if (/engineer|software|tech|ingenieur/.test(lower)) return "engineering";
  if (/hotel|service|gastro|rezeption/.test(lower)) return "services";
  return "other";
}
