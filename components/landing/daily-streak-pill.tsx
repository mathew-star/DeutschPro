"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { useDailyActivity } from "@/lib/daily/activity-store";
import { DAILY_EVENT, DAILY_PATH, currentStreak, dayKey, loadProgress } from "@/lib/public/daily";
import { cn } from "@/lib/utils";
import { homeText } from "@/components/landing/home-text";
import { useSiteLang } from "@/lib/public/site-lang";

function subscribe(onChange: () => void) {
  window.addEventListener(DAILY_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(DAILY_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const readLocalStreak = () => currentStreak(loadProgress(), dayKey(new Date()));

/**
 * Header link to the daily practice page with the learner's streak: from the
 * account when signed in, from this browser otherwise.
 */
export function DailyStreakPill() {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const localStreak = useSyncExternalStore(subscribe, readLocalStreak, () => 0);
  const activity = useDailyActivity(session?.user.id ?? null);

  const streak = session ? (activity.data?.streak.current ?? 0) : localStreak;
  const active = pathname === DAILY_PATH;
  const lang = useSiteLang();

  return (
    <Link
      href={DAILY_PATH}
      aria-current={active ? "page" : undefined}
      aria-label={streak > 0 ? `Daily practice, ${streak}-day streak` : "Daily practice"}
      className={cn("lp-streak", streak > 0 && "is-on", active && "is-active")}
    >
      <Flame size={16} aria-hidden />
      <span lang={streak > 0 || lang === "en" ? undefined : lang}>{streak > 0 ? streak : homeText("nav.today", lang)}</span>
    </Link>
  );
}
