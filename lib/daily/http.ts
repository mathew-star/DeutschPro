import "server-only";
import { DEFAULT_TIME_ZONE, isValidTimeZone } from "@/lib/daily/day";
import { timeZoneSchema } from "@/lib/daily/schemas";
import { clientIp, hashIp } from "@/lib/security/client-ip";

/** Personal, per-day data: never cached by a CDN or the browser. */
export const NO_STORE = { "Cache-Control": "private, no-store" } as const;

/** The browser's IANA zone from `?tz=`, or Berlin when it's missing or unknown. */
export function timeZoneFrom(value: string | null): string {
  const parsed = timeZoneSchema.safeParse(value);
  return parsed.success && isValidTimeZone(parsed.data) ? parsed.data : DEFAULT_TIME_ZONE;
}

/** Bodies are Zod-checked for shape; this also rejects zones Intl doesn't know. */
export function knownTimeZone(value: string): string {
  return isValidTimeZone(value) ? value : DEFAULT_TIME_ZONE;
}

/** Rate-limit key: per account when signed in, per hashed IP otherwise. */
export function limiterKey(scope: string, userId: string | null, headers: Headers): string {
  return userId ? `${scope}:u:${userId}` : `${scope}:ip:${hashIp(clientIp(headers))}`;
}
