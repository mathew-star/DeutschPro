import type { UserRole } from "@/lib/types/roles";

/**
 * Public user model — extends Supabase auth.users via `profiles`.
 * Credentials and email live in auth.users; role and username live here.
 */
export interface User {
  id: string;
  username: string | null;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export type UserProfileRow = {
  id: string;
  username: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
};

export function mapUserProfile(row: UserProfileRow): User {
  return {
    id: row.id,
    username: row.username,
    role: row.role,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export const USER_PROFILE_COLUMNS =
  "id, username, role, created_at, updated_at" as const;
