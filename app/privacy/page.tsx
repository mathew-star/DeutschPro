import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, OperatorAddresses, type LegalSection } from "@/components/public/legal-page";
import { IMPRESSUM_PATH, LEGAL_EMAIL, PRIVACY_PATH } from "@/lib/public/legal";
import { SITE_URL } from "@/lib/public/site-url";

export const metadata: Metadata = {
  title: "Privacy policy (Datenschutzerklärung) | WortSchicht",
  description:
    "What data WortSchicht collects, why, who processes it and your rights under the GDPR. Most of WortSchicht works without an account.",
  alternates: { canonical: `${SITE_URL}${PRIVACY_PATH}` },
};

const mail = <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>;

const SECTIONS: readonly LegalSection[] = [
  {
    title: "The short version",
    body: (
      <ul>
        <li>You can use tests, vocabulary, grammar, reading, listening and daily practice without an account.</li>
        <li>
          Your learning progress (streak, roadmap ticks, reviews) is saved in your own browser, not on our servers.
        </li>
        <li>We don&apos;t sell your data, show ads or use tracking cookies.</li>
        <li>If you create an account, we store what we need to run it, and you can delete it at any time.</li>
      </ul>
    ),
  },
  {
    title: "1. Who is responsible",
    body: (
      <>
        <p>The joint controllers under the GDPR (Art. 26) are:</p>
        <OperatorAddresses />
        <p>Email: {mail}</p>
        <p>
          More details are in our <Link href={IMPRESSUM_PATH}>Impressum</Link>. For any privacy question, email us.
        </p>
      </>
    ),
  },
  {
    title: "2. Hosting and server logs",
    body: (
      <>
        <p>
          WortSchicht is hosted by Vercel Inc. (USA). When you open a page, your browser sends technical data that the
          hosting servers process and briefly log: your IP address, the date and time, the page requested, the referring
          page and your browser and device type.
        </p>
        <p>
          We need this to deliver the website and keep it secure. Legal basis: Art. 6(1)(f) GDPR (our legitimate
          interest in a working, secure website).
        </p>
      </>
    ),
  },
  {
    title: "3. Visitor statistics",
    body: (
      <p>
        We use Vercel Web Analytics to count page views. It sets no cookies and does not follow you across other
        websites. Visitors are counted in aggregate, without storing who you are. Legal basis: Art. 6(1)(f) GDPR (our
        legitimate interest in knowing which pages are used, so we can improve them).
      </p>
    ),
  },
  {
    title: "4. Data saved in your browser",
    body: (
      <>
        <p>
          Some features save data in your browser&apos;s local storage: your daily streak, your roadmap ticks, word
          reviews and your current tutor conversation. This data stays on your device. It is only used to make those
          features work, and you can delete it at any time by clearing your browser&apos;s site data.
        </p>
        <p>Legal basis: § 25 (2) No. 2 TDDDG, because this storage is needed for the feature you asked for.</p>
      </>
    ),
  },
  {
    title: "5. Daily reminders (notifications)",
    body: (
      <>
        <p>
          On the daily practice page you can turn on one reminder a day. Only then does your browser ask for permission
          to show notifications. We store: an ID for your browser issued by Google Firebase Cloud Messaging, your
          reminder time and timezone, the last day you practised, your streak and how many words are due for review, and
          your account if you were signed in. We use this only to send the reminder and to skip it on days you already
          practised.
        </p>
        <p>
          Reminders are delivered through Firebase Cloud Messaging by Google Ireland Ltd / Google LLC (USA), which
          processes the browser ID and the message on our behalf. We don&apos;t use Firebase Analytics.
        </p>
        <p>
          You can turn reminders off on the daily practice page or by blocking notifications in your browser. We then
          delete the stored data. After a month without practice we stop sending reminders. Legal basis: Art. 6(1)(a)
          GDPR (your consent) and § 25 (1) TDDDG.
        </p>
      </>
    ),
  },
  {
    title: "6. Cookies",
    body: (
      <>
        <p>We only use cookies that are needed for the site to work:</p>
        <ul>
          <li>
            <strong>Sign-in cookie:</strong> keeps you signed in after you log in. It is removed when you sign out or
            the session expires.
          </li>
          <li>
            <strong>Upvote cookie (dp_voter):</strong> a random code, set only when you upvote a community story, so
            each browser counts once. It lasts one year.
          </li>
        </ul>
        <p>Legal basis: § 25 (2) No. 2 TDDDG and Art. 6(1)(b) or (f) GDPR.</p>
      </>
    ),
  },
  {
    title: "7. Level tests and the B1 mock exam",
    body: (
      <>
        <p>
          When you take a test, we store your answers, your result and the test settings, linked to a random session
          code so that your result page works and can be shared by link. We also store a scrambled (hashed) form of your
          IP address, not the address itself, to prevent abuse. Tests are not linked to an account.
        </p>
        <p>
          If you leave feedback on a result, we store your rating and comment. Legal basis: Art. 6(1)(b) GDPR (to give
          you the result you asked for) and Art. 6(1)(f) GDPR (abuse prevention). To have a result deleted, email us the
          link.
        </p>
      </>
    ),
  },
  {
    title: "8. AI features",
    body: (
      <>
        <p>
          The German tutor chat, the feedback on your B1 writing task and the AI summary of test results are created by
          Groq, Inc. (USA). The text you type, your test answers and the profession you chose are sent to Groq to create
          the reply. We don&apos;t store tutor conversations on our servers: the conversation is kept in your browser
          and expires after a few hours.
        </p>
        <p>
          Please don&apos;t type personal details (such as your full name, address or health information) into the chat
          or writing task. Legal basis: Art. 6(1)(b) GDPR, because you ask for the AI feedback.
        </p>
      </>
    ),
  },
  {
    title: "9. Your account",
    body: (
      <>
        <p>
          An account is optional. It is needed to write community stories and comments. When you sign up we store your
          name, email address, username and password (only as a secure hash, never in plain text). You can add a short
          bio and your profession. For security we store, with each sign-in session, the IP address and browser type it
          was started from.
        </p>
        <p>
          We send emails only to verify your address and to reset your password. They are sent through Resend, Inc.
          (USA).
        </p>
        <p>
          Legal basis: Art. 6(1)(b) GDPR (to provide the account) and Art. 6(1)(f) GDPR (security). We keep your account
          until you delete it. You can delete it yourself on your account page. That removes your account and the
          stories and comments you wrote.
        </p>
      </>
    ),
  },
  {
    title: "10. Sign in with Google",
    body: (
      <p>
        If you choose &quot;Continue with Google&quot;, Google Ireland Limited (Ireland) confirms your identity and
        shares your name, email address and profile picture with us. Google&apos;s own privacy policy applies to what
        happens on Google&apos;s side. Legal basis: Art. 6(1)(b) GDPR.
      </p>
    ),
  },
  {
    title: "11. Community stories and comments",
    body: (
      <p>
        Stories and comments you publish are public, together with your name or username, and stay online until you or
        we remove them, or you delete your account. Legal basis: Art. 6(1)(b) GDPR.
      </p>
    ),
  },
  {
    title: "12. Database and service providers",
    body: (
      <>
        <p>
          Our database is run by Neon, Inc. (USA). All providers named here process data only on our behalf, under data
          processing agreements.
        </p>
        <p>
          Some providers are based in the USA. Transfers there are based on the EU-US Data Privacy Framework where the
          provider is certified under it, and otherwise on the EU Standard Contractual Clauses (Art. 46 GDPR).
        </p>
      </>
    ),
  },
  {
    title: "13. Your rights",
    body: (
      <>
        <p>Under the GDPR you have the right to:</p>
        <ul>
          <li>get a copy of the data we hold about you (Art. 15)</li>
          <li>have wrong data corrected (Art. 16)</li>
          <li>have your data deleted (Art. 17) or its use restricted (Art. 18)</li>
          <li>receive your data in a common format (Art. 20)</li>
          <li>object to processing based on our legitimate interest (Art. 21)</li>
        </ul>
        <p>
          To use any of these rights, email {mail}. You also have the right to complain to a data protection supervisory
          authority, for example the one in the EU country or German state where you live.
        </p>
      </>
    ),
  },
  {
    title: "14. Changes",
    body: (
      <p>We update this policy when we add features or change providers. The date below shows the latest version.</p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy policy · Datenschutzerklärung"
      title="Your data on WortSchicht"
      subtitle="What we collect, why, who helps us run the site, and your rights."
      sections={SECTIONS}
    />
  );
}
