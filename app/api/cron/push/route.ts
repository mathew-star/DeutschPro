import { NextResponse, type NextRequest } from "next/server";
import { apiError, serverError } from "@/lib/api/responses";
import { NO_STORE } from "@/lib/daily/http";
import { serverEnv } from "@/lib/env";
import { secretsEqual } from "@/lib/push/device-secret";
import { dispatchDueReminders } from "@/lib/push/push-service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * Called every 15 minutes by the external scheduler (cron-job.org) with
 * `Authorization: Bearer $CRON_SECRET`. Sends every reminder that is due.
 */
async function handle(request: NextRequest) {
  try {
    const secret = serverEnv().CRON_SECRET;
    if (!secret) return apiError("Cron is not configured.", 503, NO_STORE);
    const given = request.headers.get("authorization") ?? "";
    if (!secretsEqual(given, `Bearer ${secret}`)) return apiError("Unauthorized.", 401, NO_STORE);

    const result = await dispatchDueReminders();
    if (!result.ok) return apiError("Push sending is not configured.", 503, NO_STORE);
    return NextResponse.json(result.summary, { headers: NO_STORE });
  } catch (error) {
    return serverError("api/cron/push", error);
  }
}

export const GET = handle;
export const POST = handle;
