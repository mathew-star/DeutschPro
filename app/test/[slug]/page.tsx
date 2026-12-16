import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getActiveProfessionSlugs, getProfessionBySlug } from "@/lib/public/content";
import { getAvailability } from "@/lib/public/test-service";
import { t } from "@/lib/design/tokens";
import { PublicHeader, PublicFooter } from "@/components/public/site-chrome";
import { TestSetupCard } from "@/components/test/test-setup-card";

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
  const description = `Take a free German test built for ${profession.nameEn.toLowerCase()}s. Set your difficulty and timer, then get a CEFR estimate and AI insight.`;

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

  return (
    <div className="landing-base flex min-h-screen flex-col antialiased" style={{ background: t.ink }}>
      <PublicHeader />

      <main className="flex-1 px-5 sm:px-8 py-12 relative">
        <div className="absolute inset-0 blueprint-grid-ink pointer-events-none opacity-40" />
        <div className="max-w-xl mx-auto relative z-10">
          <Link
            href="/test"
            className="inline-flex items-center gap-1.5 font-mono-tag text-[11px] uppercase mb-6"
            style={{ color: t.fog }}
          >
            <ArrowLeft size={13} /> All tests
          </Link>

          <TestSetupCard
            testType="profession"
            professionSlug={profession.slug}
            professionName={profession.nameEn}
            availabilityByDifficulty={byDifficulty}
          />

          <p className="mt-5 text-center font-mono-tag text-[11px]" style={{ color: t.fog }}>
            Want the words first?{" "}
              <Link href={`/vocabulary/${profession.slug}`} style={{ color: t.signalOnInk }}>
              Study {profession.nameEn} vocabulary
            </Link>
          </p>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
