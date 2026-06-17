import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { isAdminRole } from "@/lib/types/roles";

const PROFILE_COLUMNS = "id, username, role, created_at, updated_at";
const SEED_ADMIN_ROLE = "super_admin" as const;

export type SeedAdminConfig = {
  supabaseUrl: string;
  serviceRoleKey: string;
  email: string;
  password: string;
  username?: string;
  role?: "admin" | "super_admin";
};

export type SeedAdminResult = {
  userId: string;
  email: string;
  role: "admin" | "super_admin";
  created: boolean;
};

export function createServiceRoleClient(
  supabaseUrl: string,
  serviceRoleKey: string
): SupabaseClient {
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export async function seedAdminUser(
  config: SeedAdminConfig
): Promise<SeedAdminResult> {
  const supabase = createServiceRoleClient(
    config.supabaseUrl,
    config.serviceRoleKey
  );

  const username = config.username ?? config.email.split("@")[0];
  const role = config.role ?? SEED_ADMIN_ROLE;

  const { data: listData, error: listError } =
    await supabase.auth.admin.listUsers();

  if (listError) {
    throw new Error(`Failed to list users: ${listError.message}`);
  }

  const existing = listData.users.find(
    (u) => u.email?.toLowerCase() === config.email.toLowerCase()
  );

  let userId: string;
  let created = false;

  if (existing) {
    userId = existing.id;
    const { error: updateError } = await supabase.auth.admin.updateUserById(
      userId,
      { password: config.password, email_confirm: true }
    );
    if (updateError) {
      throw new Error(`Failed to update existing user: ${updateError.message}`);
    }
  } else {
    const { data, error } = await supabase.auth.admin.createUser({
      email: config.email,
      password: config.password,
      email_confirm: true,
      user_metadata: { username },
    });

    if (error || !data.user) {
      throw new Error(
        `Failed to create admin user: ${error?.message ?? "unknown error"}`
      );
    }

    userId = data.user.id;
    created = true;
  }

  const { error: profileError } = await supabase.from("profiles").upsert(
    {
      id: userId,
      username,
      role,
    },
    { onConflict: "id" }
  );

  if (profileError) {
    throw new Error(`Failed to upsert profile: ${profileError.message}`);
  }

  const { data: profile, error: verifyError } = await supabase
    .from("profiles")
    .select(PROFILE_COLUMNS)
    .eq("id", userId)
    .single();

  if (verifyError || !profile?.role || !isAdminRole(profile.role)) {
    throw new Error("Admin profile verification failed after seed.");
  }

  return { userId, email: config.email, role: profile.role, created };
}
