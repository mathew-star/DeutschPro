"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check, Eye, EyeOff, Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { FieldRow } from "@/components/auth/auth-form";
import { t } from "@/lib/design/tokens";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { anyPhrase } from "@/lib/public/phrases";
import { withNodes } from "@/components/site/tx";

const MIN_PASSWORD = 10;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function SubmitButton({ loading, label }: { loading: boolean; label: Phrase }) {
  const lang = useSiteLang();
  return (
    <button type="submit" disabled={loading} className="auth-submit group">
      <span>{phrase(label, lang)}</span>
      {loading ? (
        <Loader2 size={18} className="animate-spin" aria-hidden />
      ) : (
        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden />
      )}
    </button>
  );
}

function FormAlert({ message }: { message: string }) {
  const lang = useSiteLang();
  return (
    <div className="auth-form__alert" aria-live="assertive">
      {message ? (
        <p role="alert" className="auth-form__alert-box">
          {anyPhrase(message, lang)}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Asks for a reset link. The answer is the same whether or not the email has
 * an account, so the form can't be used to find out who is registered.
 */
export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setEmailError("Enter the email you signed up with.");
      return;
    }
    setFormError("");
    setLoading(true);
    try {
      const { error } = await authClient.requestPasswordReset({ email: value, redirectTo: "/reset-password" });
      if (error?.status === 429) {
        setFormError("Too many requests. Wait a while, then try again.");
      } else if (error) {
        setFormError("We couldn't send the email right now. Try again in a minute.");
      } else {
        setSentTo(value);
      }
    } catch {
      setFormError("Something went wrong. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  if (sentTo) {
    return (
      <div className="auth-form">
        <p className="auth-form__notice-box" role="status">
          {withNodes(
            tx(
              "If {email} has a WortSchicht account, a link to choose a new password is on its way. It works for one hour. Check your spam folder if it doesn't arrive in a few minutes."
            ),
            { email: <strong>{sentTo}</strong> }
          )}
        </p>
        <Link href="/login" className="auth-submit group">
          <span>{tx("Back to sign in")}</span>
          <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="auth-form" aria-busy={loading}>
      <FieldRow id="email" index="01" label={tx("Email")} error={emailError}>
        <input
          id="email"
          type="email"
          inputMode="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailError("");
          }}
          placeholder="you@example.com"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="send"
          maxLength={254}
          autoFocus
          aria-invalid={Boolean(emailError)}
          aria-describedby="email-msg"
          className="auth-input"
        />
      </FieldRow>
      <FormAlert message={formError} />
      <SubmitButton loading={loading} label="Send reset link" />
      <p className="auth-switch-copy">
        {tx("Remembered it?")} <Link href="/login">{tx("Sign in")}</Link>
      </p>
    </form>
  );
}

/** Sets a new password from the emailed link (`?token=`, or `?error=INVALID_TOKEN`). */
export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const linkBroken = !token || searchParams.get("error") === "INVALID_TOKEN";

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  if (linkBroken) {
    return (
      <div className="auth-form">
        <p className="auth-form__alert-box" role="alert">
          {tx("This reset link has expired or was already used. Links work once, for one hour.")}
        </p>
        <Link href="/forgot-password" className="auth-submit group">
          <span>{tx("Get a new link")}</span>
          <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || !token) return;
    if (password.length < MIN_PASSWORD) {
      setPasswordError(`Use at least ${MIN_PASSWORD} characters.`);
      return;
    }
    setFormError("");
    setLoading(true);
    try {
      const { error } = await authClient.resetPassword({ newPassword: password, token });
      if (!error) {
        router.replace("/login?reset=1");
        return;
      }
      if (error.status === 429) setFormError("Too many attempts. Wait a few minutes, then try again.");
      else if (error.code === "INVALID_TOKEN") setFormError("This reset link has expired or was already used. Ask for a new one.");
      else if (error.code === "PASSWORD_TOO_LONG") setPasswordError("Use at most 128 characters.");
      else setFormError("We couldn't change your password. Try again.");
    } catch {
      setFormError("Something went wrong. Check your connection and try again.");
    }
    setLoading(false);
  }

  const long = password.length >= MIN_PASSWORD;

  return (
    <form onSubmit={handleSubmit} noValidate className="auth-form" aria-busy={loading}>
      <FieldRow
        id="password"
        index="01"
        label={tx("New password")}
        error={passwordError}
        hint={
          <span className="inline-flex items-center gap-1.5" style={{ color: long ? t.moss : t.graphite }}>
            {long ? <Check size={12} aria-hidden /> : null}
            {tx("At least {n} characters", { n: MIN_PASSWORD })}
            {password ? ` · ${password.length}` : ""}
          </span>
        }
      >
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setPasswordError("");
          }}
          placeholder={tx("Choose a new password")}
          autoComplete="new-password"
          enterKeyHint="done"
          maxLength={128}
          autoFocus
          aria-invalid={Boolean(passwordError)}
          aria-describedby="password-msg"
          className="auth-input"
        />
        <button
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          className="auth-password-toggle"
          aria-label={tx(showPassword ? "Hide password" : "Show password")}
          aria-pressed={showPassword}
        >
          {showPassword ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
          <span>{tx(showPassword ? "Hide" : "Show")}</span>
        </button>
      </FieldRow>
      <FormAlert message={formError} />
      <SubmitButton loading={loading} label="Save new password" />
      <p className="auth-switch-copy">{tx("You'll be signed out on every device and can sign in with the new password.")}</p>
    </form>
  );
}
