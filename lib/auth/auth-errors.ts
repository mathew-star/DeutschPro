import { CONTACT_EMAIL } from "@/lib/public/contact";

export type AuthMode = "login" | "signup";
export type AuthField = "name" | "username" | "email" | "password";

/** The error shape Better Auth's client returns. */
export type AuthServerError = { status: number; code?: string; message?: string; statusText?: string };

export type PlacedAuthError = { field?: AuthField; message: string };

const FIELDS: readonly AuthField[] = ["name", "username", "email", "password"];

const SERVER_TROUBLE = `Something went wrong on our side. Please try again in a few minutes. If it keeps happening, email us at ${CONTACT_EMAIL}.`;

/** "[body.email] Invalid email address" → { field: "email", detail: "Invalid email address" }. */
function parseValidation(message: string | undefined): { field?: AuthField; detail: string } {
  const m = /^\[body\.(\w+)\]\s*(.*)$/.exec(message ?? "");
  if (!m) return { detail: message ?? "" };
  const field = FIELDS.find((f) => f === m[1]);
  return { field, detail: m[2] };
}

/** Human message for a field the server rejected, in the form's own words. */
function fieldMessage(field: AuthField): string {
  switch (field) {
    case "email":
      return "Enter a valid email address, like name@example.com.";
    case "password":
      return "Check your password: use 10 to 128 characters.";
    case "username":
      return "Use 3–30 lowercase letters, numbers or underscores.";
    case "name":
      return "Check your name.";
  }
}

/**
 * Turns an auth error into a message the visitor can act on, and the field it
 * belongs to. Anything unexpected keeps a short reference (code or status) so
 * support can tell what happened from a screenshot.
 */
export function placeAuthError(error: AuthServerError, mode: AuthMode): PlacedAuthError {
  if (error.status === 429) {
    return {
      message:
        mode === "signup"
          ? "Too many sign-up attempts from this connection. Please wait up to an hour, then try again."
          : "Too many attempts. Wait a minute, then try again.",
    };
  }

  switch (error.code) {
    case "INVALID_EMAIL_OR_PASSWORD":
      return { message: "That email and password don't match an account." };
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return { field: "email", message: "This email already has an account. Sign in instead." };
    case "USERNAME_TAKEN":
    case "INVALID_USERNAME":
      return { field: "username", message: error.message ?? "Choose a different username." };
    case "INVALID_NAME":
      return { field: "name", message: error.message ?? "Check your name." };
    case "PASSWORD_TOO_SHORT":
      return { field: "password", message: "Use at least 10 characters." };
    case "PASSWORD_TOO_LONG":
      return { field: "password", message: "Use at most 128 characters." };
    case "INVALID_EMAIL":
      return { field: "email", message: "Enter a valid email address." };
    case "INVALID_PASSWORD":
      return { field: "password", message: fieldMessage("password") };
    case "VALIDATION_ERROR": {
      const { field } = parseValidation(error.message);
      if (field) return { field, message: fieldMessage(field) };
      return { message: "Some details aren't valid. Check each field and try again." };
    }
    case "EMAIL_PASSWORD_SIGN_UP_DISABLED":
      return { message: `New sign-ups are paused right now. Please try again later or email us at ${CONTACT_EMAIL}.` };
    case "INVALID_ORIGIN":
    case "MISSING_OR_NULL_ORIGIN":
    case "CROSS_SITE_NAVIGATION_LOGIN_BLOCKED":
      return { message: "Your browser blocked this request. Reload the page and try again." };
    case "FAILED_TO_CREATE_USER":
    case "FAILED_TO_CREATE_SESSION":
      return { message: `${SERVER_TROUBLE} (ref: ${error.code})` };
  }

  if (error.status === 0) return { message: "We couldn't reach the server. Check your connection and try again." };
  if (error.status === 413) return { message: "That request was too large. Shorten your name and try again." };
  if (error.status >= 500) return { message: `${SERVER_TROUBLE} (ref: ${error.status})` };

  const ref = error.code ?? error.status;
  return {
    message:
      mode === "login"
        ? `We couldn't sign you in. Please try again. (ref: ${ref})`
        : `We couldn't create your account. Please try again. If it keeps happening, email us at ${CONTACT_EMAIL}. (ref: ${ref})`,
  };
}
