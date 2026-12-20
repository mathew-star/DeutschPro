import { Suspense } from "react";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { AuthForm } from "@/components/auth/auth-form";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";
import "./auth.css";

/** Static frame for /login and /signup; the form is the only client leaf. */
export function AuthPage({
  mode,
  googleEnabled,
  emailEnabled,
}: {
  mode: "login" | "signup";
  googleEnabled: boolean;
  emailEnabled: boolean;
}) {
  return (
    <div className={cn("lp auth-page flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="auth-main flex-1">
        <div className="lp-container">
          <Suspense
            fallback={<div className="auth-skeleton" aria-hidden />}
          >
            <AuthForm mode={mode} googleEnabled={googleEnabled} emailEnabled={emailEnabled} />
          </Suspense>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}

/** Static frame for single-task auth pages (forgot / reset password). */
export function AuthSinglePage({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  lede: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("lp auth-page flex min-h-dvh flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="auth-main flex-1">
        <div className="lp-container">
          <section className="auth-form-panel auth-single" aria-labelledby="auth-title">
            <div className="auth-form-panel__topline">
              <span>{eyebrow}</span>
              <span>WS / 01</span>
            </div>
            <div className="auth-form-panel__content">
              <h1 id="auth-title">{title}</h1>
              <p className="auth-form-panel__lede">{lede}</p>
              <div className="auth-form-panel__fields">
                <Suspense fallback={<div className="auth-skeleton" aria-hidden />}>{children}</Suspense>
              </div>
            </div>
          </section>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
