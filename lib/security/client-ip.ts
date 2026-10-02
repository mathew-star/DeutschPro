import "server-only";
import { createHmac } from "node:crypto";
import { serverEnv } from "@/lib/env";

/**
 * Best-effort client IP. On Vercel the first `x-forwarded-for` hop is set by
 * the platform edge and can be trusted; elsewhere treat it as a hint only.
 */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip")?.trim() || "unknown";
}

/** Salted, keyed hash so raw IPs are never stored (test_sessions.ip_hash). */
export function hashIp(ip: string, salt = serverEnv().IP_HASH_SALT): string {
  return createHmac("sha256", salt).update(ip).digest("hex").slice(0, 40);
}
