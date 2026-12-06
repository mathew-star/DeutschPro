import { NextResponse, type NextRequest } from "next/server";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import { findSessionByToken, upsertResultFeedback } from "@/db/queries/tests";
import { levelFeedbackSchema } from "@/lib/public/test-validation";
import { clientIp, hashIp } from "@/lib/security/client-ip";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** "Was this level accurate?" from the result page. Anonymous, keyed by session. */
export async function POST(request: NextRequest) {
  const limited = await rateLimit(
    `test-feedback:${hashIp(clientIp(request.headers))}`,
    RATE_LIMITS.testFeedback
  );
  if (!limited.ok) return tooManyRequests(limited);

  const body = await readJsonBody(request, 4 * 1024);
  if (!body.ok) return invalidBody(body.status);

  const parsed = levelFeedbackSchema.safeParse(body.data);
  if (!parsed.success) return apiError("Invalid feedback.", 400);

  try {
    const session = await findSessionByToken(parsed.data.token);
    // Only finished tests have a level to rate.
    if (!session?.completedAt) return apiError("Result not found.", 404);

    await upsertResultFeedback(session.id, parsed.data.rating, parsed.data.comment);
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    return serverError("api/test/feedback", error);
  }
}
