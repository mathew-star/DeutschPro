import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAccountView } from "@/lib/account/account-service";
import { t } from "@/lib/design/tokens";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { PageHeader } from "@/components/public/page-header";
import { Section } from "@/components/account/primitives";
import { ProfileForm } from "@/components/account/profile-form";
import { PasswordForm } from "@/components/account/password-form";
import { SessionsList } from "@/components/account/sessions-list";
import { DeleteAccount } from "@/components/account/delete-account";
import { VerifyEmailButton } from "@/components/account/verify-email";
import { isEmailEnabled } from "@/lib/email/send";

export const metadata: Metadata = {
  title: "Account settings",
  robots: { index: false, follow: false },
};

const memberSince = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ verified?: string }> }) {
  const [view, { verified }] = await Promise.all([getAccountView(), searchParams]);
  if (!view) redirect("/login?next=/account");

  const { profile } = view;

  return (
    <div className="landing-base flex min-h-dvh flex-col antialiased" style={{ background: t.paper }}>
      <PublicHeader />
      <main className="flex-1">
        <PageHeader
          width="narrow"
          eyebrow="Account settings"
          title={profile.name}
          description={
            <p>
              @{profile.username} · {profile.email} · member since{" "}
              {memberSince.format(new Date(profile.memberSince))}
            </p>
          }
        >
          <Link href={`/u/${profile.username}`} className="lp-btn lp-btn--secondary lp-btn--sm">
            Public profile
          </Link>
          <Link href="/blog/my-posts" className="lp-btn lp-btn--secondary lp-btn--sm">
            My posts
          </Link>
          <Link href="/blog/write" className="lp-btn lp-btn--secondary lp-btn--sm">
            Write a story
          </Link>
        </PageHeader>

        <div className="px-5 py-8 sm:px-8 sm:py-12">
          <div className="mx-auto grid max-w-3xl gap-6">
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
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
