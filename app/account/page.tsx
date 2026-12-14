import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAccountView } from "@/lib/account/account-service";
import { t } from "@/lib/design/tokens";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { Section } from "@/components/account/primitives";
import { ProfileForm } from "@/components/account/profile-form";
import { PasswordForm } from "@/components/account/password-form";
import { SessionsList } from "@/components/account/sessions-list";
import { DeleteAccount } from "@/components/account/delete-account";
import { VerifyEmailButton } from "@/components/account/verify-email";
import { isEmailEnabled } from "@/lib/email/send";

export const metadata: Metadata = {
  title: "Account settings | WortSchicht",
  robots: { index: false, follow: false },
};

const memberSince = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ verified?: string }> }) {
  const [view, { verified }] = await Promise.all([getAccountView(), searchParams]);
  if (!view) redirect("/login?next=/account");

  const { profile } = view;

  return (
    <div className="landing-base flex min-h-screen flex-col antialiased" style={{ background: t.paper }}>
      <PublicHeader />
      <main className="flex-1 px-5 sm:px-8 py-12">
        <div className="mx-auto grid max-w-3xl gap-6">
          <header className="mb-2">
            <p className="font-mono-tag mb-2 text-[11px] uppercase" style={{ color: t.signal }}>
              Account
            </p>
            <h1
              className="text-3xl font-bold"
              style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
            >
              {profile.name}
            </h1>
            <p className="mt-2 text-[14px]" style={{ color: t.graphite }}>
              @{profile.username} · {profile.email} · member since{" "}
              {memberSince.format(new Date(profile.memberSince))}
            </p>
            <nav className="mt-4 flex flex-wrap gap-4 text-[13px] font-semibold" aria-label="Account shortcuts">
              <Link href={`/u/${profile.username}`} style={{ color: t.signal }}>
                Public profile
              </Link>
              <Link href="/blog/my-posts" style={{ color: t.signal }}>
                My posts
              </Link>
              <Link href="/blog/write" style={{ color: t.signal }}>
                Write a story
              </Link>
            </nav>
          </header>

          <Section
            id="profile"
            title="Profile"
            description="This is what other people see on your stories, comments and public profile."
          >
            <ProfileForm
              initial={{
                name: profile.name,
                username: profile.username,
                bio: profile.bio,
                professionId: profile.professionId,
              }}
              professions={view.professions}
            />
          </Section>

          <Section
            id="email"
            title="Email"
            description={
              profile.emailVerified
                ? `${profile.email} is confirmed. Password reset links go here.`
                : `Confirm ${profile.email} so you can always reset your password and get back in.`
            }
          >
            {verified === "1" && profile.emailVerified ? (
              <p role="status" className="text-[14px] font-semibold" style={{ color: t.moss }}>
                Thanks, your email is confirmed.
              </p>
            ) : null}
            {!profile.emailVerified && isEmailEnabled() ? <VerifyEmailButton email={profile.email} /> : null}
          </Section>

          <Section
            id="password"
            title="Password"
            description={
              view.hasPassword
                ? "Use at least 10 characters. Changing it signs out your other devices."
                : "You sign in with Google, so there's no WortSchicht password to change."
            }
          >
            {view.hasPassword ? <PasswordForm /> : null}
          </Section>

          <Section
            id="sessions"
            title="Signed-in devices"
            description="Sign out anywhere you don't recognise."
          >
            <SessionsList sessions={view.sessions} />
          </Section>

          {view.isAdmin ? (
            <Section
              id="admin"
              title="Admin account"
              description="This account has admin access. Admin accounts can't be deleted from here."
            >
              <Link href="/admin" className="text-[13px] font-semibold" style={{ color: t.signal }}>
                Open the admin panel →
              </Link>
            </Section>
          ) : (
            <Section id="delete" title="Delete account" tone="danger">
              <DeleteAccount hasPassword={view.hasPassword} postCount={view.postCount} />
            </Section>
          )}
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
