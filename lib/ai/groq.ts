import "server-only";
import Groq from "groq-sdk";

/** Default Groq model — override with GROQ_MODEL in .env */
const DEFAULT_MODEL = "llama-3.3-70b-versatile";
const MAX_RETRIES = 2;
const REQUEST_TIMEOUT_MS = 25_000;

let client: Groq | null = null;

function getClient(): Groq | null {
  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) return null;
  if (!client) {
    client = new Groq({ apiKey, timeout: REQUEST_TIMEOUT_MS });
  }
  return client;
}

export interface GroqChatOptions {
  system: string;
  user: string;
  temperature?: number;
  maxTokens?: number;
}

/** Strip markdown artefacts so the UI always gets a plain paragraph. */
export function sanitizeInsightText(text: string): string {
  return text
    .replace(/^#+\s*/gm, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/^[-•*]\s+/gm, "")
    .replace(/\n{2,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function groqChat(
  options: GroqChatOptions
): Promise<string | null> {
  const groq = getClient();
  if (!groq) return null;

  const model = process.env.GROQ_MODEL?.trim() || DEFAULT_MODEL;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const completion = await groq.chat.completions.create({
        model,
        temperature: options.temperature ?? 0.55,
        max_tokens: options.maxTokens ?? 280,
        messages: [
          { role: "system", content: options.system },
          { role: "user", content: options.user },
        ],
      });

      const raw = completion.choices[0]?.message?.content?.trim();
      if (!raw) continue;

      const cleaned = sanitizeInsightText(raw);
      if (cleaned.length >= 40) return cleaned;
    } catch (error) {
      const retryable =
        error instanceof Error &&
        /rate|timeout|503|502|429/i.test(error.message);

      console.error(
        `[groq] attempt ${attempt + 1}/${MAX_RETRIES + 1} failed:`,
        error
      );

      if (attempt < MAX_RETRIES && retryable) {
        await sleep(400 * (attempt + 1));
        continue;
      }
      break;
    }
  }

  return null;
}

export function isGroqConfigured(): boolean {
  return Boolean(process.env.GROQ_API_KEY?.trim());
}

export function getGroqModelName(): string {
  return process.env.GROQ_MODEL?.trim() || DEFAULT_MODEL;
}

export interface GroqTurn {
  role: "user" | "assistant";
  content: string;
}

/**
 * Multi-turn chat for the tutor. Unlike groqChat, line breaks are kept (the
 * widget renders them) and short replies such as "Richtig!" are allowed.
 */
export async function groqConversation(options: {
  system: string;
  turns: GroqTurn[];
  temperature?: number;
  maxTokens?: number;
}): Promise<string | null> {
  const groq = getClient();
  if (!groq) return null;

  const model = process.env.GROQ_MODEL?.trim() || DEFAULT_MODEL;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const completion = await groq.chat.completions.create({
        model,
        temperature: options.temperature ?? 0.5,
        max_tokens: options.maxTokens ?? 450,
        messages: [{ role: "system", content: options.system }, ...options.turns],
      });
      const raw = completion.choices[0]?.message?.content?.trim();
      if (raw) return raw;
    } catch (error) {
      const retryable = error instanceof Error && /rate|timeout|503|502|429/i.test(error.message);
      console.error(`[groq:chat] attempt ${attempt + 1}/${MAX_RETRIES + 1} failed:`, error);
      if (attempt < MAX_RETRIES && retryable) {
        await sleep(400 * (attempt + 1));
        continue;
      }
      break;
    }
  }
  return null;
}
