import "server-only";
import { z } from "zod";
import { findRoleByEmail } from "@/db/queries/users";
import { hash } from "@/lib/auth/password";
import { readBodyText } from "@/lib/security/request";
import { isAdminRole } from "@/lib/types/roles";

/**
 * Every Better Auth request body (sign-in, sign-up, profile update) is small.
 * A cap stops oversized payloads before Better Auth parses and validates them.
 */
export const AUTH_MAX_BODY_BYTES = 16 * 1024;

const PUBLIC_EMAIL_SIGN_IN = "/api/auth/sign-in/email";

const emailOnly = z.object({ email: z.string().max(254) });

export type AuthGuardResult = { ok: true; request: Request } | { ok: false; response: Response };

// Same status and body as Better Auth's own wrong-password reply, so this
// refusal doesn't reveal which emails belong to admins.
function invalidCredentials(): Response {
  return Response.json(
    { code: "INVALID_EMAIL_OR_PASSWORD", message: "Invalid email or password" },
    { status: 401 }
  );
}

/**
 * Admins sign in only through `/admin/login` (stricter limit, admin-only door).
 * Server code there calls `auth.api` directly, so it never passes this guard.
 */
async function isAdminEmailSignIn(pathname: string, body: string): Promise<boolean> {
  if (pathname !== PUBLIC_EMAIL_SIGN_IN) return false;
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return false;
  }
  const parsed = emailOnly.safeParse(data);
  if (!parsed.success) return false;
  const role = await findRoleByEmail(parsed.data.email.trim().toLowerCase());
  return role !== null && isAdminRole(role);
}

/** Caps the body of a Better Auth POST and refuses admin accounts on the public sign-in. */
export async function guardAuthPost(request: Request): Promise<AuthGuardResult> {
  const body = await readBodyText(request, AUTH_MAX_BODY_BYTES);
  if (!body.ok) {
    const message = body.status === 413 ? "Request body too large." : "Invalid request body.";
    return { ok: false, response: Response.json({ message }, { status: body.status }) };
  }

  if (await isAdminEmailSignIn(new URL(request.url).pathname, body.text)) {
    // Spend about the time a real password check takes (hashing on every call:
    // a cached result would answer instantly and reveal admin emails).
    await hash("decoy-password-for-timing");
    return { ok: false, response: invalidCredentials() };
  }

  return {
    ok: true,
    request: new Request(request.url, {
      method: request.method,
      headers: request.headers,
      body: body.text || undefined,
    }),
  };
}
