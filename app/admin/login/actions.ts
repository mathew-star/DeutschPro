"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { findRoleByEmail } from "@/db/queries/users";
import { auth } from "@/lib/auth";
import { hash } from "@/lib/auth/password";
import { clientIp, hashIp } from "@/lib/security/client-ip";
import { RATE_LIMITS, rateLimit } from "@/lib/security/rate-limit";
import { isAdminRole } from "@/lib/types/roles";

const signInSchema = z.object({
  email: z.email().max(254),
  password: z.string().min(1).max(128),
});

export type AdminSignInResult = { ok: true } | { ok: false; error: string };

const INVALID = "Invalid email or password, or this account has no admin access.";

export async function adminSignIn(input: unknown): Promise<AdminSignInResult> {
  const parsed = signInSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: INVALID };

  const requestHeaders = await headers();
  const email = parsed.data.email.toLowerCase();
  const limited = await rateLimit(
    `admin-signin:${hashIp(clientIp(requestHeaders))}`,
    RATE_LIMITS.adminSignIn
  );
  if (!limited.ok) {
    return { ok: false, error: "Too many sign-in attempts. Try again in a few minutes." };
  }

  // Only admins may get a session from this form; decide before signing in so
  // a non-admin never receives session cookies here.
  const role = await findRoleByEmail(email);

  if (!role || !isAdminRole(role)) {
    // Spend about the time a password check takes, on every call, so response
    // timing doesn't reveal which emails are admin accounts.
    await hash("decoy-password-for-timing");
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
