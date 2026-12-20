import "server-only";
import { headers } from "next/headers";
import { countUserPosts, findAccountProfile, listActiveSessions } from "@/db/queries/users";
import { auth } from "@/lib/auth";
import { describeUserAgent } from "@/lib/account/user-agent";
import { getActiveProfessions } from "@/lib/public/content";
import { isAdminRole } from "@/lib/types/roles";

export interface AccountSessionView {
  id: string;
  device: string;
  lastActiveAt: string;
  createdAt: string;
  isCurrent: boolean;
}

export interface AccountView {
  profile: {
    name: string;
    username: string;
    email: string;
    emailVerified: boolean;
    bio: string;
    professionId: string;
    memberSince: string;
  };
  hasPassword: boolean;
  isAdmin: boolean;
  postCount: number;
  professions: { id: string; name: string; slug: string }[];
  sessions: AccountSessionView[];
}

/**
 * Everything the /account page needs for the signed-in user, or null when
 * signed out. Only display-safe fields cross to the client (no tokens, ids of
 * other users, or password hashes).
 */
export async function getAccountView(): Promise<AccountView | null> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;

  const [profile, sessions, professions, postCount] = await Promise.all([
    findAccountProfile(session.user.id),
    listActiveSessions(session.user.id),
    getActiveProfessions(),
    countUserPosts(session.user.id),
  ]);
  if (!profile) return null;

  return {
    profile: {
      name: profile.name,
      username: profile.username ?? "",
      email: profile.email,
      emailVerified: profile.emailVerified,
      bio: profile.bio ?? "",
      professionId: profile.professionId ?? "",
      memberSince: profile.createdAt.toISOString(),
    },
    hasPassword: Boolean(profile.hasPassword),
    isAdmin: isAdminRole(profile.role),
    postCount,
    professions: professions.map((p) => ({ id: p.id, name: p.nameEn, slug: p.slug })),
    sessions: sessions.map((s) => ({
      id: s.id,
      device: describeUserAgent(s.userAgent),
      lastActiveAt: s.updatedAt.toISOString(),
      createdAt: s.createdAt.toISOString(),
      isCurrent: s.id === session.session.id,
    })),
  };
}
