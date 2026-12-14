"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth/client";
import { StatusMessage, SubmitButton, type Status } from "@/components/account/primitives";

/** Re-sends the verification link to the signed-in user's own address. */
export function VerifyEmailButton({ email }: { email: string }) {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  async function send() {
    if (pending) return;
    setPending(true);
    setStatus(null);
    try {
      const { error } = await authClient.sendVerificationEmail({ email, callbackURL: "/account?verified=1" });
      if (error?.status === 429) {
        setStatus({ kind: "error", message: "You've asked for a few links already. Wait an hour, then try again." });
      } else if (error) {
        setStatus({ kind: "error", message: "We couldn't send the email. Try again in a minute." });
      } else {
        setStatus({ kind: "success", message: `Sent. Open the link in the email to ${email}; it works for 24 hours.` });
      }
    } catch {
      setStatus({ kind: "error", message: "Something went wrong. Check your connection and try again." });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="grid gap-3">
      <div>
        <SubmitButton type="button" pending={pending} onClick={send}>
          Send verification email
        </SubmitButton>
      </div>
      <StatusMessage status={status} />
    </div>
  );
}
