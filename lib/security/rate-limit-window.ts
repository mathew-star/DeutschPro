export interface RateLimitRule {
  /** Max requests allowed per window. */
  limit: number;
  windowSec: number;
}

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  resetAt: Date;
  retryAfterSec: number;
}

/** Pure decision from the counter row the DB returned (kept pure for tests). */
export function evaluateWindow(
  count: number,
  windowStart: Date,
  rule: RateLimitRule,
  now: Date
): RateLimitResult {
  const resetAt = new Date(windowStart.getTime() + rule.windowSec * 1000);
  const retryAfterSec = Math.max(1, Math.ceil((resetAt.getTime() - now.getTime()) / 1000));
  return {
    ok: count <= rule.limit,
    remaining: Math.max(0, rule.limit - count),
    resetAt,
    retryAfterSec,
  };
}
