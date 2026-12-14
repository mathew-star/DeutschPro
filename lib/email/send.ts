import "server-only";
import { Resend } from "resend";
import { serverEnv } from "@/lib/env";
import type { EmailContent } from "@/lib/email/templates";

/** Resend's shared test sender: delivers only to the Resend account owner's address. */
const DEV_FROM = "WortSchicht <onboarding@resend.dev>";

export type SendEmailResult = { ok: true; id: string } | { ok: false; error: string };

let client: Resend | null = null;

/** Whether an email provider is configured (password reset and verification depend on it). */
export function isEmailEnabled(): boolean {
  return Boolean(serverEnv().RESEND_API_KEY);
}

function resend(): Resend {
  const key = serverEnv().RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  client ??= new Resend(key);
  return client;
}

/**
 * Sends one transactional email. Never throws for delivery failures: callers
 * run it in the background, so it logs and returns a typed result instead.
 * The body is never logged, because reset and verification links are secrets.
 */
export async function sendEmail(to: string, content: EmailContent): Promise<SendEmailResult> {
  try {
    const { data, error } = await resend().emails.send({
      from: serverEnv().EMAIL_FROM ?? DEV_FROM,
      to,
      subject: content.subject,
      text: content.text,
      html: content.html,
    });
    if (error || !data) {
      console.error("[email] Resend rejected the message", { subject: content.subject, error: error?.name });
      return { ok: false, error: error?.message ?? "Unknown Resend error" };
    }
    return { ok: true, id: data.id };
  } catch (error) {
    console.error("[email] send failed", {
      subject: content.subject,
      error: error instanceof Error ? error.message : String(error),
    });
    return { ok: false, error: "Email delivery failed" };
  }
}
