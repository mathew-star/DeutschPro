import { NextResponse, type NextRequest } from "next/server";
import { apiError, serverError } from "@/lib/api/responses";
import { getCurrentUser } from "@/lib/auth/session";
import { getActivity } from "@/lib/daily/daily-service";
import { NO_STORE, timeZoneFrom } from "@/lib/daily/http";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** The signed-in learner's streak and a year of daily activity (header pill, calendar). */
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return apiError("Not signed in.", 401, NO_STORE);

    const limited = await rateLimit(`daily-read:u:${user.id}`, RATE_LIMITS.dailyRead);
    if (!limited.ok) return tooManyRequests(limited);

    const data = await getActivity(user.id, timeZoneFrom(request.nextUrl.searchParams.get("tz")));
    return NextResponse.json(data, { headers: NO_STORE });
  } catch (error) {
    return serverError("api/daily/me", error);
  }
}
