import "server-only";
import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import {
  evaluateWindow,
  type RateLimitResult,
  type RateLimitRule,
} from "@/lib/security/rate-limit-window";

export type { RateLimitResult, RateLimitRule };

export const RATE_LIMITS = {
  testStart: { limit: 10, windowSec: 10 * 60 },
  testSubmit: { limit: 20, windowSec: 10 * 60 },
  testFeedback: { limit: 10, windowSec: 10 * 60 },
  blogUpvote: { limit: 30, windowSec: 60 * 60 },
  blogView: { limit: 1, windowSec: 10 * 60 },
  blogCreate: { limit: 3, windowSec: 60 * 60 },
  blogUpdate: { limit: 20, windowSec: 60 * 60 },
  blogComment: { limit: 5, windowSec: 60 },
  adminSignIn: { limit: 5, windowSec: 15 * 60 },
  profileUpdate: { limit: 10, windowSec: 10 * 60 },
  usernameCheck: { limit: 60, windowSec: 60 },
  tutorBurst: { limit: 5, windowSec: 60 },
  tutorChat: { limit: 30, windowSec: 60 * 60 },
  dailyRead: { limit: 60, windowSec: 60 },
  dailyAnswer: { limit: 60, windowSec: 60 },
  dailyStep: { limit: 20, windowSec: 60 },
  dailyImport: { limit: 3, windowSec: 60 * 60 },
  pushRegister: { limit: 10, windowSec: 60 * 60 },
  pushUpdate: { limit: 30, windowSec: 60 * 60 },
  pushStatus: { limit: 30, windowSec: 10 * 60 },
} as const satisfies Record<string, RateLimitRule>;

const PRUNE_PROBABILITY = 0.01;

/**
 * Fixed-window limiter backed by one atomic upsert in Postgres, so it works
 * across serverless instances without another service. Fails open on DB
 * errors: a limiter outage must not take the product down.
 */
export async function rateLimit(
  key: string,
  rule: RateLimitRule,
  options: { failClosed?: boolean } = {}
): Promise<RateLimitResult> {
  const now = new Date();
  try {
    const result = await db.execute<{ count: number; window_start: string | Date }>(sql`
      INSERT INTO rate_limits (key, count, window_start)
      VALUES (${key}, 1, now())
      ON CONFLICT (key) DO UPDATE SET
        count = CASE
          WHEN rate_limits.window_start <= now() - make_interval(secs => ${rule.windowSec})
          THEN 1 ELSE rate_limits.count + 1 END,
        window_start = CASE
          WHEN rate_limits.window_start <= now() - make_interval(secs => ${rule.windowSec})
          THEN now() ELSE rate_limits.window_start END
      RETURNING count, window_start
    `);

    if (Math.random() < PRUNE_PROBABILITY) {
      void db
        .execute(sql`DELETE FROM rate_limits WHERE window_start < now() - interval '1 day'`)
        .catch(() => undefined);
    }

    const row = result.rows[0];
    if (!row) throw new Error("rate limit upsert returned no row");
    return evaluateWindow(Number(row.count), new Date(row.window_start), rule, now);
  } catch (error) {
    if (options.failClosed) throw error;
    console.error("[rate-limit] failing open:", error);
    return { ok: true, remaining: rule.limit, resetAt: now, retryAfterSec: 0 };
  }
}

export function tooManyRequests(result: RateLimitResult) {
  return NextResponse.json(
    { error: "Too many requests. Please slow down and try again shortly." },
    { status: 429, headers: { "Retry-After": String(result.retryAfterSec) } }
  );
}
