import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { TUTOR_LIMITS, tutorTurnSchema, type TutorTurn } from "@/lib/public/tutor";

const TTL_MS = 6 * 60 * 60 * 1000;
const payloadSchema = z.object({
  version: z.literal(1),
  expiresAt: z.number().int().positive(),
  professionSlug: z.string().nullable(),
  turns: z.array(tutorTurnSchema).min(2).max(TUTOR_LIMITS.maxTurns),
}).strict();

function signature(payload: string, secret: string): Buffer {
  return createHmac("sha256", secret).update("deutschpro:tutor:v1:").update(payload).digest();
}

export function signTutorHistory(
  turns: readonly TutorTurn[],
  professionSlug: string | null,
  secret: string,
  now = Date.now()
): string {
  const recent = turns.slice(-TUTOR_LIMITS.maxTurns);
  while (true) {
    const payload = Buffer.from(JSON.stringify({
      version: 1,
      expiresAt: now + TTL_MS,
      professionSlug,
      turns: recent,
    })).toString("base64url");
    const token = `${payload}.${signature(payload, secret).toString("base64url")}`;
    if (token.length <= TUTOR_LIMITS.maxHistoryTokenChars || recent.length <= 2) return token;
    // UTF-8 can make an otherwise valid 12-turn history exceed the request cap.
    recent.splice(0, 2);
  }
}

/** Rejects tampering, expired sessions, scope changes and malformed turn order. */
export function readTutorHistory(
  token: string | undefined,
  professionSlug: string | null,
  secret: string,
  now = Date.now()
): TutorTurn[] | null {
  if (!token) return [];
  if (token.length > TUTOR_LIMITS.maxHistoryTokenChars) return null;
  const parts = token.split(".");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null;

  const provided = Buffer.from(parts[1], "base64url");
  const expected = signature(parts[0], secret);
  if (provided.length !== expected.length || !timingSafeEqual(provided, expected)) return null;

  try {
    const parsed = payloadSchema.safeParse(JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8")));
    if (!parsed.success || parsed.data.expiresAt <= now || parsed.data.professionSlug !== professionSlug) return null;
    const turns = parsed.data.turns;
    if (turns[0]?.role !== "user" || turns.at(-1)?.role !== "assistant") return null;
    if (turns.some((turn, index) => turn.role !== (index % 2 === 0 ? "user" : "assistant"))) return null;
    if (turns.some((turn) => turn.role === "user" && turn.content.length > TUTOR_LIMITS.maxMessageChars)) return null;
    return turns;
  } catch {
    return null;
  }
}
