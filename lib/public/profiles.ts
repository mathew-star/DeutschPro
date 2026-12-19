import "server-only";
import { cache } from "react";
import { findPublicProfile } from "@/db/queries/users";
import { getPublishedBlogPosts, type PublicBlogPost } from "@/lib/public/blog";
import { normalizeUsername, USERNAME_PATTERN } from "@/lib/auth/username";
import type { CategoryKey } from "@/lib/design/tokens";
import { getActivity } from "@/lib/daily/daily-service";
import { DEFAULT_TIME_ZONE } from "@/lib/daily/day";
import type { DailyActivityResponse } from "@/lib/daily/schemas";

const PROFILE_POST_LIMIT = 50;

/** Route params can contain malformed escapes ("%E0"); treat them as no match. */
export function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return "";
  }
}

export interface PublicProfileView {
  name: string;
  username: string;
  bio: string;
  memberSince: string;
  profession: { name: string; slug: string; category: CategoryKey } | null;
  publishedCount: number;
  posts: PublicBlogPost[];
  /** The practice calendar, only when the learner chose to show it. */
  activity: DailyActivityResponse | null;
}

/**
 * Public profile by handle — only fields that are safe to show anyone
 * (no email, role or account status). Null for unknown or malformed handles.
 */
export const getPublicProfile = cache(async (rawUsername: string): Promise<PublicProfileView | null> => {
  const username = normalizeUsername(safeDecode(rawUsername));
  if (!USERNAME_PATTERN.test(username)) return null;

  const row = await findPublicProfile(username);
  if (!row || !row.username) return null;

  const [posts, activity] = await Promise.all([
    Number(row.publishedCount) > 0
      ? getPublishedBlogPosts({ authorId: row.id, limit: PROFILE_POST_LIMIT })
      : Promise.resolve([]),
    // Public pages are cached for everyone, so "today" is Berlin's day here.
    row.showActivity ? getActivity(row.id, DEFAULT_TIME_ZONE) : Promise.resolve(null),
  ]);

  return {
    name: row.name,
    username: row.username,
    bio: row.bio ?? "",
    memberSince: row.createdAt.toISOString(),
    profession:
      row.professionName && row.professionSlug && row.professionCategory
        ? { name: row.professionName, slug: row.professionSlug, category: row.professionCategory }
        : null,
    publishedCount: Number(row.publishedCount),
    posts,
    activity,
  };
});
