import { isAdminRole } from "@/lib/types/roles";

/**
 * Rejection code for accounts that may only sign in with a password. Admins
 * use the separate `/admin/login` door (stricter rate limit, admin-only), so a
 * Google sign-in must never hand them a session through the public one.
 */
export const OAUTH_PASSWORD_ONLY = "password_sign_in_only";

/** Whether a Google sign-in or account link must be refused for this role. */
export function refusesOAuth(role: string | null): boolean {
  return role !== null && isAdminRole(role);
}

/**
 * Better Auth appends its own `error=<code>` to our error callback URL, so the
 * page can carry more than one `error`; the last one is the real reason.
 */
export function lastOAuthError(params: URLSearchParams): string | null {
  return params.getAll("error").at(-1) ?? null;
}

/** A plain-language message for an OAuth callback error code. */
export function oauthErrorMessage(code: string): string {
  switch (code) {
    case "account_not_linked":
      return "This email already has a WortSchicht account with a password. Sign in with your email and password.";
    case OAUTH_PASSWORD_ONLY:
      return "This account can't use Google sign-in. Sign in with your email and password.";
    case "access_denied":
      return "Google sign-in was cancelled.";
    case "email_not_found":
    case "email_not_verified":
      return "Your Google account didn't share a verified email address, so we can't sign you in with it.";
    case "account_already_linked_to_different_user":
      return "This Google account is already connected to a different WortSchicht account.";
    default:
      return "Google sign-in didn't work. Try again.";
  }
}
