import { NextResponse, type NextRequest } from "next/server";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import { isGroqConfigured } from "@/lib/ai/groq";
import { tutorRequestSchema } from "@/lib/public/tutor";
import { answerTutorMessage } from "@/lib/public/tutor-service";
import { clientIp, hashIp } from "@/lib/security/client-ip";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** AI German tutor. Anonymous; the conversation lives in the learner's browser. */
export async function POST(request: NextRequest) {
  if (request.headers.get("origin") !== request.nextUrl.origin) {
    return apiError("Forbidden origin.", 403);
  }
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")) {
    return apiError("Content-Type must be application/json.", 415);
  }
  if (!isGroqConfigured()) return apiError("The tutor is not available right now.", 503);

  const body = await readJsonBody(request, 36 * 1024);
  if (!body.ok) return invalidBody(body.status);

  const parsed = tutorRequestSchema.safeParse(body.data);
  if (!parsed.success) return apiError("Invalid message.", 400);

  try {
    // Unlike public read endpoints, an AI endpoint must stop when its spend limiter is unavailable.
    const key = `tutor:${hashIp(clientIp(request.headers))}`;
    let hourly: Awaited<ReturnType<typeof rateLimit>>;
    try {
      const burst = await rateLimit(`${key}:minute`, RATE_LIMITS.tutorBurst, { failClosed: true });
      if (!burst.ok) return tooManyRequests(burst);
      hourly = await rateLimit(`${key}:hour`, RATE_LIMITS.tutorChat, { failClosed: true });
      if (!hourly.ok) return tooManyRequests(hourly);
    } catch (error) {
      console.error("[tutor] rate limiter unavailable:", error instanceof Error ? error.name : "unknown");
      return apiError("The tutor is temporarily unavailable. Please try again shortly.", 503);
    }

    const result = await answerTutorMessage({
      message: parsed.data.message,
      historyToken: parsed.data.historyToken,
      professionSlug: parsed.data.professionSlug ?? null,
      signal: request.signal,
    });
    if (!result.ok) {
      switch (result.reason) {
        case "expired": return apiError("This conversation has expired. Start a new chat.", 400);
        case "unknown-profession": return apiError("Unknown profession.", 400);
        case "model-unavailable": return apiError("The tutor could not answer just now. Please try again.", 502);
        default: {
          const unreachable: never = result.reason;
          return unreachable;
        }
      }
    }
    return NextResponse.json(
      { reply: result.reply, historyToken: result.historyToken, remaining: hourly.remaining },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return serverError("api/tutor", error);
  }
}
