import { NextResponse, type NextRequest } from "next/server";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import { getCurrentUser } from "@/lib/auth/session";
import { importLocalDays } from "@/lib/daily/daily-service";
import { knownTimeZone, NO_STORE } from "@/lib/daily/http";
import { importRequestSchema } from "@/lib/daily/schemas";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** One-time import of the streak a learner built in this browser before signing in. */
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return apiError("Sign in to save your streak.", 401);

    const limited = await rateLimit(`daily-import:u:${user.id}`, RATE_LIMITS.dailyImport);
    if (!limited.ok) return tooManyRequests(limited);

    const body = await readJsonBody(request, 8 * 1024);
    if (!body.ok) return invalidBody(body.status);
    const parsed = importRequestSchema.safeParse(body.data);
    if (!parsed.success) return apiError("Invalid progress data.", 400);

    const result = await importLocalDays(user.id, { ...parsed.data, tz: knownTimeZone(parsed.data.tz) });
    return NextResponse.json(result, { headers: NO_STORE });
  } catch (error) {
    return serverError("api/daily/import", error);
  }
}
