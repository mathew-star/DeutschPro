import type { Metadata } from "next";
import { getAvailability } from "@/lib/public/test-service";
import { t } from "@/lib/design/tokens";
import { PublicHeader, PublicFooter } from "@/components/public/site-chrome";
import { TestSetupCard } from "@/components/test/test-setup-card";
import { PageHeader, ReadingChip } from "@/components/public/page-header";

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

  // "mixed" draws from every level, so the largest bucket is the bank size.
  const total = Math.max(0, ...Object.values(byDifficulty));

  return (
    <div className="landing-base flex min-h-dvh flex-col antialiased" style={{ background: t.paper }}>
      <PublicHeader />

      <main className="flex-1">
        <PageHeader
          width="narrow"
          back={{ href: "/test", label: "All tests" }}
          eyebrow="General German test"
          title="Set up your test"
          description="Choose a level and question count. Adjust the timer or skill focus if you need to. Get a CEFR estimate and feedback at the end."
        >
          {total > 0 ? <ReadingChip>{total} questions in the bank</ReadingChip> : null}
          <ReadingChip>No sign-up</ReadingChip>
        </PageHeader>

        <div className="px-5 py-8 sm:px-8 sm:py-12">
          <div className="mx-auto max-w-3xl">
            <TestSetupCard
              testType="general"
              professionSlug={null}
              availabilityByDifficulty={byDifficulty}
            />
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
