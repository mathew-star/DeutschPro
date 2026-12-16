import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, OperatorAddresses, type LegalSection } from "@/components/public/legal-page";
import { IMPRESSUM_PATH, LEGAL_EMAIL, PRIVACY_PATH } from "@/lib/public/legal";
import { SITE_URL } from "@/lib/public/site-url";

export const metadata: Metadata = {
  title: "Impressum (legal notice) | WortSchicht",
  description: "Legal notice for WortSchicht under § 5 DDG: who runs the site and how to contact us.",
  alternates: { canonical: `${SITE_URL}${IMPRESSUM_PATH}` },
};

const SECTIONS: readonly LegalSection[] = [
  {
    title: "Information under § 5 DDG",
    body: (
      <>
        <p>WortSchicht is run by:</p>
        <OperatorAddresses />
      </>
    ),
  },
  {
    title: "Contact",
    body: (
      <p>
        Email: <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
      </p>
    ),
  },
  {
    title: "Responsible for content under § 18 (2) MStV",
    body: <p>Jerin Joseph Sebastian and Mathew Joseph, at the addresses above.</p>,
  },
  {
    title: "Community stories",
    body: (
      <p>
        Stories and comments in the community section are written by learners. They show the author&apos;s own view. If
        you see content that breaks the law or someone&apos;s rights, email us and we will check it and remove it if
        needed.
      </p>
    ),
  },
  {
    title: "Liability for content",
    body: (
      <p>
        We write our lessons, tests and word lists with care, but we can&apos;t guarantee that everything is complete,
        correct and up to date. WortSchicht is practice material, not an official exam or a certificate.
      </p>
    ),
  },
  {
    title: "Links to other websites",
    body: (
      <p>
        We link to other websites, for example our Instagram page. We have no control over their content, and their
        operators are responsible for it. If we learn that a linked page breaks the law, we remove the link.
      </p>
    ),
  },
  {
    title: "Copyright",
    body: (
      <p>
        The texts, tests, word lists and design of WortSchicht are protected by copyright. Please don&apos;t copy them
        without our permission.
      </p>
    ),
  },
  {
    title: "Consumer dispute resolution",
    body: (
      <p>
        We are not willing or obliged to take part in dispute resolution proceedings before a consumer arbitration
        board.
      </p>
    ),
  },
  {
    title: "Privacy",
    body: (
      <p>
        How we handle your data is explained in our <Link href={PRIVACY_PATH}>privacy policy</Link>.
      </p>
    ),
  },
];

export default function ImpressumPage() {
  return (
    <LegalPage
      eyebrow="Legal notice"
      title="Impressum"
      subtitle="Who runs WortSchicht and how to reach us."
      sections={SECTIONS}
    />
  );
}
