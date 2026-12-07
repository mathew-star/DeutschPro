import { Suspense } from "react";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { AuthForm } from "@/components/auth/auth-form";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";
import "./auth.css";

/** Static frame for /login and /signup; the form is the only client leaf. */
export function AuthPage({ mode, googleEnabled }: { mode: "login" | "signup"; googleEnabled: boolean }) {
  return (
    <div className={cn("lp auth-page flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="auth-main flex-1">
        <div className="lp-container">
          <Suspense
            fallback={<div className="auth-skeleton" aria-hidden />}
          >
            <AuthForm mode={mode} googleEnabled={googleEnabled} />
          </Suspense>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
