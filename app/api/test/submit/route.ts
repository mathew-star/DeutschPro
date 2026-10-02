import { NextResponse, type NextRequest } from "next/server";
import { invalidBody, serverError } from "@/lib/api/responses";
import { submitTestSchema } from "@/lib/public/test-validation";
import {
  submitTestSession,
  TestServiceError,
} from "@/lib/public/test-service";
import { clientIp, hashIp } from "@/lib/security/client-ip";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  // Also caps Groq spend: each fresh submit may trigger one AI call.
  const limited = await rateLimit(
    `test-submit:${hashIp(clientIp(request.headers))}`,
    RATE_LIMITS.testSubmit
  );
  if (!limited.ok) return tooManyRequests(limited);

  const body = await readJsonBody(request, 32 * 1024);
  if (!body.ok) return invalidBody(body.status);

  const parsed = submitTestSchema.safeParse(body.data);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid submission.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { token, answers, durationMs } = parsed.data;

  try {
    const result = await submitTestSession(token, answers, durationMs);
    return NextResponse.json(
      { token: result.token, scorePercent: result.result.scorePercent },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof TestServiceError) {
      const status = error.code === "SESSION_NOT_FOUND" ? 404 : 400;
      return NextResponse.json(
        { error: error.message, code: error.code },
        { status }
      );
    }
    return serverError("api/test/submit", error);
  }
}
