"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth/client";
import { safeRedirectPath } from "@/lib/security/safe-redirect";
import { t } from "@/lib/design/tokens";

export function BlogAuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeRedirectPath(searchParams.get("next"), "/blog/write");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fieldId = useId();
  const nameId = `${fieldId}-name`;
  const emailId = `${fieldId}-email`;
  const passwordId = `${fieldId}-password`;
  const passwordHintId = `${fieldId}-password-hint`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const displayName = username.trim() || email.split("@")[0];
      const { error: authError } =
        mode === "signup"
          ? await authClient.signUp.email({
              email,
              password,
              name: displayName,
              username: displayName,
            })
          : await authClient.signIn.email({ email, password });

      if (authError) {
        setError(authErrorMessage(authError.status, mode));
        return;
      }

      router.push(next);
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {mode === "signup" ? (
        <div className="space-y-2">
          <label htmlFor={nameId} className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
            Display name
          </label>
          <input
            id={nameId}
            autoComplete="nickname"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. Priya from Kerala"
            className="w-full px-4 py-3 text-[14px] outline-none"
            style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color: t.ink }}
          />
        </div>
      ) : null}

      <div className="space-y-2">
        <label htmlFor={emailId} className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
          Email
        </label>
        <input
          id={emailId}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 text-[14px] outline-none"
          style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color: t.ink }}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor={passwordId} className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
          Password
        </label>
        <input
          id={passwordId}
          type="password"
          aria-describedby={mode === "signup" ? passwordHintId : undefined}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={10}
          maxLength={128}
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          className="w-full px-4 py-3 text-[14px] outline-none"
          style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color: t.ink }}
        />
        {mode === "signup" ? (
          <p id={passwordHintId} className="text-[12px]" style={{ color: t.graphite }}>
            At least 10 characters.
          </p>
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="text-[13px]" style={{ color: t.signal }}>
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="w-full px-4 py-3 text-[14px] font-semibold disabled:opacity-60"
        style={{ background: t.signal, color: t.prose }}
      >
        {loading ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in"}
      </button>

      <p className="text-center text-[13px]" style={{ color: t.graphite }}>
        {mode === "signup" ? (
          <>
            Already have an account?{" "}
            <Link href={`/blog/login?next=${encodeURIComponent(next)}`} style={{ color: t.signal }}>
              Sign in
            </Link>
          </>
        ) : (
          <>
            New here?{" "}
            <Link href={`/blog/signup?next=${encodeURIComponent(next)}`} style={{ color: t.signal }}>
              Create an account
            </Link>
          </>
        )}
      </p>
    </form>
  );
}

function authErrorMessage(status: number, mode: "login" | "signup"): string {
  if (status === 429) return "Too many attempts. Please wait a minute and try again.";
  if (mode === "login") return "Incorrect email or password.";
  if (status === 422) return "Could not create the account. The email may already be registered.";
  return "Could not create the account. Use a valid email and a password of at least 10 characters.";
}
