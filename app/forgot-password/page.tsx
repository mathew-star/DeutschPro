import type { Metadata } from "next";
import Link from "next/link";
import { AuthSinglePage } from "@/components/auth/auth-page";
import { ForgotPasswordForm } from "@/components/auth/password-recovery";
import { isEmailEnabled } from "@/lib/email/send";
import { Tx } from "@/components/site/tx";

export const metadata: Metadata = {
  title: "Forgot your password?",
  description: "Get a link to choose a new WortSchicht password.",
  alternates: { canonical: "/forgot-password" },
  robots: { index: false, follow: true },
};

export default function ForgotPasswordPage() {
  return (
    <AuthSinglePage
      eyebrow={<Tx en="RESET PASSWORD" />}
      title={<Tx en="Forgot your password?" />}
      lede={<Tx en="Enter the email you signed up with. We'll send you a link to choose a new password." />}
    >
      {isEmailEnabled() ? (
        <ForgotPasswordForm />
      ) : (
        <div className="auth-form">
          <p className="auth-form__alert-box">
            <Tx en="Password reset by email isn't switched on yet. If you signed up with Google, use “Continue with Google” on the sign-in page." />
          </p>
          <Link href="/login" className="auth-submit">
            <span>
              <Tx en="Back to sign in" />
            </span>
          </Link>
        </div>
      )}
    </AuthSinglePage>
  );
}
