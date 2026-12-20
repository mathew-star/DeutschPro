"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/client";
import { t } from "@/lib/design/tokens";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { anyPhrase } from "@/lib/public/phrases";
import {
  FieldLabel,
  inputClass,
  inputStyle,
  StatusMessage,
  SubmitButton,
  type Status,
} from "@/components/account/primitives";

const CONFIRM_WORD = "DELETE";

export function DeleteAccount({ hasPassword, postCount }: { hasPassword: boolean; postCount: number }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  const ready = confirmation === CONFIRM_WORD && (!hasPassword || password.length > 0);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready) return;
    setPending(true);
    const { error } = await authClient.deleteUser(hasPassword ? { password } : {});
    setPending(false);
    if (error) {
      setStatus({
        kind: "error",
        message:
          error.code === "INVALID_PASSWORD"
            ? tx("Your password is incorrect.")
            : error.code === "SESSION_EXPIRED"
              ? tx("For safety, sign out and sign in again, then retry.")
              : anyPhrase(error.message ?? "Could not delete your account.", lang),
      });
      return;
    }
    router.replace("/");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <p className="text-[13px] leading-relaxed" style={{ color: t.graphite }}>
        {postCount === 0
          ? tx("This permanently deletes your account, profile and your comments. It can't be undone.")
          : postCount === 1
            ? tx("This permanently deletes your account, profile, your 1 story and your comments. It can't be undone.")
            : tx("This permanently deletes your account, profile, your {n} stories and your comments. It can't be undone.", {
                n: postCount,
              })}
      </p>
      {hasPassword ? (
        <div>
          <FieldLabel htmlFor="delete-password">{tx("Password")}</FieldLabel>
          <input
            id="delete-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            className={inputClass}
            style={inputStyle}
          />
        </div>
      ) : null}
      <div>
        <FieldLabel htmlFor="delete-confirm">{tx("Type {word} to confirm", { word: CONFIRM_WORD })}</FieldLabel>
        <input
          id="delete-confirm"
          value={confirmation}
          onChange={(e) => setConfirmation(e.target.value)}
          autoComplete="off"
          className={inputClass}
          style={inputStyle}
        />
      </div>
      <div>
        <SubmitButton pending={pending} disabled={!ready} tone="danger">
          {tx("Delete my account")}
        </SubmitButton>
      </div>
      <StatusMessage status={status} />
    </form>
  );
}
