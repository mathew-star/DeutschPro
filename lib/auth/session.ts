import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { user as userTable } from "@/db/schema";
import { auth } from "@/lib/auth";
import { isAdminRole, type AdminRole, type UserRole } from "@/lib/types/roles";

export interface SessionUser {
  id: string;
  email: string;
  username: string | null;
  role: UserRole;
}

export type AdminUser = SessionUser & { role: AdminRole };

/**
 * The signed-in user for this request, or null. Deduped per request.
 *
 * The session itself may come from Better Auth's short-lived cookie cache, so
 * the role is always re-read from the database: a demoted admin loses access
 * immediately instead of when the cache expires.
 */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;

  const [row] = await db
    .select({
      id: userTable.id,
      email: userTable.email,
      username: userTable.username,
      role: userTable.role,
    })
    .from(userTable)
    .where(eq(userTable.id, session.user.id))
    .limit(1);

  if (!row) return null;
  return { ...row, role: row.role as UserRole };
});

export async function getAdminUser(): Promise<AdminUser | null> {
  const current = await getCurrentUser();
  if (!current || !isAdminRole(current.role)) return null;
  return { ...current, role: current.role };
}

export class AuthorizationError extends Error {
  constructor(public status: 401 | 403) {
    super(status === 401 ? "Not signed in." : "Forbidden.");
    this.name = "AuthorizationError";
  }
}

/** Use in server actions/route handlers: throws AuthorizationError unless signed in. */
export async function requireUser(): Promise<SessionUser> {
  const current = await getCurrentUser();
  if (!current) throw new AuthorizationError(401);
  return current;
}

/** The real admin security boundary: call at the top of every admin action. */
export async function requireAdmin(): Promise<AdminUser> {
  const current = await getCurrentUser();
  if (!current) throw new AuthorizationError(401);
  if (!isAdminRole(current.role)) throw new AuthorizationError(403);
  return { ...current, role: current.role };
}
