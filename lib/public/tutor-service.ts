import "server-only";
import { groqConversation } from "@/lib/ai/groq";
import { readTutorHistory, signTutorHistory } from "@/lib/ai/tutor-history";
import { serverEnv } from "@/lib/env";
import { getProfessionBySlug } from "@/lib/public/content";
import {
  detectLearnerLanguage,
  normalizeTutorReply,
  prepareTurns,
  tutorRefusal,
  tutorSystemPrompt,
} from "@/lib/public/tutor";

type TutorFailure = "expired" | "unknown-profession" | "model-unavailable";
type TutorResult =
  | { ok: true; reply: string; historyToken: string }
  | { ok: false; reason: TutorFailure };

/** Server-owned conversation context keeps client text out of assistant-role history. */
export async function answerTutorMessage(input: {
  message: string;
  historyToken?: string;
  professionSlug: string | null;
  signal: AbortSignal;
}): Promise<TutorResult> {
  const secret = serverEnv().BETTER_AUTH_SECRET;
  const history = readTutorHistory(input.historyToken, input.professionSlug, secret);
  if (!history) return { ok: false, reason: "expired" };

  const profession = input.professionSlug ? await getProfessionBySlug(input.professionSlug) : null;
  if (input.professionSlug && !profession) return { ok: false, reason: "unknown-profession" };

  const turns = prepareTurns(history, input.message);
  const refusal = tutorRefusal(input.message);
  const raw = refusal ?? await groqConversation({
    system: tutorSystemPrompt(profession, detectLearnerLanguage(input.message)),
    turns,
    signal: input.signal,
  });
  const reply = raw ? normalizeTutorReply(raw) : null;
  if (!reply) return { ok: false, reason: "model-unavailable" };

  return {
    ok: true,
    reply,
    historyToken: signTutorHistory(
      [...turns, { role: "assistant", content: reply }], input.professionSlug, secret
    ),
  };
}
