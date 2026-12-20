import type { Metadata } from "next";
import { AuthSinglePage } from "@/components/auth/auth-page";
import { ResetPasswordForm } from "@/components/auth/password-recovery";
import { Tx } from "@/components/site/tx";

export const metadata: Metadata = {
  title: "Choose a new password",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <AuthSinglePage
      eyebrow={<Tx en="RESET PASSWORD" />}
      title={<Tx en="Choose a new password" />}
      lede={<Tx en="Pick something you don't use anywhere else." />}
    >
      <ResetPasswordForm />
    </AuthSinglePage>
  );
}
