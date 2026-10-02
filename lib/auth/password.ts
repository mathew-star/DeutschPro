import bcrypt from "bcryptjs";
import { hashPassword, verifyPassword as verifyScrypt } from "better-auth/crypto";

const BCRYPT_PREFIX = /^\$2[aby]\$/;

/** New passwords always use Better Auth's default scrypt. */
export const hash = hashPassword;

/**
 * Accepts both formats: bcrypt hashes migrated from Supabase Auth and Better
 * Auth's scrypt hashes. Lets existing users sign in without a reset.
 */
export async function verify({ hash, password }: { hash: string; password: string }) {
  if (BCRYPT_PREFIX.test(hash)) return bcrypt.compare(password, hash);
  return verifyScrypt({ hash, password });
}
