import { Suspense } from "react";
import { t } from "@/lib/design/tokens";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { AuthForm } from "@/components/auth/auth-form";

/** Static frame for /login and /signup; the form is the only client leaf. */
export function AuthPage({ mode, googleEnabled }: { mode: "login" | "signup"; googleEnabled: boolean }) {
  return (
    <div className="landing-base flex min-h-screen flex-col antialiased" style={{ background: t.paper }}>
      <PublicHeader />
      <main className="relative flex-1 px-5 py-10 sm:px-8 sm:py-16">
        <div className="absolute inset-0 blueprint-grid-paper pointer-events-none opacity-60" aria-hidden />
        <div className="relative mx-auto max-w-5xl">
          <Suspense
            fallback={<div className="h-[560px] animate-pulse" style={{ border: `1.5px solid ${t.ink}`, background: t.paperRaised }} />}
          >
            <AuthForm mode={mode} googleEnabled={googleEnabled} />
          </Suspense>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
