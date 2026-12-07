import { NextResponse, type NextRequest } from "next/server";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import { isGroqConfigured } from "@/lib/ai/groq";
import { writingRequestSchema } from "@/lib/public/exam/writing";
import { markWriting } from "@/lib/public/exam/writing-service";
import { clientIp, hashIp } from "@/lib/security/client-ip";
import { rateLimit, tooManyRequests, type RateLimitRule } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** One hand-in marks up to three texts, so the limits count hand-ins, not texts. */
const WRITING_BURST: RateLimitRule = { limit: 2, windowSec: 60 };
const WRITING_HOURLY: RateLimitRule = { limit: 8, windowSec: 60 * 60 };

/** AI marking for the mock exam's writing part. Anonymous; nothing is stored. */
export async function POST(request: NextRequest) {
  if (request.headers.get("origin") !== request.nextUrl.origin) {
    return apiError("Forbidden origin.", 403);
  }
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")) {
    return apiError("Content-Type must be application/json.", 415);
  }
  if (!isGroqConfigured()) return apiError("Writing feedback is not available right now.", 503);

  const body = await readJsonBody(request, 16 * 1024);
  if (!body.ok) return invalidBody(body.status);

  const parsed = writingRequestSchema.safeParse(body.data);
  if (!parsed.success) return apiError("Invalid answers.", 400);

  try {
    // An AI endpoint must stop when its spend limiter is unavailable.
    const key = `exam-writing:${hashIp(clientIp(request.headers))}`;
    try {
      const burst = await rateLimit(`${key}:minute`, WRITING_BURST, { failClosed: true });
      if (!burst.ok) return tooManyRequests(burst);
      const hourly = await rateLimit(`${key}:hour`, WRITING_HOURLY, { failClosed: true });
      if (!hourly.ok) return tooManyRequests(hourly);
    } catch (error) {
      console.error("[exam-writing] rate limiter unavailable:", error instanceof Error ? error.name : "unknown");
      return apiError("Writing feedback is temporarily unavailable. Please try again shortly.", 503);
    }

    const result = await markWriting(parsed.data, request.signal);
    if (!result.ok) {
      switch (result.reason) {
        case "unknown-mock":
        case "unknown-task":
          return apiError("Unknown writing task.", 400);
        case "model-unavailable":
          return apiError("The marking could not finish just now. Your texts are still here; please try again.", 502);
        default: {
          const unreachable: never = result.reason;
          return unreachable;
        }
      }
    }
    return NextResponse.json({ feedback: result.feedback }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return serverError("api/exam/writing", error);
  }
}
