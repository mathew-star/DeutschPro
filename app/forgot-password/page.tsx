import type { Metadata } from "next";
import Link from "next/link";
import { AuthSinglePage } from "@/components/auth/auth-page";
import { ForgotPasswordForm } from "@/components/auth/password-recovery";
import { isEmailEnabled } from "@/lib/email/send";

export const metadata: Metadata = {
  title: "Forgot your password? | WortSchicht",
  description: "Get a link to choose a new WortSchicht password.",
  alternates: { canonical: "/forgot-password" },
  robots: { index: false, follow: true },
};

export default function ForgotPasswordPage() {
  return (
    <AuthSinglePage
      eyebrow="RESET PASSWORD"
      title="Forgot your password?"
      lede="Enter the email you signed up with. We'll send you a link to choose a new password."
    >
      {isEmailEnabled() ? (
        <ForgotPasswordForm />
      ) : (
        <div className="auth-form">
          <p className="auth-form__alert-box">
            Password reset by email isn&apos;t switched on yet. If you signed up with Google, use &ldquo;Continue with
            Google&rdquo; on the sign-in page.
          </p>
          <Link href="/login" className="auth-submit">
            <span>Back to sign in</span>
          </Link>
        </div>
      )}
    </AuthSinglePage>
  );
}
