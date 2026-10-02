import { NextResponse, type NextRequest } from "next/server";
import { invalidBody, serverError } from "@/lib/api/responses";
import { startTestSchema } from "@/lib/public/test-validation";
import {
  startTestSession,
  TestServiceError,
} from "@/lib/public/test-service";
import type { TestSettings } from "@/lib/public/test-types";
import { clientIp, hashIp } from "@/lib/security/client-ip";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const ipHash = hashIp(clientIp(request.headers));
  const limited = await rateLimit(`test-start:${ipHash}`, RATE_LIMITS.testStart);
  if (!limited.ok) return tooManyRequests(limited);

  const body = await readJsonBody(request, 4 * 1024);
  if (!body.ok) return invalidBody(body.status);

  const parsed = startTestSchema.safeParse(body.data);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid settings.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const settings: TestSettings = {
    testType: input.testType,
    professionSlug: input.professionSlug ?? null,
    difficulty: input.difficulty,
    questionCount: input.questionCount,
    timerMode: input.timerMode,
    timerSeconds: input.timerMode === "none" ? null : input.timerSeconds ?? null,
    skillFocus: input.skillFocus,
  };

  try {
    const result = await startTestSession(settings, { ipHash });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof TestServiceError) {
      const status = error.code === "NO_QUESTIONS" ? 422 : 404;
      return NextResponse.json(
        { error: error.message, code: error.code },
        { status }
      );
    }
    return serverError("api/test/start", error);
  }
}
