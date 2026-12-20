"use client";

import { useEffect, useRef, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Link from "next/link";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth/client";
import { refreshDailyActivity } from "@/lib/daily/activity-store";
import { dailyKeys, fetchToday, postImport, postStep } from "@/lib/daily/client";
import type { AnswerResponse, DailyStep, DailyTodayResponse } from "@/lib/daily/schemas";
import {
  DAILY_PATH,
  bestStreak,
  currentStreak,
  dayKey,
  loadDueReviewLists,
  loadProgress,
  localDaysForImport,
  markImportedFor,
  saveProgress,
  stepsDone,
  updateDay,
  wasImportedFor,
  type DailyProgress,
  type DayEntry,
  type DueList,
} from "@/lib/public/daily";
import { AccountStatusCard, LocalStatusCard } from "@/components/daily/status-card";
import { Challenge } from "@/components/daily/challenge";
import { ProfessionPicker, type ProfessionOption } from "@/components/daily/profession-picker";
import { ReviewsCard } from "@/components/daily/reviews-card";
import { SignupCard } from "@/components/daily/signup-card";
import { WordCard } from "@/components/daily/word-card";
import { secondaryButton } from "@/components/daily/ui";
import { DailyReminder } from "@/components/push/daily-reminder";
import { addDays } from "@/lib/daily/day";
import { useSiteLang } from "@/lib/public/site-lang";
import { anyPhrase, phrase, type Phrase } from "@/lib/public/phrases";
import { professionName } from "@/lib/public/profession-names";

interface LocalState {
  today: string;
  progress: DailyProgress;
  due: DueList[];
}

function Skeleton() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading today's practice">
      {[120, 320, 360].map((h) => (
        <div key={h} className="animate-pulse rounded-2xl bg-[#F0F0EB] motion-reduce:animate-none" style={{ height: h }} />
      ))}
    </div>
  );
}

/** Merges a finished challenge into the cached view so the streak updates at once. */
function withCompletion(data: DailyTodayResponse, completed: NonNullable<AnswerResponse["completed"]>): DailyTodayResponse {
  if (!data.me) return data;
  return {
    ...data,
    me: {
      ...data.me,
      score: completed.score,
      streak: completed.streak,
      week: data.me.week.map((d) => (d.day === data.day ? { ...d, done: true } : d)),
    },
  };
}

/**
 * /today: word of the day, the 5-question challenge and reviews, for everyone;
 * streaks saved for accounts. Brings its own query client and toaster so only
 * this page ships them (public pages have no global providers).
 */
export function DailyHub({ professions }: { professions: ProfessionOption[] }) {
  const [client] = useState(
    () => new QueryClient({ defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: true } } })
  );
  return (
    <QueryClientProvider client={client}>
      <DailyHubContent professions={professions} />
      <Toaster position="top-center" richColors closeButton />
    </QueryClientProvider>
  );
}

function DailyHubContent({ professions }: { professions: ProfessionOption[] }) {
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  const queryClient = useQueryClient();
  const { data: session, isPending: sessionPending } = authClient.useSession();
  const userId = session?.user.id ?? null;
  const username = session?.user.username ?? null;
  const todayKey = dailyKeys.today(userId ?? "anon");

  const today = useQuery({
    queryKey: todayKey,
    queryFn: fetchToday,
    enabled: !sessionPending,
    staleTime: 5 * 60_000,
  });

  const [local, setLocal] = useState<LocalState | null>(null);
  useEffect(() => {
    const now = new Date();
    /* eslint-disable-next-line react-hooks/set-state-in-effect -- the date and localStorage are only known after mount */
    setLocal({ today: dayKey(now), progress: loadProgress(), due: loadDueReviewLists(now.getTime()) });
  }, []);

  // One-time import of a streak built in this browser before signing in.
  const importing = useRef(false);
  const me = today.data?.me ?? null;
  useEffect(() => {
    if (!userId || !me || me.imported || !local || importing.current || wasImportedFor(userId)) return;
    const days = localDaysForImport(local.progress, local.today);
    if (days.length === 0) return;
    importing.current = true;
    postImport(days)
      .then(({ imported }) => {
        markImportedFor(userId);
        if (imported > 0) toast.success(tx("Your streak from this browser is now saved to your account."));
        void queryClient.invalidateQueries({ queryKey: dailyKeys.all });
        void refreshDailyActivity(userId);
      })
      .catch(() => {
        importing.current = false;
      });
  }, [userId, me, local, queryClient]); // eslint-disable-line react-hooks/exhaustive-deps -- tx only changes the toast text

  if (sessionPending || today.isPending || !local) return <Skeleton />;

  if (today.isError || !today.data) {
    return (
      <div className="rounded-2xl border border-[#EAEAE5] bg-white p-6 text-center">
        <p className="text-[16px] font-semibold text-[#191919]">{tx("Today's practice didn't load.")}</p>
        <p className="mt-1 text-[14px] text-[#686863]">{today.error?.message ? anyPhrase(today.error.message, lang) : tx("Check your connection and try again.")}</p>
        <button type="button" onClick={() => void today.refetch()} className={`${secondaryButton} mt-4`}>
          <RotateCcw size={15} aria-hidden /> {tx("Try again")}
        </button>
      </div>
    );
  }

  const { set } = today.data;
  const signedIn = me !== null;
  const entry = local.progress.days[local.today];
  const localStreak = currentStreak(local.progress, local.today);
  const trackName = set.profession
    ? professionName(set.profession.slug, set.profession.name, lang)
    : tx("General German");
  const vocabHref = set.profession ? `/vocabulary/${set.profession.slug}` : "/vocabulary";

  const markLocal = (patch: DayEntry) => {
    const next = updateDay(local.progress, local.today, patch);
    saveProgress(next);
    setLocal({ ...local, progress: next });
  };

  const markStep = (step: DailyStep) => {
    if (!signedIn) {
      markLocal(step === "word" ? { word: true } : { review: true });
      return;
    }
    queryClient.setQueryData<DailyTodayResponse>(todayKey, (old) =>
      old?.me ? { ...old, me: { ...old.me, ...(step === "word" ? { wordLearned: true } : { reviewed: true }) } } : old
    );
    postStep(step)
      .then(() => (userId ? refreshDailyActivity(userId) : undefined))
      .catch(() => {
        toast.error(tx("Couldn't save that step. Check your connection."));
        void queryClient.invalidateQueries({ queryKey: todayKey });
      });
  };

  const onAnswered = (response: AnswerResponse) => {
    const { completed } = response;
    if (!completed) return;
    queryClient.setQueryData<DailyTodayResponse>(todayKey, (old) => (old ? withCompletion(old, completed) : old));
    if (userId) void refreshDailyActivity(userId);
    if (completed.streak.current > 1) toast.success(tx("🔥 {n}-day streak! See you tomorrow.", { n: completed.streak.current }));
  };

  const started = signedIn && (me.score !== null || me.answers.some(Boolean));
  const practisedToday = signedIn ? me.score !== null : entry?.score !== undefined;
  const streakNow = signedIn ? me.streak.current : localStreak;
  const reminderStatus = {
    lastPracticeDay: practisedToday ? today.data.day : streakNow > 0 ? addDays(today.data.day, -1) : null,
    streak: streakNow,
    dueCount: local.due.reduce((sum, list) => sum + list.due, 0),
  };

  return (
    <div className="flex flex-col gap-5" lang={lang === "en" ? undefined : lang}>
      {signedIn ? (
        <>
          <AccountStatusCard me={me} username={username} />
          <ProfessionPicker
            key={me.professionId ?? "none"}
            variant={me.professionId ? "chip" : "prompt"}
            professions={professions}
            currentId={me.professionId}
            started={started}
            onSaved={() => void queryClient.invalidateQueries({ queryKey: todayKey })}
          />
        </>
      ) : (
        <>
          <LocalStatusCard
            streak={localStreak}
            best={bestStreak(local.progress)}
            done={stepsDone(entry)}
            doneToday={entry?.score !== undefined}
          />
          <p className="-mt-2 px-1 text-[13px] text-[#686863]">
            {tx("Saved only in this browser.")}{" "}
            <Link
              href={`/signup?next=${encodeURIComponent(DAILY_PATH)}`}
              className="inline-flex min-h-11 items-center font-semibold text-[#E8590C] underline underline-offset-2"
            >
              {tx("Keep it on every phone")}
            </Link>
          </p>
        </>
      )}

      <WordCard
        word={set.word}
        trackName={trackName}
        learned={signedIn ? me.wordLearned : !!entry?.word}
        onLearned={() => markStep("word")}
      />

      <Challenge
        key={set.id}
        set={set}
        initialAnswers={signedIn ? me.answers : []}
        savedScore={signedIn ? me.score : (entry?.score ?? null)}
        streak={signedIn ? me.streak.current : localStreak}
        signedIn={signedIn}
        onAnswered={onAnswered}
        onFinished={(score) => markLocal({ score })}
      />

      <DailyReminder practisedToday={practisedToday} status={reminderStatus} />

      {!signedIn ? <SignupCard localStreak={localStreak} /> : null}

      <ReviewsCard
        due={local.due}
        done={signedIn ? me.reviewed : !!entry?.review}
        vocabHref={vocabHref}
        onOpen={() => markStep("review")}
      />
    </div>
  );
}
