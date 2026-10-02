"use server";

import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { user } from "@/db/schema";
import { auth } from "@/lib/auth";
import { hash } from "@/lib/auth/password";
import { clientIp } from "@/lib/security/client-ip";
import { RATE_LIMITS, rateLimit } from "@/lib/security/rate-limit";
import { isAdminRole } from "@/lib/types/roles";

const signInSchema = z.object({
  email: z.email().max(254),
  password: z.string().min(1).max(128),
});

export type AdminSignInResult = { ok: true } | { ok: false; error: string };

const INVALID = "Invalid email or password, or this account has no admin access.";

// Hashed once; used to spend comparable time when the account isn't an admin,
// so response timing doesn't reveal which emails are admin accounts.
let decoyHash: Promise<string> | null = null;

export async function adminSignIn(input: unknown): Promise<AdminSignInResult> {
  const parsed = signInSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: INVALID };

  const requestHeaders = await headers();
  const email = parsed.data.email.toLowerCase();
  const limited = await rateLimit(
    `admin-signin:${clientIp(requestHeaders)}`,
    RATE_LIMITS.adminSignIn
  );
  if (!limited.ok) {
    return { ok: false, error: "Too many sign-in attempts. Try again in a few minutes." };
  }

  // Only admins may get a session from this form; decide before signing in so
  // a non-admin never receives session cookies here.
  const [row] = await db
    .select({ role: user.role })
    .from(user)
    .where(eq(user.email, email))
    .limit(1);

  if (!row || !isAdminRole(row.role)) {
    decoyHash ??= hash("decoy-password-for-timing");
    await decoyHash;
    return { ok: false, error: INVALID };
  }

  try {
    await auth.api.signInEmail({
      body: { email, password: parsed.data.password },
      headers: requestHeaders,
    });
    return { ok: true };
  } catch {
    return { ok: false, error: INVALID };
  }
}
