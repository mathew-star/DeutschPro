import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/auth-page";
import { isGoogleEnabled } from "@/lib/auth/providers";

export const metadata: Metadata = {
  title: "Sign in | DeutschPro",
  description: "Sign in to write stories, comment and manage your DeutschPro profile.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <AuthPage mode="login" googleEnabled={isGoogleEnabled()} />
  );
}
