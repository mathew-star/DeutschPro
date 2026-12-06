import "server-only";
import Groq from "groq-sdk";

/**
 * Default Groq model — override with GROQ_MODEL in .env.
 * Groq shut down llama-3.3-70b-versatile on 2026-08-16; this is its
 * recommended replacement.
 */
export const DEFAULT_MODEL = "openai/gpt-oss-120b";

/** Model IDs Groq has shut down. A GROQ_MODEL set to one of these is ignored. */
const RETIRED_MODELS = new Set([
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
  "llama3-70b-8192",
  "llama3-8b-8192",
  "mixtral-8x7b-32768",
  "gemma2-9b-it",
]);

/** Extra completion tokens for a reasoning model's hidden thinking. */
const REASONING_TOKEN_BUDGET = 1024;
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

export function resolveModel(configured: string | undefined): string {
  const model = configured?.trim();
  if (!model || RETIRED_MODELS.has(model)) return DEFAULT_MODEL;
  return model;
}

/**
 * gpt-oss and Qwen 3 models think before answering, and that thinking counts
 * against max_tokens. Keep it short, leave it out of the reply, and add room
 * for it so the visible answer is not cut off or empty.
 */
export function modelParams(model: string, maxTokens: number) {
  if (/gpt-oss/i.test(model)) {
    return {
      max_tokens: maxTokens + REASONING_TOKEN_BUDGET,
      reasoning_effort: "low" as const,
      include_reasoning: false,
    };
  }
  if (/qwen3/i.test(model)) {
    return {
      max_tokens: maxTokens + REASONING_TOKEN_BUDGET,
      reasoning_effort: "none" as const,
      include_reasoning: false,
    };
  }
  return { max_tokens: maxTokens };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function groqChat(
  options: GroqChatOptions
): Promise<string | null> {
  const groq = getClient();
  if (!groq) return null;

  const model = resolveModel(process.env.GROQ_MODEL);

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const completion = await groq.chat.completions.create({
        model,
        temperature: options.temperature ?? 0.55,
        ...modelParams(model, options.maxTokens ?? 280),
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
  return resolveModel(process.env.GROQ_MODEL);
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
  signal?: AbortSignal;
}): Promise<string | null> {
  const groq = getClient();
  if (!groq) return null;

  const model = resolveModel(process.env.GROQ_MODEL);

  try {
    // Do not multiply anonymous requests through SDK retries; the visitor can retry deliberately.
    const completion = await groq.chat.completions.create({
      model,
      temperature: options.temperature ?? 0.35,
      ...modelParams(model, options.maxTokens ?? 400),
      messages: [{ role: "system", content: options.system }, ...options.turns],
    }, {
      maxRetries: 0,
      timeout: 12_000,
      signal: options.signal
        ? AbortSignal.any([options.signal, AbortSignal.timeout(12_000)])
        : AbortSignal.timeout(12_000),
    });
    return completion.choices[0]?.message?.content?.trim() ?? null;
  } catch (error) {
    // SDK errors can include request data. Log only the type, never a learner's text.
    console.error("[groq:tutor] request failed:", error instanceof Error ? error.name : "unknown");
    return null;
  }
}
