import { NextResponse, type NextRequest } from "next/server";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import { getCurrentUser } from "@/lib/auth/session";
import { knownTimeZone, limiterKey, NO_STORE } from "@/lib/daily/http";
import { recordDeviceStatus } from "@/lib/push/push-service";
import { deviceStatusRequestSchema } from "@/lib/push/schemas";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * The browser's practice snapshot (last day practised, streak, reviews due),
 * so tomorrow's reminder is skipped or worded right. Needs the device secret.
 */
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    const limited = await rateLimit(limiterKey("push-status", user?.id ?? null, request.headers), RATE_LIMITS.pushStatus);
    if (!limited.ok) return tooManyRequests(limited);

    const body = await readJsonBody(request, 1024);
    if (!body.ok) return invalidBody(body.status);
    const parsed = deviceStatusRequestSchema.safeParse(body.data);
    if (!parsed.success) return apiError("Invalid status.", 400);

    const result = await recordDeviceStatus(
      { ...parsed.data, timeZone: knownTimeZone(parsed.data.timeZone) },
      user?.id ?? null
    );
    if (!result.ok) return apiError(result.error, result.status, NO_STORE);
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (error) {
    return serverError("api/push/devices/status", error);
  }
}
