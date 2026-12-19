import { NextResponse, type NextRequest } from "next/server";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import { getCurrentUser } from "@/lib/auth/session";
import { answer } from "@/lib/daily/daily-service";
import { knownTimeZone, limiterKey, NO_STORE } from "@/lib/daily/http";
import { answerRequestSchema } from "@/lib/daily/schemas";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Checks one answer of today's challenge; records it for signed-in learners. */
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    const limited = await rateLimit(limiterKey("daily-answer", user?.id ?? null, request.headers), RATE_LIMITS.dailyAnswer);
    if (!limited.ok) return tooManyRequests(limited);

    const body = await readJsonBody(request, 1024);
    if (!body.ok) return invalidBody(body.status);
    const parsed = answerRequestSchema.safeParse(body.data);
    if (!parsed.success) return apiError("Invalid answer.", 400);

    const result = await answer(user?.id ?? null, { ...parsed.data, tz: knownTimeZone(parsed.data.tz) });
    if (!result.ok) return apiError(result.error, result.status, NO_STORE);
    return NextResponse.json(result.data, { headers: NO_STORE });
  } catch (error) {
    return serverError("api/daily/answer", error);
  }
}
