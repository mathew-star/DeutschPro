import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/auth-page";
import { isGoogleEnabled } from "@/lib/auth/providers";
import { isEmailEnabled } from "@/lib/email/send";

export const metadata: Metadata = {
  title: "Sign in | WortSchicht",
  description: "Sign in to write stories, comment and manage your WortSchicht profile.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <AuthPage mode="login" googleEnabled={isGoogleEnabled()} emailEnabled={isEmailEnabled()} />
  );
}
