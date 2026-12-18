"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { isAPIError } from "better-auth/api";
import { z } from "zod";
import { findOwnSessionToken, usernameTaken } from "@/db/queries/users";
import { auth } from "@/lib/auth";
import { AuthorizationError, requireUser } from "@/lib/auth/session";
import { usernameSchema } from "@/lib/auth/username";
import { profileSchema, type ProfileValues } from "@/lib/account/profile";
import { setShowActivity } from "@/lib/daily/daily-service";
import { clientIp, hashIp } from "@/lib/security/client-ip";
import { RATE_LIMITS, rateLimit } from "@/lib/security/rate-limit";

export type AccountResult<T = undefined> = { ok: true; data: T } | { ok: false; error: string };

function failure(error: unknown, context: string): { ok: false; error: string } {
  if (error instanceof AuthorizationError) return { ok: false, error: "Please sign in again." };
  if (error instanceof z.ZodError) {
    return { ok: false, error: error.issues[0]?.message ?? "Invalid input." };
  }
  // Messages from our own hooks (username taken, invalid bio…) are user-safe.
  if (isAPIError(error) && error.status === "BAD_REQUEST") {
    return { ok: false, error: error.message || "Invalid input." };
  }
  console.error(`[account:${context}]`, error);
  return { ok: false, error: "Something went wrong. Please try again." };
}

/**
 * Updates the signed-in user's profile through Better Auth so validation
 * hooks run and the session cookie cache is refreshed immediately.
 */
export async function updateProfileAction(input: unknown): Promise<AccountResult<ProfileValues>> {
  try {
    const user = await requireUser();
    const limited = await rateLimit(`profile-update:${user.id}`, RATE_LIMITS.profileUpdate);
    if (!limited.ok) return { ok: false, error: "Too many changes. Try again in a few minutes." };

    const values = profileSchema.parse(input);
    await auth.api.updateUser({
      headers: await headers(),
      body: {
        name: values.name,
        username: values.username,
        bio: values.bio ?? "",
        professionId: values.professionId ?? "",
      },
    });

    // Author names/handles appear on cached blog and profile pages.
    if (user.username) revalidatePath(`/u/${user.username}`);
    revalidatePath(`/u/${values.username}`);
    revalidatePath("/blog", "layout");
    return { ok: true, data: values };
  } catch (error) {
    return failure(error, "updateProfile");
  }
}

/** Signs out one of the user's other devices. The token never leaves the server. */
export async function revokeSessionAction(sessionId: unknown): Promise<AccountResult> {
  try {
    const user = await requireUser();
    const id = z.uuid().parse(sessionId);
    const token = await findOwnSessionToken(user.id, id);
    if (!token) return { ok: false, error: "That session no longer exists." };
    await auth.api.revokeSession({ headers: await headers(), body: { token } });
    return { ok: true, data: undefined };
  } catch (error) {
    return failure(error, "revokeSession");
  }
}

export type UsernameCheck =
  | { status: "available"; username: string }
  | { status: "taken" | "invalid"; message: string };

/** Live availability check for the sign-up and profile forms (public, rate-limited). */
export async function checkUsernameAction(raw: unknown, excludeOwn = false): Promise<UsernameCheck> {
  const parsed = usernameSchema.safeParse(typeof raw === "string" ? raw : "");
  if (!parsed.success) {
    return { status: "invalid", message: parsed.error.issues[0]?.message ?? "Invalid username" };
  }
  const requestHeaders = await headers();
  const limited = await rateLimit(
    `username-check:${hashIp(clientIp(requestHeaders))}`,
    RATE_LIMITS.usernameCheck
  );
  if (!limited.ok) return { status: "invalid", message: "Too many checks. Slow down a little." };

  let ownId: string | undefined;
  if (excludeOwn) {
    const session = await auth.api.getSession({ headers: requestHeaders });
    ownId = session?.user.id;
  }
  return (await usernameTaken(parsed.data, ownId))
    ? { status: "taken", message: "That username is already taken" }
    : { status: "available", username: parsed.data };
}

/** Sets the profession that picks the learner's daily words (/today). Null means General. */
export async function setDailyProfessionAction(professionId: unknown): Promise<AccountResult<{ professionId: string | null }>> {
  try {
    const user = await requireUser();
    const limited = await rateLimit(`profile-update:${user.id}`, RATE_LIMITS.profileUpdate);
    if (!limited.ok) return { ok: false, error: "Too many changes. Try again in a few minutes." };

    const id = z.uuid().nullable().parse(professionId);
    // Through Better Auth so the profession hook validates the id like the profile form does.
    await auth.api.updateUser({ headers: await headers(), body: { professionId: id ?? "" } });
    if (user.username) revalidatePath(`/u/${user.username}`);
    return { ok: true, data: { professionId: id } };
  } catch (error) {
    return failure(error, "setDailyProfession");
  }
}

/** Shows or hides the daily-practice calendar on the learner's public profile. */
export async function setShowActivityAction(show: unknown): Promise<AccountResult<{ show: boolean }>> {
  try {
    const user = await requireUser();
    const limited = await rateLimit(`profile-update:${user.id}`, RATE_LIMITS.profileUpdate);
    if (!limited.ok) return { ok: false, error: "Too many changes. Try again in a few minutes." };

    const value = z.boolean().parse(show);
    const username = await setShowActivity(user.id, value);
    if (username) revalidatePath(`/u/${username}`);
    return { ok: true, data: { show: value } };
  } catch (error) {
    return failure(error, "setShowActivity");
  }
}
