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

export const metadata = {
  title: "Your German test in progress | DeutschPro",
  robots: { index: false, follow: false },
};

export default async function TestSessionPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  let session: RunnerSession;
  try {
    session = await getRunnerSession(token);
  } catch (error) {
    if (error instanceof TestServiceError) notFound();
    throw error;
  }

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
