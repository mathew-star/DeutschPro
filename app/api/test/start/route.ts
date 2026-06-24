import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { startTestSchema } from "@/lib/public/test-validation";
import {
  startTestSession,
  TestServiceError,
} from "@/lib/public/test-service";
import type { TestSettings } from "@/lib/public/test-types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function hashClient(request: NextRequest): string | null {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "";
  const ua = request.headers.get("user-agent") ?? "";
  if (!ip && !ua) return null;
  return createHash("sha256").update(`${ip}|${ua}`).digest("hex").slice(0, 40);
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const parsed = startTestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid settings.", issues: parsed.error.flatten() },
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
    const result = await startTestSession(settings, {
      ipHash: hashClient(request),
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof TestServiceError) {
      const status = error.code === "NO_QUESTIONS" ? 422 : 404;
      return NextResponse.json(
        { error: error.message, code: error.code },
        { status }
      );
    }
    console.error("[api/test/start] error:", error);
    return NextResponse.json(
      { error: "Could not start the test. Please try again." },
      { status: 500 }
    );
  }
}
