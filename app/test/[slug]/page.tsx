import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getActiveProfessionSlugs, getProfessionBySlug } from "@/lib/public/content";
import { getAvailability } from "@/lib/public/test-service";
import { t } from "@/lib/design/tokens";
import { PublicHeader, PublicFooter } from "@/components/public/site-chrome";
import { TestSetupCard } from "@/components/test/test-setup-card";
import { PageHeader, ReadingChip } from "@/components/public/page-header";
import { TT, TTProfession } from "@/components/test/tt";
import { isTopic } from "@/lib/public/profession-names";

// Content only changes through the admin panel, whose actions revalidate these
// pages on demand; the hourly window is just a safety net.
export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const slugs = await getActiveProfessionSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    // DB unreachable at build time — pages still render on demand via ISR.
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const profession = await getProfessionBySlug(slug).catch(() => null);

  if (!profession) {
    return { title: "Test not found" };
  }

  const title = `${profession.nameEn} German Test — Profession-Specific`;
  const audience = isTopic(profession.slug)
    ? profession.nameEn.toLowerCase()
    : `${profession.nameEn.toLowerCase()}s`;
  const description = `Take a free German test built for ${audience}. Set your difficulty and timer, then get a CEFR estimate and AI insight.`;

  return {
    title,
    description,
    alternates: { canonical: `/test/${profession.slug}` },
  };
}

export default async function ProfessionTestSetupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profession = await getProfessionBySlug(slug);

  if (!profession) notFound();

  let byDifficulty: Record<string, number> = {};
  try {
    ({ byDifficulty } = await getAvailability("profession", profession.slug));
  } catch {
    byDifficulty = {};
  }

  // "mixed" draws from every level, so the largest bucket is the bank size.
  const total = Math.max(0, ...Object.values(byDifficulty));

  return (
    <div className="landing-base flex min-h-dvh flex-col antialiased" style={{ background: t.paper }}>
      <PublicHeader />

      <main className="flex-1">
        <PageHeader
          width="narrow"
          back={{ href: "/test", label: <TT k="setup.allTests" /> }}
          eyebrow={<TTProfession k="setup.profEyebrow" slug={profession.slug} en={profession.nameEn} />}
          title={<TT k="setup.title" />}
          description={
            <TTProfession
              k={isTopic(profession.slug) ? "setup.topicLead" : "setup.profLead"}
              slug={profession.slug}
              en={profession.nameEn}
              lower
            />
          }
        >
          {total > 0 ? (
            <ReadingChip>
              <TT k="setup.bank" vars={{ n: total }} />
            </ReadingChip>
          ) : null}
          <ReadingChip>
            <TT k="setup.noSignup" />
          </ReadingChip>
        </PageHeader>

        <div className="px-5 py-8 sm:px-8 sm:py-12">
          <div className="mx-auto max-w-3xl">
            <TestSetupCard
              testType="profession"
              professionSlug={profession.slug}
              availabilityByDifficulty={byDifficulty}
            />

            <p className="mt-6 text-center text-[15px]" style={{ color: t.inkMuted }}>
              <TT k="setup.wordsFirst" />{" "}
              <Link
                href={`/vocabulary/${profession.slug}`}
                className="font-medium underline underline-offset-4"
                style={{ color: t.signal }}
              >
                <TTProfession k="setup.studyVocab" slug={profession.slug} en={profession.nameEn} />
              </Link>
            </p>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
