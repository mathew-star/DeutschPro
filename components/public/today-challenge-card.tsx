"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Mic } from "lucide-react";
import { challengeOfTheDay, challengePath, wordPieces } from "@/lib/public/challenge";
import { dayKey } from "@/lib/public/daily";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";


const subscribe = () => () => {};
// The page is static, so today's date is read in the browser, in the learner's own timezone.
const todayKey = () => dayKey(new Date());

/** Big card at the top of /challenge with a different word every day. */
export function TodayChallengeCard() {
  const key = useSyncExternalStore(subscribe, todayKey, () => null);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  if (!key) {
    return <div className="h-[212px] animate-pulse rounded-3xl bg-[#EFF2FE]" aria-hidden />;
  }

  const c = challengeOfTheDay(key);
  const date = new Date(`${key}T12:00:00`).toLocaleDateString(lang === "en" ? "en-GB" : lang, {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <Link
      href={challengePath(c.slug)}
      lang={lang === "en" ? undefined : lang}
      className="group block rounded-3xl bg-[#2546E8] p-6 text-white shadow-[0_18px_40px_-16px_rgba(37,70,232,0.6)] transition-transform hover:-translate-y-0.5 sm:p-8"
    >
      <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[#DCE3FF]">
        <CalendarDays size={15} aria-hidden /> {tx("Today's challenge · {date}", { date })}
      </p>
      <p className="mt-3 text-[30px] font-bold leading-tight tracking-[-0.02em] sm:text-[40px]" lang="de">
        {wordPieces(c).map((piece, i) => (
          <span key={i}>
            {i > 0 ? <wbr /> : null}
            {piece}
          </span>
        ))}
      </p>
      <p className="mt-1 text-[16px] text-[#DCE3FF]">= {c.en}</p>
      <span className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 text-[15px] font-semibold text-[#2546E8]">
        <Mic size={16} aria-hidden /> {tx("Can you say it?")}
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden />
      </span>
      <p className="mt-3 text-[12px] text-[#DCE3FF]">{tx("A new word every day. Come back tomorrow!")}</p>
    </Link>
  );
}
