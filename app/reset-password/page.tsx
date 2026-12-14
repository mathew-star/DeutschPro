import type { Metadata } from "next";
import { AuthSinglePage } from "@/components/auth/auth-page";
import { ResetPasswordForm } from "@/components/auth/password-recovery";

export const metadata: Metadata = {
  title: "Choose a new password | WortSchicht",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <AuthSinglePage
      eyebrow="RESET PASSWORD"
      title="Choose a new password"
      lede="Pick something you don't use anywhere else."
    >
      <ResetPasswordForm />
    </AuthSinglePage>
  );
}
