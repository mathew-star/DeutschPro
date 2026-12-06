"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/client";
import { t } from "@/lib/design/tokens";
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
            ? "Your password is incorrect."
            : error.code === "SESSION_EXPIRED"
              ? "For safety, sign out and sign in again, then retry."
              : (error.message ?? "Could not delete your account."),
      });
      return;
    }
    router.replace("/");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <p className="text-[13px] leading-relaxed" style={{ color: t.graphite }}>
        This permanently deletes your account, profile
        {postCount > 0 ? `, your ${postCount} ${postCount === 1 ? "story" : "stories"}` : ""} and your
        comments. It can&apos;t be undone.
      </p>
      {hasPassword ? (
        <div>
          <FieldLabel htmlFor="delete-password">Password</FieldLabel>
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
        <FieldLabel htmlFor="delete-confirm">Type {CONFIRM_WORD} to confirm</FieldLabel>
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
          Delete my account
        </SubmitButton>
      </div>
      <StatusMessage status={status} />
    </form>
  );
}
