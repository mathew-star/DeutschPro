import { NextResponse, type NextRequest } from "next/server";
import { serverError } from "@/lib/api/responses";
import { getCurrentUser } from "@/lib/auth/session";
import { getToday } from "@/lib/daily/daily-service";
import { limiterKey, NO_STORE, timeZoneFrom } from "@/lib/daily/http";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Today's word and questions (no answers), plus progress and streak when signed in. */
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    const limited = await rateLimit(limiterKey("daily-read", user?.id ?? null, request.headers), RATE_LIMITS.dailyRead);
    if (!limited.ok) return tooManyRequests(limited);

    const tz = timeZoneFrom(request.nextUrl.searchParams.get("tz"));
    const data = await getToday(user?.id ?? null, tz);
    return NextResponse.json(data, { headers: NO_STORE });
  } catch (error) {
    return serverError("api/daily", error);
  }
}
