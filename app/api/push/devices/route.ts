import { NextResponse, type NextRequest } from "next/server";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import { getCurrentUser } from "@/lib/auth/session";
import { knownTimeZone, limiterKey, NO_STORE } from "@/lib/daily/http";
import { deleteDevice, registerDevice, updateDeviceSettings } from "@/lib/push/push-service";
import { deleteDeviceSchema, registerDeviceSchema, updateDeviceSchema } from "@/lib/push/schemas";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY = 2048;

/** Turns the daily reminder on for this browser. No account needed. */
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    const limited = await rateLimit(limiterKey("push-register", user?.id ?? null, request.headers), RATE_LIMITS.pushRegister);
    if (!limited.ok) return tooManyRequests(limited);

    const body = await readJsonBody(request, MAX_BODY);
    if (!body.ok) return invalidBody(body.status);
    const parsed = registerDeviceSchema.safeParse(body.data);
    if (!parsed.success) return apiError("Invalid reminder settings.", 400);

    const data = await registerDevice({ ...parsed.data, timeZone: knownTimeZone(parsed.data.timeZone) }, user?.id ?? null);
    return NextResponse.json(data, { status: 201, headers: NO_STORE });
  } catch (error) {
    return serverError("api/push/devices POST", error);
  }
}

/** Changes the reminder time (or the zone / installation ID). Needs the device secret. */
export async function PATCH(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    const limited = await rateLimit(limiterKey("push-update", user?.id ?? null, request.headers), RATE_LIMITS.pushUpdate);
    if (!limited.ok) return tooManyRequests(limited);

    const body = await readJsonBody(request, MAX_BODY);
    if (!body.ok) return invalidBody(body.status);
    const parsed = updateDeviceSchema.safeParse(body.data);
    if (!parsed.success) return apiError("Invalid reminder settings.", 400);

    const input = parsed.data.timeZone ? { ...parsed.data, timeZone: knownTimeZone(parsed.data.timeZone) } : parsed.data;
    const result = await updateDeviceSettings(input, user?.id ?? null);
    if (!result.ok) return apiError(result.error, result.status, NO_STORE);
    return NextResponse.json(result.data, { headers: NO_STORE });
  } catch (error) {
    return serverError("api/push/devices PATCH", error);
  }
}

/** Turns the reminder off and forgets this browser. */
export async function DELETE(request: NextRequest) {
  try {
    const limited = await rateLimit(limiterKey("push-update", null, request.headers), RATE_LIMITS.pushUpdate);
    if (!limited.ok) return tooManyRequests(limited);

    const body = await readJsonBody(request, MAX_BODY);
    if (!body.ok) return invalidBody(body.status);
    const parsed = deleteDeviceSchema.safeParse(body.data);
    if (!parsed.success) return apiError("Invalid request.", 400);

    const result = await deleteDevice(parsed.data);
    // Already gone counts as success: the browser's goal (no reminders) is met.
    if (!result.ok && result.status !== 404) return apiError(result.error, result.status, NO_STORE);
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (error) {
    return serverError("api/push/devices DELETE", error);
  }
}
