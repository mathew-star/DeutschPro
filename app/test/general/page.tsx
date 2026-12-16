import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAvailability } from "@/lib/public/test-service";
import { t } from "@/lib/design/tokens";
import { PublicHeader, PublicFooter } from "@/components/public/site-chrome";
import { TestSetupCard } from "@/components/test/test-setup-card";

// Content only changes through the admin panel, whose actions revalidate these
// pages on demand; the hourly window is just a safety net.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "General German Proficiency Test",
  description:
    "Configure and take a free general German test. Choose difficulty, number of questions and a timer, then get a CEFR estimate and AI insight.",
  alternates: { canonical: "/test/general" },
};

export default async function GeneralTestSetupPage() {
  let byDifficulty: Record<string, number> = {};
  try {
    ({ byDifficulty } = await getAvailability("general", null));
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
            testType="general"
            professionSlug={null}
            professionName={null}
            availabilityByDifficulty={byDifficulty}
          />
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
