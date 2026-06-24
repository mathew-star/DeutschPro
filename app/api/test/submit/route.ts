import { NextResponse, type NextRequest } from "next/server";
import { submitTestSchema } from "@/lib/public/test-validation";
import {
  submitTestSession,
  TestServiceError,
} from "@/lib/public/test-service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = submitTestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid submission.", issues: parsed.error.flatten() },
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
    console.error("[api/test/submit] error:", error);
    return NextResponse.json(
      { error: "Could not submit the test. Please try again." },
      { status: 500 }
    );
  }
}
