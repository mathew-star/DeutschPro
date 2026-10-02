import { and, eq } from "drizzle-orm";
import type { Db } from "../db/client";
import { account, user } from "../db/schema";
import { hash } from "../lib/auth/password";
import { isAdminRole, type AdminRole } from "../lib/types/roles";

export type SeedAdminConfig = {
  email: string;
  password: string;
  username?: string;
  role?: AdminRole;
};

export type SeedAdminResult = {
  userId: string;
  email: string;
  role: AdminRole;
  created: boolean;
};

/**
 * Idempotently ensures an admin exists with the given password. Writes the same
 * rows Better Auth's email sign-up would (user + "credential" account with a
 * scrypt hash), then promotes the role — something sign-up can never do.
 */
export async function seedAdminUser(db: Db, config: SeedAdminConfig): Promise<SeedAdminResult> {
  const email = config.email.trim().toLowerCase();
  const username = config.username?.trim() || email.split("@")[0];
  const role = config.role ?? "super_admin";
  if (config.password.length < 10) {
    throw new Error("ADMIN_SEED_PASSWORD must be at least 10 characters.");
  }
  const passwordHash = await hash(config.password);

  const [existing] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.email, email))
    .limit(1);

  const [saved] = existing
    ? await db
        .update(user)
        .set({ role, username, emailVerified: true })
        .where(eq(user.id, existing.id))
        .returning({ id: user.id, role: user.role })
    : await db
        .insert(user)
        .values({ email, name: username, username, role, emailVerified: true })
        .returning({ id: user.id, role: user.role });

  if (!saved || !isAdminRole(saved.role)) {
    throw new Error("Admin verification failed after seed.");
  }

  const credential = and(eq(account.userId, saved.id), eq(account.providerId, "credential"));
  const [cred] = await db.select({ id: account.id }).from(account).where(credential).limit(1);
  if (cred) {
    await db.update(account).set({ password: passwordHash }).where(eq(account.id, cred.id));
  } else {
    await db.insert(account).values({
      userId: saved.id,
      accountId: saved.id,
      providerId: "credential",
      password: passwordHash,
    });
  }

  return { userId: saved.id, email, role: saved.role, created: !existing };
}
