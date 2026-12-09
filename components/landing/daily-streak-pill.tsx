"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame } from "lucide-react";
import { DAILY_EVENT, DAILY_PATH, currentStreak, dayKey, loadProgress } from "@/lib/public/daily";
import { cn } from "@/lib/utils";

function subscribe(onChange: () => void) {
  window.addEventListener(DAILY_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(DAILY_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const readStreak = () => currentStreak(loadProgress(), dayKey(new Date()));

/** Header link to the daily practice page, showing the learner's streak once they have one. */
export function DailyStreakPill() {
  const pathname = usePathname();
  const streak = useSyncExternalStore(subscribe, readStreak, () => 0);
  const active = pathname === DAILY_PATH;

  return (
    <Link
      href={DAILY_PATH}
      aria-current={active ? "page" : undefined}
      aria-label={streak > 0 ? `Daily practice, ${streak}-day streak` : "Daily practice"}
      className={cn("lp-streak", streak > 0 && "is-on", active && "is-active")}
    >
      <Flame size={16} aria-hidden />
      <span>{streak > 0 ? streak : "Today"}</span>
    </Link>
  );
}
