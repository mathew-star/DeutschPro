import "server-only";
import type { BetterAuthOptions } from "better-auth";
import { hashIp } from "@/lib/security/client-ip";
import { rateLimit } from "@/lib/security/rate-limit";

type RateLimitStorage = NonNullable<NonNullable<BetterAuthOptions["rateLimit"]>["customStorage"]>;

/**
 * Better Auth builds its key as `<client ip>|<path>`. Stored as-is, that puts
 * raw IPs in the database, which our privacy rule forbids, so the whole key is
 * hashed with the IP salt before it reaches `rate_limits`.
 */
export function authRateLimitKey(betterAuthKey: string, salt?: string): string {
  return `better-auth:${hashIp(betterAuthKey, salt)}`;
}

/** Better Auth's limiter, backed by our atomic Postgres counter (see `rateLimit`). */
export const authRateLimitStorage: RateLimitStorage = {
  async consume(key, rule) {
    const result = await rateLimit(authRateLimitKey(key), { limit: rule.max, windowSec: rule.window });
    return { allowed: result.ok, retryAfter: result.ok ? null : result.retryAfterSec };
  },
};
