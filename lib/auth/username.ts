import { z } from "zod";

/** Mirrors the `user_username_format_check` CHECK constraint in db/schema/auth.ts. */
export const USERNAME_PATTERN = /^[a-z0-9_]{3,30}$/;
export const USERNAME_MIN = 3;
export const USERNAME_MAX = 30;

/**
 * Handles that would impersonate the site or collide with routes. Admins can
 * still exist with any handle; only self-chosen ones are blocked.
 */
const RESERVED = new Set([
  "admin", "administrator", "root", "system", "support", "help", "staff",
  "moderator", "mod", "deutschpro", "official", "team", "security",
  "api", "login", "signup", "logout", "account", "settings", "profile",
  "blog", "test", "tests", "vocabulary", "u", "user", "users", "me",
  "null", "undefined", "anonymous",
]);

/** Lowercases and trims; does not otherwise alter the value (validation does). */
export function normalizeUsername(value: string): string {
  return value.trim().toLowerCase();
}

export const usernameSchema = z
  .string()
  .transform(normalizeUsername)
  .pipe(
    z
      .string()
      .min(USERNAME_MIN, `Username must be at least ${USERNAME_MIN} characters`)
      .max(USERNAME_MAX, `Username must be at most ${USERNAME_MAX} characters`)
      .regex(USERNAME_PATTERN, "Use only lowercase letters, numbers and underscores")
      .refine((v) => !RESERVED.has(v), "This username is reserved")
  );

export const displayNameSchema = z
  .string()
  .trim()
  .min(2, "Name must be at least 2 characters")
  .max(60, "Name must be at most 60 characters")
  // Control characters and zero-width/bidi tricks don't belong in a name.
  .refine((v) => !/[\u0000-\u001f\u007f​-\u200F\u202A-\u202E\u2066-\u2069]/.test(v), "Name contains invalid characters");

/**
 * A valid handle derived from free text (display name or email local part),
 * used when a user signs up without choosing one (e.g. Google). Not
 * guaranteed unique — callers append a suffix on collision.
 */
export function suggestUsername(source: string): string {
  const cleaned = source
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9_]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, USERNAME_MAX - 5);
  const base = cleaned.length >= USERNAME_MIN ? cleaned : `${cleaned || "user"}_de`.slice(0, USERNAME_MAX);
  return RESERVED.has(base) ? `${base}_1` : base;
}

/** `base` with a short numeric suffix, still within the length limit. */
export function withSuffix(base: string, suffix: number): string {
  const tail = `_${suffix}`;
  return `${base.slice(0, USERNAME_MAX - tail.length)}${tail}`;
}
