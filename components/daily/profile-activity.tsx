"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Flame } from "lucide-react";
import { setShowActivityAction } from "@/lib/account/actions";
import { authClient } from "@/lib/auth/client";
import { refreshDailyActivity, useDailyActivity } from "@/lib/daily/activity-store";
import type { DailyActivityResponse } from "@/lib/daily/schemas";
import { DAILY_PATH } from "@/lib/public/daily";
import { ActivityCalendar } from "@/components/daily/activity-calendar";

/**
 * The practice calendar on /u/[username]. Visitors see it only when the
 * learner made it public (rendered on the server, cached). The owner always
 * sees their own, live, with the switch to show or hide it.
 */
export function ProfileActivity({
  username,
  publicActivity,
}: {
  username: string;
  publicActivity: DailyActivityResponse | null;
}) {
  const { data: session } = authClient.useSession();
  const isOwner = session?.user.username === username;
  const own = useDailyActivity(isOwner ? session.user.id : null);

  if (!isOwner) {
    return publicActivity ? <Section data={publicActivity} /> : null;
  }

  const data = own.data ?? publicActivity;
  return (
    <Section data={data} loading={!data && own.status !== "error"}>
      <VisibilitySwitch isPublic={publicActivity !== null} userId={session.user.id} />
      {data && data.streak.activeDays === 0 ? (
        <p className="mt-3 text-[14px] text-[#686863]">
          Your calendar fills up as you practise.{" "}
          <Link href={DAILY_PATH} className="font-semibold text-[#2546E8] underline-offset-2 hover:underline">
            Do today&apos;s 5 questions
          </Link>
          .
        </p>
      ) : null}
    </Section>
  );
}

function Section({
  data,
  loading = false,
  children,
}: {
  data: DailyActivityResponse | null;
  loading?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section id="activity" aria-labelledby="activity-title" className="scroll-mt-20 px-5 pt-8 sm:px-8 sm:pt-14">
      <div className="mx-auto max-w-5xl">
        <h2
          id="activity-title"
          className="mb-4 flex items-center gap-2 text-[19px] font-bold text-[#191919] sm:mb-5 sm:text-xl"
          style={{ fontFamily: "var(--font-unbounded), sans-serif" }}
        >
          <Flame size={20} className="text-[#E8590C]" aria-hidden /> Practice
        </h2>
        <div className="rounded-2xl border border-[#EAEAE5] bg-[#FCFCFA] p-4 sm:p-6">
          {data ? (
            <ActivityCalendar days={data.days} today={data.today} streak={data.streak} />
          ) : loading ? (
            <div className="h-[220px] animate-pulse rounded-xl bg-[#F0F0EB] motion-reduce:animate-none" aria-busy="true" />
          ) : (
            <p className="text-[14px] text-[#686863]">Your practice calendar didn&apos;t load. Refresh the page to try again.</p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

function VisibilitySwitch({ isPublic, userId }: { isPublic: boolean; userId: string }) {
  const router = useRouter();
  const [value, setValue] = useState(isPublic);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const toggle = () =>
    startTransition(async () => {
      const next = !value;
      setError(null);
      const result = await setShowActivityAction(next);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setValue(next);
      void refreshDailyActivity(userId);
      router.refresh();
    });

  return (
    <div className="mt-5 flex flex-col gap-3 border-t border-[#EAEAE5] pt-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="flex items-start gap-2 text-[14px] text-[#4A4A46]">
        {value ? <Eye size={16} className="mt-0.5 shrink-0" aria-hidden /> : <EyeOff size={16} className="mt-0.5 shrink-0" aria-hidden />}
        {value ? "Everyone who visits your profile can see this calendar." : "Only you can see this calendar."}
      </p>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        disabled={pending}
        onClick={toggle}
        className="inline-flex min-h-11 touch-manipulation items-center gap-3 self-start rounded-xl px-1 text-[14px] font-semibold text-[#191919] disabled:opacity-60 sm:self-auto"
      >
        <span
          aria-hidden
          className={`relative h-6 w-11 rounded-full transition-colors motion-reduce:transition-none ${value ? "bg-[#2546E8]" : "bg-[#D6D6CF]"}`}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform motion-reduce:transition-none ${value ? "translate-x-[22px]" : "translate-x-0.5"}`}
          />
        </span>
        Show on my public profile
      </button>
      {error ? (
        <p role="alert" className="text-[13px] text-[#C42B1C]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
