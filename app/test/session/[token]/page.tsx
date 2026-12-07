import { cache } from "react";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { t } from "@/lib/design/tokens";
import {
  getRunnerSession,
  TestServiceError,
  type RunnerSession,
} from "@/lib/public/test-service";
import { PublicHeader } from "@/components/public/site-chrome";
import { TestRunner } from "@/components/test/test-runner";

export const dynamic = "force-dynamic";

/** Null when the token matches no session; deduplicated across metadata and page. */
const loadSession = cache(async (token: string): Promise<RunnerSession | null> => {
  try {
    return await getRunnerSession(token);
  } catch (error) {
    if (error instanceof TestServiceError) return null;
    throw error;
  }
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ token: string }>;
}): Promise<Metadata> {
  const { token } = await params;
  const session = await loadSession(token);
  return {
    title: session ? "Your German test in progress | WortSchicht" : "Test not found | WortSchicht",
    robots: { index: false, follow: false },
  };
}

export default async function TestSessionPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  const session = await loadSession(token);
  if (!session) notFound();

  if (session.meta.isCompleted) {
    redirect(`/test/result/${token}`);
  }

  return (
    <div className="landing-base flex min-h-screen flex-col antialiased" style={{ background: t.ink }}>
      <PublicHeader />
      <main className="flex-1 px-5 sm:px-8 py-10 relative">
        <div className="absolute inset-0 blueprint-grid-ink pointer-events-none opacity-30" />
        <div className="relative z-10">
          <TestRunner
            token={token}
            questions={session.questions}
            settings={session.meta.settings}
            testType={session.meta.testType}
            professionName={session.meta.professionName}
          />
        </div>
      </main>
    </div>
  );
}
