import "server-only";
import { and, count, desc, eq, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import { account, blogPosts, professions, session, user } from "@/db/schema";

export async function usernameTaken(username: string, excludeUserId?: string): Promise<boolean> {
  const where = excludeUserId
    ? and(eq(user.username, username), ne(user.id, excludeUserId))
    : eq(user.username, username);
  const [row] = await db.select({ id: user.id }).from(user).where(where).limit(1);
  return Boolean(row);
}

export async function activeProfessionExists(id: string): Promise<boolean> {
  const [row] = await db
    .select({ id: professions.id })
    .from(professions)
    .where(and(eq(professions.id, id), eq(professions.isActive, true)))
    .limit(1);
  return Boolean(row);
}

/** Profile fields for the signed-in user's account page. */
export async function findAccountProfile(userId: string) {
  const [row] = await db
    .select({
      id: user.id,
      name: user.name,
      email: user.email,
      emailVerified: user.emailVerified,
      username: user.username,
      bio: user.bio,
      professionId: user.professionId,
      role: user.role,
      createdAt: user.createdAt,
      hasPassword: sql<boolean>`exists (
        select 1 from ${account}
        where ${account.userId} = ${user.id} and ${account.providerId} = 'credential' and ${account.password} is not null
      )`,
    })
    .from(user)
    .where(eq(user.id, userId))
    .limit(1);
  return row ?? null;
}

/** Public, non-sensitive profile by handle (no email, role or ids beyond what's needed). */
export async function findPublicProfile(username: string) {
  const [row] = await db
    .select({
      id: user.id,
      name: user.name,
      username: user.username,
      bio: user.bio,
      createdAt: user.createdAt,
      showActivity: user.showActivity,
      professionName: professions.nameEn,
      professionSlug: professions.slug,
      professionCategory: professions.category,
      publishedCount: sql<number>`(
        select count(*)::int from ${blogPosts}
        where ${blogPosts.userId} = ${user.id} and ${blogPosts.status} in ('approved', 'featured')
      )`,
    })
    .from(user)
    .leftJoin(professions, and(eq(user.professionId, professions.id), eq(professions.isActive, true)))
    .where(eq(user.username, username))
    .limit(1);
  return row ?? null;
}

/**
 * Unexpired sessions for the account page. Deliberately omits `token`: session
 * tokens are bearer credentials and must never be sent to the browser.
 */
export function listActiveSessions(userId: string) {
  return db
    .select({
      id: session.id,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
      expiresAt: session.expiresAt,
      userAgent: session.userAgent,
    })
    .from(session)
    .where(and(eq(session.userId, userId), sql`${session.expiresAt} > now()`))
    .orderBy(desc(session.updatedAt))
    .limit(50);
}

/** Token of one of the user's own sessions (ownership enforced in the WHERE). */
export async function findOwnSessionToken(userId: string, sessionId: string) {
  const [row] = await db
    .select({ token: session.token })
    .from(session)
    .where(and(eq(session.id, sessionId), eq(session.userId, userId)))
    .limit(1);
  return row?.token ?? null;
}

export async function countUserPosts(userId: string): Promise<number> {
  const [row] = await db.select({ n: count() }).from(blogPosts).where(eq(blogPosts.userId, userId));
  return Number(row?.n ?? 0);
}

/** Role of the account with this (lowercased) email, or null when there is none. */
export async function findRoleByEmail(email: string): Promise<string | null> {
  const [row] = await db
    .select({ role: user.role })
    .from(user)
    .where(eq(user.email, email))
    .limit(1);
  return row?.role ?? null;
}
