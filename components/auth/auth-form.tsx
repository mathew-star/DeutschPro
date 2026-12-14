"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check, Eye, EyeOff, Loader2, X } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { lastOAuthError, oauthErrorMessage } from "@/lib/auth/oauth";
import { checkUsernameAction, type UsernameCheck } from "@/lib/account/actions";
import { signUpSchema } from "@/lib/account/profile";
import { suggestUsername } from "@/lib/auth/username";
import { safeRedirectPath } from "@/lib/security/safe-redirect";
import { t } from "@/lib/design/tokens";
import { MemberPass } from "@/components/auth/member-pass";

type Mode = "login" | "signup";
type FieldName = "name" | "username" | "email" | "password";
type FieldErrors = Partial<Record<FieldName, string>>;

/** Why the visitor was sent here, read from `?next=` (shown above the form). */
function reasonFor(next: string): string | null {
  if (next.startsWith("/blog/write")) return "write your story";
  if (next.startsWith("/blog/my-posts")) return "see your posts";
  if (next.startsWith("/account")) return null;
  if (next.startsWith("/blog/")) return "join the discussion";
  return null;
}

type ServerError = { status: number; code?: string; message?: string };

/** Maps an auth error to the field it belongs to, or to the form as a whole. */
function placeError(error: ServerError, mode: Mode): { field?: FieldName; message: string } {
  if (error.status === 429) return { message: "Too many attempts. Wait a minute, then try again." };
  switch (error.code) {
    case "INVALID_EMAIL_OR_PASSWORD":
      return { message: "That email and password don't match an account." };
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return { field: "email", message: "This email already has an account. Sign in instead." };
    case "USERNAME_TAKEN":
    case "INVALID_USERNAME":
      return { field: "username", message: error.message ?? "Choose a different username." };
    case "INVALID_NAME":
      return { field: "name", message: error.message ?? "Check your name." };
    case "PASSWORD_TOO_SHORT":
      return { field: "password", message: "Use at least 10 characters." };
    case "PASSWORD_TOO_LONG":
      return { field: "password", message: "Use at most 128 characters." };
    case "INVALID_EMAIL":
      return { field: "email", message: "Enter a valid email address." };
    default:
      return {
        message:
          mode === "login"
            ? "We couldn't sign you in. Please try again."
            : "We couldn't create your account. Please try again.",
      };
  }
}

export function FieldRow({
  id,
  index,
  label,
  error,
  hint,
  aside,
  children,
}: {
  id: string;
  index: string;
  label: string;
  error?: string;
  hint?: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="auth-field__label-row">
        <label htmlFor={id} className="auth-field__label">
          <span className={error ? "auth-field__index auth-field__index--error" : "auth-field__index"}>
            {index}
          </span>
          <span className="auth-field__name">{label}</span>
        </label>
        {aside}
      </div>
      <div className={error ? "auth-field-control auth-field-control--error" : "auth-field-control"}>
        {children}
      </div>
      <div id={`${id}-msg`} className="auth-field__msg" aria-live="polite">
        {error ? (
          <span className="inline-flex items-start gap-1.5" style={{ color: t.error }}>
            <X size={13} className="mt-[2px] shrink-0" aria-hidden /> {error}
          </span>
        ) : (
          hint ?? null
        )}
      </div>
    </div>
  );
}

export function AuthForm({
  mode,
  googleEnabled,
  emailEnabled,
}: {
  mode: Mode;
  googleEnabled: boolean;
  emailEnabled: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeRedirectPath(searchParams.get("next"), "/account");
  const reason = reasonFor(next);
  const { data: session, isPending: sessionPending } = authClient.useSession();

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [usernameEdited, setUsernameEdited] = useState(false);
  const [usernameCheck, setUsernameCheck] = useState<UsernameCheck | "checking" | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const checkTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const checkSeq = useRef(0);
  const nameRef = useRef<HTMLInputElement>(null);
  const usernameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  /** Only called from event handlers (never during render). */
  function focusField(field: FieldName) {
    const target = { name: nameRef, username: usernameRef, email: emailRef, password: passwordRef }[field];
    target.current?.focus();
  }

  const values = { name, username, email, password };

  function setFieldError(field: FieldName, message: string | undefined) {
    setFieldErrors((prev) => ({ ...prev, [field]: message }));
  }

  /** Validate one field on blur — only once the user has typed something. */
  function validateField(field: FieldName) {
    if (mode === "login" || !values[field]) return;
    const result = signUpSchema.shape[field].safeParse(values[field]);
    setFieldError(field, result.success ? undefined : result.error.issues[0]?.message);
  }

  function scheduleUsernameCheck(value: string) {
    if (checkTimer.current) clearTimeout(checkTimer.current);
    if (!value.trim()) {
      setUsernameCheck(null);
      return;
    }
    setUsernameCheck("checking");
    const seq = ++checkSeq.current;
    checkTimer.current = setTimeout(async () => {
      const result = await checkUsernameAction(value).catch(() => null);
      // Ignore stale responses if the user kept typing.
      if (seq === checkSeq.current) setUsernameCheck(result);
    }, 400);
  }

  function onNameChange(value: string) {
    setName(value);
    setFieldError("name", undefined);
    // Suggest a handle from the name until the user edits it themselves.
    if (!usernameEdited) {
      const suggestion = value.trim() ? suggestUsername(value) : "";
      setUsername(suggestion);
      setFieldError("username", undefined);
      scheduleUsernameCheck(suggestion);
    }
  }

  function onUsernameChange(value: string) {
    const normalized = value.toLowerCase().replace(/\s+/g, "_");
    setUsernameEdited(true);
    setUsername(normalized);
    setFieldError("username", undefined);
    scheduleUsernameCheck(normalized);
  }

  function trackCapsLock(e: React.KeyboardEvent<HTMLInputElement>) {
    setCapsLock(e.getModifierState("CapsLock"));
  }

  function focusFirst(errors: FieldErrors) {
    const order: FieldName[] = ["name", "username", "email", "password"];
    const first = order.find((f) => errors[f]);
    if (first) focusField(first);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setFormError("");

    if (mode === "signup") {
      const parsed = signUpSchema.safeParse(values);
      const errors: FieldErrors = {};
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          const field = issue.path[0] as FieldName;
          errors[field] ??= issue.message;
        }
      }
      if (usernameCheck && usernameCheck !== "checking" && usernameCheck.status !== "available") {
        errors.username ??= usernameCheck.message;
      }
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        focusFirst(errors);
        return;
      }
    } else if (!email.trim() || !password) {
      const errors: FieldErrors = {
        ...(!email.trim() && { email: "Enter your email." }),
        ...(!password && { password: "Enter your password." }),
      };
      setFieldErrors(errors);
      focusFirst(errors);
      return;
    }

    setLoading(true);
    try {
      const { error } =
        mode === "signup"
          ? await authClient.signUp.email({
              email: email.trim(),
              password,
              name: name.trim(),
              username: username.trim(),
            })
          : await authClient.signIn.email({ email: email.trim(), password });

      if (error) {
        const placed = placeError(error, mode);
        if (placed.field) {
          setFieldErrors({ [placed.field]: placed.message });
          focusField(placed.field);
        } else {
          setFormError(placed.message);
        }
        return;
      }
      router.replace(next);
      router.refresh();
    } catch {
      setFormError("Something went wrong. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    if (loading) return;
    setFormError("");
    setLoading(true);
    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: next,
        errorCallbackURL: `/${mode}?error=oauth&next=${encodeURIComponent(next)}`,
      });
      if (error) {
        setFormError(placeError(error, mode).message);
        setLoading(false);
      }
    } catch {
      setFormError("Something went wrong. Check your connection and try again.");
      setLoading(false);
    }
  }

  const query = `?next=${encodeURIComponent(next)}`;
  const oauthError = lastOAuthError(searchParams);
  const passwordWasReset = mode === "login" && searchParams.get("reset") === "1";
  const shownFormError = formError || (oauthError ? oauthErrorMessage(oauthError) : "");

  const usernameHint =
    usernameCheck === "checking" ? (
      <span className="inline-flex items-center gap-1.5" style={{ color: t.graphite }}>
        <Loader2 size={12} className="animate-spin" aria-hidden /> Checking availability…
      </span>
    ) : usernameCheck?.status === "available" ? (
      <span className="inline-flex items-center gap-1.5" style={{ color: t.moss }}>
        <Check size={12} aria-hidden /> Available
      </span>
    ) : usernameCheck ? (
      <span style={{ color: t.error }}>{usernameCheck.message}</span>
    ) : (
      <span style={{ color: t.graphite }}>Lowercase letters, numbers and _ · 3–30 characters</span>
    );

  const form = (
    <form onSubmit={handleSubmit} noValidate className="auth-form" aria-busy={loading}>
      {googleEnabled ? (
        <>
          <button
            type="button"
            onClick={handleGoogle}
            disabled={loading}
            className="auth-google"
          >
            <svg aria-hidden width="17" height="17" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z" />
              <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
              <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.3-.4-3.5z" />
            </svg>
            Continue with Google
          </button>
          <div className="auth-divider" aria-hidden>
            <span className="auth-divider__line" />
            <span className="auth-divider__label">or with email</span>
            <span className="auth-divider__line" />
          </div>
        </>
      ) : null}

      {mode === "signup" ? (
        <>
          <FieldRow
            id="name"
            index="01"
            label="Display name"
            error={fieldErrors.name}
            hint={<span style={{ color: t.graphite }}>Shown on your stories and comments</span>}
          >
            <input
              ref={nameRef}
              id="name"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              onBlur={() => validateField("name")}
              placeholder="Priya Nair"
              autoComplete="name"
              enterKeyHint="next"
              maxLength={60}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby="name-msg"
              className="auth-input"
            />
          </FieldRow>

          <FieldRow id="username" index="02" label="Username" error={fieldErrors.username} hint={usernameHint}>
            <span className="auth-field__prefix" aria-hidden>
              @
            </span>
            <input
              ref={usernameRef}
              id="username"
              value={username}
              onChange={(e) => onUsernameChange(e.target.value)}
              onBlur={() => validateField("username")}
              placeholder="priya_nair"
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="next"
              maxLength={30}
              aria-invalid={Boolean(fieldErrors.username)}
              aria-describedby="username-msg"
              className="auth-input"
            />
          </FieldRow>
        </>
      ) : null}

      <FieldRow
        id="email"
        index={mode === "signup" ? "03" : "01"}
        label="Email"
        error={fieldErrors.email}
        hint={mode === "signup" ? <span style={{ color: t.graphite }}>Private. Never shown on the site.</span> : undefined}
      >
        <input
          ref={emailRef}
          id="email"
          type="email"
          inputMode="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setFieldError("email", undefined);
          }}
          onBlur={() => validateField("email")}
          placeholder="you@example.com"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="next"
          maxLength={254}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby="email-msg"
          className="auth-input"
        />
      </FieldRow>

      <FieldRow
        id="password"
        index={mode === "signup" ? "04" : "02"}
        label="Password"
        error={fieldErrors.password}
        aside={
          mode === "login" && emailEnabled ? (
            <Link href="/forgot-password" className="auth-forgot-link">
              Forgot password?
            </Link>
          ) : undefined
        }
        hint={
          capsLock ? (
            <span style={{ color: t.ochre }}>Caps Lock is on</span>
          ) : mode === "signup" ? (
            <span className="inline-flex items-center gap-1.5" style={{ color: password.length >= 10 ? t.moss : t.graphite }}>
              {password.length >= 10 ? <Check size={12} aria-hidden /> : null}
              At least 10 characters{password ? ` · ${password.length}` : ""}
            </span>
          ) : undefined
        }
      >
        <input
          ref={passwordRef}
          id="password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setFieldError("password", undefined);
          }}
          onKeyUp={trackCapsLock}
          onKeyDown={trackCapsLock}
          onBlur={() => {
            setCapsLock(false);
            validateField("password");
          }}
          placeholder={mode === "signup" ? "Create a password" : "Enter your password"}
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          enterKeyHint={mode === "login" ? "go" : "done"}
          maxLength={128}
          aria-invalid={Boolean(fieldErrors.password)}
          aria-describedby="password-msg"
          className="auth-input"
        />
        <button
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          className="auth-password-toggle"
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
        >
          {showPassword ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
          <span>{showPassword ? "Hide" : "Show"}</span>
        </button>
      </FieldRow>

      {passwordWasReset && !shownFormError ? (
        <p className="auth-form__notice-box" role="status">
          Your password was changed. Sign in with the new one.
        </p>
      ) : null}

      <div className="auth-form__alert" aria-live="assertive">
        {shownFormError ? (
          <p role="alert" className="auth-form__alert-box">
            {shownFormError}
          </p>
        ) : null}
      </div>

      <button type="submit" disabled={loading} className="auth-submit group">
        <span>{mode === "signup" ? "Create account" : "Sign in"}</span>
        {loading ? (
          <Loader2 size={18} className="animate-spin" aria-hidden />
        ) : (
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden />
        )}
      </button>

      <p className="auth-switch-copy">
        {mode === "signup" ? (
          <>
            Already a member? <Link href={`/login${query}`}>Sign in</Link>
          </>
        ) : (
          <>
            New to WortSchicht? <Link href={`/signup${query}`}>Create an account</Link>
          </>
        )}
      </p>
    </form>
  );

  const signedIn = !sessionPending && session;

  return (
    <div className="auth-layout">
      <section className="auth-intro" aria-labelledby="auth-intro-heading">
        <div className="auth-intro__eyebrow">
          <span className="auth-intro__dot" /> WortSchicht community
        </div>
        <p id="auth-intro-heading" className="auth-intro__headline">
          Your German journey has a place here<span>.</span>
        </p>
        <p className="auth-intro__body">
          Learn the language for the work you do. Share what you discover with people on the same path.
        </p>
        <div className="auth-intro__visual" aria-hidden="true">
          <div className="auth-intro__visual-top">
            <span>WORKING WORDS</span>
            <span>DE → EN</span>
          </div>
          <div className="auth-intro__word">
            Zusammen<span>arbeit</span>
          </div>
          <div className="auth-intro__translation">/tsuˈzamənˌaʁbaɪ̯t/ &nbsp;·&nbsp; collaboration</div>
          <div className="auth-intro__visual-bottom">
            <span>01 / Learn</span>
            <span>02 / Practice</span>
            <span>03 / Share</span>
          </div>
        </div>
        <p className="auth-intro__note">
          <span>Tests and vocabulary are always free, with no account needed.</span>{" "}
          <Link href="/test">
            Try a test <ArrowRight size={14} aria-hidden />
          </Link>
        </p>
      </section>

      <section className="auth-form-panel" aria-labelledby="auth-title">
        <div className="auth-form-panel__topline">
          <span>{mode === "signup" ? "JOIN THE COMMUNITY" : "WELCOME BACK"}</span>
          <span>WS / 01</span>
        </div>
        <nav className="auth-tabs" aria-label="Account">
          <Link href={`/login${query}`} aria-current={mode === "login" ? "page" : undefined}>
            Sign in
          </Link>
          <Link href={`/signup${query}`} aria-current={mode === "signup" ? "page" : undefined}>
            Create account
          </Link>
        </nav>
        <div className="auth-form-panel__content">
          <h1 id="auth-title">{mode === "signup" ? "Start your story." : "Good to see you again."}</h1>
          <p className="auth-form-panel__lede">
            {mode === "signup"
              ? "Create a free account to write and join the conversation."
              : "Sign in to continue your journey."}
          </p>
          {reason ? (
            <p className="auth-reason-pill">
              {mode === "signup" ? "Create a free account" : "Sign in"} to {reason}
            </p>
          ) : null}
          <div className="auth-form-panel__fields">
            {signedIn ? (
              <div className="auth-signed-in">
                <p className="auth-signed-in__summary">
                  You&apos;re signed in as <strong>{session.user.name}</strong>
                  {session.user.username ? ` · @${session.user.username}` : null}
                </p>
                <div className="auth-signed-in__actions">
                  <Link href={next} className="auth-continue">
                    Continue <ArrowRight size={16} aria-hidden />
                  </Link>
                  <button
                    type="button"
                    className="auth-signout-btn"
                    onClick={async () => {
                      await authClient.signOut();
                      router.refresh();
                    }}
                  >
                    Use another account
                  </button>
                </div>
              </div>
            ) : (
              form
            )}
          </div>
          {mode === "signup" && !signedIn ? (
            <div className="auth-member-preview">
              <p>Your public profile preview</p>
              <MemberPass name={name} username={username} />
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
