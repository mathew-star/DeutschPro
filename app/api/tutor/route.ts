import { NextResponse, type NextRequest } from "next/server";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import { groqConversation, isGroqConfigured } from "@/lib/ai/groq";
import { getProfessionBySlug } from "@/lib/public/content";
import { prepareTurns, tutorRequestSchema, tutorSystemPrompt } from "@/lib/public/tutor";
import { clientIp, hashIp } from "@/lib/security/client-ip";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** AI German tutor. Anonymous; the conversation lives in the learner's browser. */
export async function POST(request: NextRequest) {
  if (!isGroqConfigured()) return apiError("The tutor is not available right now.", 503);

  // Caps Groq spend per visitor.
  const limited = await rateLimit(`tutor:${hashIp(clientIp(request.headers))}`, RATE_LIMITS.tutorChat);
  if (!limited.ok) return tooManyRequests(limited);

  const body = await readJsonBody(request, 64 * 1024);
  if (!body.ok) return invalidBody(body.status);

  const parsed = tutorRequestSchema.safeParse(body.data);
  if (!parsed.success) return apiError("Invalid message.", 400);

  const turns = prepareTurns(parsed.data.messages);
  if (!turns) return apiError("Invalid conversation.", 400);

  try {
    const slug = parsed.data.professionSlug;
    const profession = slug ? await getProfessionBySlug(slug) : null;
    const reply = await groqConversation({ system: tutorSystemPrompt(profession), turns });
    if (!reply) return apiError("The tutor could not answer just now. Please try again.", 502);
    return NextResponse.json({ reply, remaining: limited.remaining });
  } catch (error) {
    return serverError("api/tutor", error);
  }
}
