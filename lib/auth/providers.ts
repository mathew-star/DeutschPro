import "server-only";
import { serverEnv } from "@/lib/env";

/** Whether to show "Continue with Google" (both credentials configured). */
export function isGoogleEnabled(): boolean {
  const env = serverEnv();
  return Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
}
