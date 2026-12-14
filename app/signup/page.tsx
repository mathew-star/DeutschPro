import type { Metadata } from "next";
import { AuthPage } from "@/components/auth/auth-page";
import { isGoogleEnabled } from "@/lib/auth/providers";
import { isEmailEnabled } from "@/lib/email/send";

export const metadata: Metadata = {
  title: "Create your account | WortSchicht",
  description: "Join the WortSchicht community to share your German-for-work story and comment on others.",
  alternates: { canonical: "/signup" },
};

export default function SignupPage() {
  return (
    <AuthPage mode="signup" googleEnabled={isGoogleEnabled()} emailEnabled={isEmailEnabled()} />
  );
}
