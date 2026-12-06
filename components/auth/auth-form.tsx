"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check, Eye, EyeOff, Loader2, X } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { checkUsernameAction, type UsernameCheck } from "@/lib/account/actions";
import { signUpSchema } from "@/lib/account/profile";
import { suggestUsername } from "@/lib/auth/username";
import { safeRedirectPath } from "@/lib/security/safe-redirect";
import { t } from "@/lib/design/tokens";
import { MemberPass } from "@/components/auth/member-pass";

type Mode = "login" | "signup";
type FieldName = "name" | "username" | "email" | "password";
type FieldErrors = Partial<Record<FieldName, string>>;

const mono = { fontFamily: "var(--font-plex-mono), monospace" };
const display = { fontFamily: "var(--font-unbounded), sans-serif" };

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

function FieldRow({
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
    <div className="group">
      <div className="mb-1 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="flex items-baseline gap-2.5">
          <span className="text-[10px]" style={{ ...mono, color: error ? t.signal : t.graphite }}>
            {index}
          </span>
          <span className="text-[11px] uppercase tracking-[0.1em]" style={{ ...mono, color: t.ink }}>
            {label}
          </span>
        </label>
        {aside}
      </div>
      <div
        className="flex items-stretch border-b-[1.5px] transition-[border-color,box-shadow] focus-within:border-[#D9481E] focus-within:shadow-[0_1.5px_0_0_#D9481E]"
        style={{ borderColor: error ? t.signal : t.ink }}
      >
        {children}
      </div>
      <div id={`${id}-msg`} className="mt-1.5 min-h-[18px] text-[12px] leading-snug" aria-live="polite">
        {error ? (
          <span className="inline-flex items-start gap-1.5" style={{ color: t.signal }}>
            <X size={12} className="mt-[3px] shrink-0" aria-hidden /> {error}
          </span>
        ) : (
          hint
        )}
      </div>
    </div>
  );
}

const inputClass =
  "w-full bg-transparent py-2.5 text-[16px] outline-none focus-visible:outline-none focus-visible:ring-0 placeholder:text-[#6F6C61]/60";

export function AuthForm({ mode, googleEnabled }: { mode: Mode; googleEnabled: boolean }) {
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
    setFormError("");
    setLoading(true);
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: next,
      errorCallbackURL: `/${mode}?error=oauth&next=${encodeURIComponent(next)}`,
    });
    if (error) {
      setFormError(placeError(error, mode).message);
      setLoading(false);
    }
  }

  const query = `?next=${encodeURIComponent(next)}`;
  const oauthFailed = searchParams.get("error") === "oauth";
  const shownFormError = formError || (oauthFailed ? "Google sign-in was cancelled or failed. Try again." : "");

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
      <span style={{ color: t.signal }}>{usernameCheck.message}</span>
    ) : (
      <span style={{ color: t.graphite }}>Lowercase letters, numbers and _ · 3–30 characters</span>
    );

  const form = (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {mode === "signup" ? (
        <>
          <FieldRow id="name" index="01" label="Display name" error={fieldErrors.name}
            hint={<span style={{ color: t.graphite }}>Shown on your stories and comments</span>}>
            <input
              ref={nameRef}
              id="name"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              onBlur={() => validateField("name")}
              placeholder="Priya Nair"
              autoComplete="name"
              maxLength={60}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby="name-msg"
              className={inputClass}
              style={{ color: t.ink }}
            />
          </FieldRow>

          <FieldRow id="username" index="02" label="Username" error={fieldErrors.username} hint={usernameHint}>
            <span className="flex items-center pr-1 text-[16px]" style={{ color: t.graphite }} aria-hidden>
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
              spellCheck={false}
              maxLength={30}
              aria-invalid={Boolean(fieldErrors.username)}
              aria-describedby="username-msg"
              className={inputClass}
              style={{ color: t.ink, ...mono }}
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
          spellCheck={false}
          maxLength={254}
          autoFocus={mode === "login"}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby="email-msg"
          className={inputClass}
          style={{ color: t.ink }}
        />
      </FieldRow>

      <FieldRow
        id="password"
        index={mode === "signup" ? "04" : "02"}
        label="Password"
        error={fieldErrors.password}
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
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          maxLength={128}
          aria-invalid={Boolean(fieldErrors.password)}
          aria-describedby="password-msg"
          className={inputClass}
          style={{ color: t.ink }}
        />
        <button
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          className="flex items-center gap-1.5 pl-3 text-[11px] uppercase"
          style={{ ...mono, color: t.graphite }}
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
        >
          {showPassword ? <EyeOff size={15} aria-hidden /> : <Eye size={15} aria-hidden />}
          {showPassword ? "Hide" : "Show"}
        </button>
      </FieldRow>

      <div aria-live="assertive">
        {shownFormError ? (
          <p
            role="alert"
            className="px-3 py-2.5 text-[13px] leading-snug"
            style={{ background: `${t.signal}12`, borderLeft: `3px solid ${t.signal}`, color: t.ink }}
          >
            {shownFormError}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="group mt-1 flex w-full items-center justify-between px-5 py-4 text-[15px] font-semibold transition-colors hover:bg-[#AD3A15] disabled:opacity-60"
        style={{ background: t.signal, color: t.prose }}
      >
        <span>{mode === "signup" ? "Create account" : "Sign in"}</span>
        {loading ? (
          <Loader2 size={17} className="animate-spin" aria-hidden />
        ) : (
          <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" aria-hidden />
        )}
      </button>

      {googleEnabled ? (
        <>
          <div className="flex items-center gap-3" aria-hidden>
            <span className="h-px flex-1" style={{ background: t.line }} />
            <span className="text-[10px] uppercase tracking-[0.1em]" style={{ ...mono, color: t.graphite }}>
              or
            </span>
            <span className="h-px flex-1" style={{ background: t.line }} />
          </div>
          <button
            type="button"
            onClick={handleGoogle}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2.5 py-3.5 text-[14px] font-semibold transition-colors hover:bg-black/[0.03] disabled:opacity-60"
            style={{ color: t.ink, border: `1.5px solid ${t.ink}` }}
          >
            <svg aria-hidden width="16" height="16" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z" />
              <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
              <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.3-.4-3.5z" />
            </svg>
            Continue with Google
          </button>
        </>
      ) : null}

      <p className="pt-1 text-[13px]" style={{ color: t.graphite }}>
        {mode === "signup" ? (
          <>
            Already a member?{" "}
            <Link href={`/login${query}`} className="font-semibold underline-offset-4 hover:underline" style={{ color: t.ink }}>
              Sign in
            </Link>
          </>
        ) : (
          <>
            New to DeutschPro?{" "}
            <Link href={`/signup${query}`} className="font-semibold underline-offset-4 hover:underline" style={{ color: t.ink }}>
              Create an account
            </Link>
          </>
        )}
      </p>
    </form>
  );

  const signedIn = !sessionPending && session;

  return (
    <div className="grid overflow-hidden lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" style={{ border: `1.5px solid ${t.ink}` }}>
      {/* Context panel: what the account is for, and (on sign-up) a live preview of the public identity */}
      <aside
        className="relative order-2 flex flex-col justify-between gap-10 p-7 sm:p-9 lg:order-1"
        style={{ background: t.ink, color: t.prose }}
      >
        <div className="absolute inset-0 blueprint-grid-ink pointer-events-none opacity-40" aria-hidden />
        {mode === "signup" ? (
          <div className="relative">
            <p className="mb-5 text-[11px] uppercase tracking-[0.1em]" style={{ ...mono, color: t.fog }}>
              Preview · how others see you
            </p>
            <MemberPass name={name} username={username} />
            <ul className="mt-7 space-y-2.5 text-[13px] leading-relaxed" style={{ color: t.fog }}>
              <li className="flex gap-3">
                <span style={{ ...mono, color: t.signal }}>✓</span> Public: your name and @username
              </li>
              <li className="flex gap-3">
                <span style={{ ...mono, color: t.signal }}>✓</span> Private: your email, always
              </li>
              <li className="flex gap-3">
                <span style={{ ...mono, color: t.signal }}>✓</span> Stories are reviewed before they go live
              </li>
            </ul>
          </div>
        ) : (
          <div className="relative">
            <p className="text-[11px] uppercase tracking-[0.1em]" style={{ ...mono, color: t.signal }}>
              Willkommen zurück
            </p>
            <p className="mt-3 text-[22px] font-bold leading-tight" style={display}>
              Pick up where you left off.
            </p>
            <ol className="mt-8 space-y-0">
              {[
                ["A", "Write about your German journey"],
                ["B", "Comment on other workers' stories"],
                ["C", "Keep your profile and posts in one place"],
              ].map(([code, text]) => (
                <li
                  key={code}
                  className="flex items-baseline gap-4 py-3 text-[14px]"
                  style={{ borderTop: `1px solid ${t.lineOnInk}`, color: t.prose }}
                >
                  <span className="text-[11px]" style={{ ...mono, color: t.signal }}>
                    {code}
                  </span>
                  {text}
                </li>
              ))}
            </ol>
          </div>
        )}
        <p className="relative text-[12px] leading-relaxed" style={{ color: t.fog }}>
          Tests and vocabulary never need an account.{" "}
          <Link
            href="/test"
            className="whitespace-nowrap font-semibold underline-offset-4 hover:underline"
            style={{ color: t.prose }}
          >
            Take a free test →
          </Link>
        </p>
      </aside>

      {/* The form sheet */}
      <div className="order-1 lg:order-2" style={{ background: t.paper }}>
        <nav aria-label="Account" className="grid grid-cols-2" style={{ borderBottom: `1.5px solid ${t.ink}` }}>
          {(
            [
              ["login", "Anmelden", "Sign in"],
              ["signup", "Registrieren", "Create account"],
            ] as const
          ).map(([tab, de, en]) => {
            const active = tab === mode;
            return (
              <Link
                key={tab}
                href={`/${tab}${query}`}
                aria-current={active ? "page" : undefined}
                className="relative px-5 py-4 transition-colors sm:px-7"
                style={{
                  background: active ? t.paper : t.paperRaised,
                  borderRight: tab === "login" ? `1.5px solid ${t.ink}` : undefined,
                }}
              >
                {active ? (
                  <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: t.signal }} aria-hidden />
                ) : null}
                <span className="block text-[10px] uppercase tracking-[0.1em]" style={{ ...mono, color: active ? t.signal : t.graphite }}>
                  {de}
                </span>
                <span className="block text-[14px] font-semibold" style={{ color: active ? t.ink : t.graphite }}>
                  {en}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="p-7 sm:p-10">
          <h1 className="text-[26px] font-bold leading-tight sm:text-[30px]" style={{ ...display, color: t.ink }}>
            {mode === "signup" ? "Join the community" : "Sign in"}
          </h1>
          <p className="mt-2 text-[14px] leading-relaxed" style={{ color: t.graphite }}>
            {reason
              ? `${mode === "signup" ? "Create a free account" : "Sign in"} to ${reason}.`
              : mode === "signup"
                ? "Free. Takes under a minute."
                : "Welcome back. Use the email you signed up with."}
          </p>

          <div className="mt-8">
            {signedIn ? (
              <div className="space-y-5">
                <p className="text-[15px]" style={{ color: t.ink }}>
                  You&apos;re signed in as <strong>{session.user.name}</strong>
                  {session.user.username ? <span style={{ color: t.graphite }}> · @{session.user.username}</span> : null}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={next}
                    className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-semibold"
                    style={{ background: t.signal, color: t.prose }}
                  >
                    Continue <ArrowRight size={15} aria-hidden />
                  </Link>
                  <button
                    type="button"
                    onClick={async () => {
                      await authClient.signOut();
                      router.refresh();
                    }}
                    className="px-5 py-3 text-[14px] font-semibold"
                    style={{ color: t.ink, border: `1.5px solid ${t.ink}` }}
                  >
                    Use another account
                  </button>
                </div>
              </div>
            ) : (
              form
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
