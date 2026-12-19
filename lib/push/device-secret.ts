import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Anonymous devices prove ownership with a random secret handed out once on
 * registration. Only its hash is stored, so a database leak can't be used to
 * change anyone's reminder.
 */

export function newDeviceSecret(): string {
  return randomBytes(32).toString("base64url");
}

export function hashDeviceSecret(secret: string): string {
  return createHash("sha256").update(secret).digest("hex");
}

export function deviceSecretMatches(secret: string, storedHash: string): boolean {
  const actual = Buffer.from(hashDeviceSecret(secret), "hex");
  const expected = Buffer.from(storedHash, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

/** Constant-time comparison for bearer secrets (cron). */
export function secretsEqual(given: string, expected: string): boolean {
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}
