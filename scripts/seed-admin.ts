import { and, eq, ne } from "drizzle-orm";
import type { Db } from "../db/client";
import { account, session, user } from "../db/schema";
import { hash } from "../lib/auth/password";
import { isAdminRole, type AdminRole } from "../lib/types/roles";

export type SeedAdminConfig = {
  email: string;
  password: string;
  username?: string;
  role?: AdminRole;
  /**
   * Allow promoting an existing non-admin account. Off by default: anyone can
   * sign up with the admin email first, and promoting that account would hand
   * the admin role to whoever created it.
   */
  promoteExisting?: boolean;
};

export type SeedAdminResult = {
  userId: string;
  email: string;
  role: AdminRole;
  created: boolean;
};

export type ExistingAccountPlan = "create" | "reset-admin" | "promote" | "refuse";

/** What the seed may do with the account it found for the admin email. */
export function planExistingAccount(
  existingRole: string | null,
  promoteExisting = false
): ExistingAccountPlan {
  if (existingRole === null) return "create";
  if (isAdminRole(existingRole)) return "reset-admin";
  return promoteExisting ? "promote" : "refuse";
}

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
    .select({ id: user.id, role: user.role })
    .from(user)
    .where(eq(user.email, email))
    .limit(1);

  const plan = planExistingAccount(existing?.role ?? null, config.promoteExisting);
  if (plan === "refuse") {
    throw new Error(
      `${email} already belongs to a non-admin account that this script did not create. ` +
        "Check who owns it, then re-run with ADMIN_SEED_PROMOTE_EXISTING=1 to promote it."
    );
  }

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

  if (existing) {
    // A password reset or promotion must end every existing sign-in: sessions
    // made before it (possibly by whoever registered the email) stay valid otherwise.
    await db.delete(session).where(eq(session.userId, saved.id));
    if (plan === "promote") {
      // The new admin signs in with the seeded password only; drop logins
      // (e.g. Google) linked before the operator vetted the account.
      await db
        .delete(account)
        .where(and(eq(account.userId, saved.id), ne(account.providerId, "credential")));
    }
  }

  return { userId: saved.id, email, role: saved.role, created: !existing };
}
