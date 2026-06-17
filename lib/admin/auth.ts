import { createClient } from "@/lib/supabase/server";
import { isAdminRole } from "@/lib/types/roles";
import {
  mapUserProfile,
  USER_PROFILE_COLUMNS,
  type User,
} from "@/lib/types/user";

/**
 * Admin auth uses Supabase Auth JWTs — no custom JWT layer required.
 *
 * Flow: signInWithPassword → Supabase issues a JWT → @supabase/ssr stores it
 * in HTTP-only cookies → proxy + server layouts validate the session →
 * we check `profiles.role` in the database (never JWT claims alone).
 */
export async function getCurrentUser(): Promise<User | null> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select(USER_PROFILE_COLUMNS)
    .eq("id", data.user.id)
    .single();

  if (!profile) return null;

  return mapUserProfile(profile);
}

export async function getAdminUser(): Promise<
  (User & { email: string }) | null
> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select(USER_PROFILE_COLUMNS)
    .eq("id", data.user.id)
    .single();

  if (!profile || !isAdminRole(profile.role)) return null;

  return {
    ...mapUserProfile(profile),
    email: data.user.email ?? "",
  };
}

export function isAdminUser(
  user: User | null
): user is User & { role: "admin" | "super_admin" } {
  return user !== null && isAdminRole(user.role);
}
