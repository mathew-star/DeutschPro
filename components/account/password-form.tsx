"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth/client";
import { passwordSchema } from "@/lib/account/profile";
import {
  FieldLabel,
  inputClass,
  inputStyle,
  StatusMessage,
  SubmitButton,
  type Status,
} from "@/components/account/primitives";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { anyPhrase } from "@/lib/public/phrases";

export function PasswordForm() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const parsed = passwordSchema.safeParse(next);
    if (!parsed.success) {
      setStatus({ kind: "error", message: anyPhrase(parsed.error.issues[0]?.message ?? "Invalid password.", lang) });
      return;
    }
    if (next !== confirm) {
      setStatus({ kind: "error", message: tx("The new passwords don't match.") });
      return;
    }
    if (next === current) {
      setStatus({ kind: "error", message: tx("Choose a password you haven't used here.") });
      return;
    }

    setPending(true);
    // Signing out other devices on a password change limits damage from a leaked password.
    const { error } = await authClient.changePassword({
      currentPassword: current,
      newPassword: next,
      revokeOtherSessions: true,
    });
    setPending(false);

    if (error) {
      setStatus({
        kind: "error",
        message:
          error.status === 429
            ? tx("Too many attempts. Wait a minute and try again.")
            : error.code === "INVALID_PASSWORD"
              ? tx("Your current password is incorrect.")
              : tx("Could not change your password. Please try again."),
      });
      return;
    }
    setCurrent("");
    setNext("");
    setConfirm("");
    setStatus({ kind: "success", message: tx("Password changed. Your other devices were signed out.") });
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <div>
        <FieldLabel htmlFor="current-password">{tx("Current password")}</FieldLabel>
        <input
          id="current-password"
          type="password"
          value={current}
          onChange={(e) => setCurrent(e.target.value)}
          autoComplete="current-password"
          required
          className={inputClass}
          style={inputStyle}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="new-password">{tx("New password")}</FieldLabel>
          <input
            id="new-password"
            type="password"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            autoComplete="new-password"
            minLength={10}
            maxLength={128}
            required
            className={inputClass}
            style={inputStyle}
          />
        </div>
        <div>
          <FieldLabel htmlFor="confirm-password">{tx("Confirm new password")}</FieldLabel>
          <input
            id="confirm-password"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
            required
            className={inputClass}
            style={inputStyle}
          />
        </div>
      </div>
      <div>
        <SubmitButton pending={pending} disabled={!current || !next || !confirm}>
          {tx("Change password")}
        </SubmitButton>
      </div>
      <StatusMessage status={status} />
    </form>
  );
}
