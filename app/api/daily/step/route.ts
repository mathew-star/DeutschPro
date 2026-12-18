import { NextResponse, type NextRequest } from "next/server";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import { getCurrentUser } from "@/lib/auth/session";
import { markStep } from "@/lib/daily/daily-service";
import { knownTimeZone, NO_STORE } from "@/lib/daily/http";
import { stepRequestSchema } from "@/lib/daily/schemas";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Marks "word of the day learned" or "reviews opened" for today (signed in). */
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return apiError("Sign in to save your progress.", 401);

    const limited = await rateLimit(`daily-step:u:${user.id}`, RATE_LIMITS.dailyStep);
    if (!limited.ok) return tooManyRequests(limited);

    const body = await readJsonBody(request, 512);
    if (!body.ok) return invalidBody(body.status);
    const parsed = stepRequestSchema.safeParse(body.data);
    if (!parsed.success) return apiError("Invalid step.", 400);

    await markStep(user.id, parsed.data.step, knownTimeZone(parsed.data.tz));
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (error) {
    return serverError("api/daily/step", error);
  }
}
