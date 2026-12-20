import Link from "next/link";
import { BriefcaseBusiness, CalendarDays, Flame, Smartphone } from "lucide-react";
import { DAILY_PATH } from "@/lib/public/daily";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { primaryButton, secondaryButton } from "@/components/daily/ui";

const next = `?next=${encodeURIComponent(DAILY_PATH)}`;

/**
 * Shown to anonymous learners. Names what they'd keep, never blocks practice
 * (tests and practice never require an account).
 */
export function SignupCard({ localStreak }: { localStreak: number }) {
  const atRisk = localStreak > 0;
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  return (
    <section
      aria-labelledby="save-streak"
      className="rounded-2xl border border-[#F6D3B8] bg-[#FFF8F2] p-5 sm:p-7"
      lang={lang === "en" ? undefined : lang}
    >
      <h2 id="save-streak" className="text-[19px] font-bold tracking-[-0.02em] text-[#191919]">
        {atRisk ? tx("Don't lose your {n}-day streak", { n: localStreak }) : tx("Make German a daily habit")}
      </h2>
      <p className="mt-1.5 text-[15px] leading-relaxed text-[#4A4A46]">
        {atRisk
          ? tx("Right now it's only saved in this browser. Change phones or clear your browser and it's gone.")
          : tx("A free account keeps your progress safe and makes every day's practice about your job.")}
      </p>
      <ul className="mt-4 grid gap-2.5 text-[14px] text-[#2E2E2B] sm:grid-cols-3">
        <li className="flex items-start gap-2">
          <Smartphone size={17} className="mt-0.5 shrink-0 text-[#E8590C]" aria-hidden />
          {tx("Your streak on every phone and computer")}
        </li>
        <li className="flex items-start gap-2">
          <BriefcaseBusiness size={17} className="mt-0.5 shrink-0 text-[#E8590C]" aria-hidden />
          {tx("Daily words for your job: nursing, electrics, kitchen…")}
        </li>
        <li className="flex items-start gap-2">
          <CalendarDays size={17} className="mt-0.5 shrink-0 text-[#E8590C]" aria-hidden />
          {tx("A calendar of your year of practice")}
        </li>
      </ul>
      <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
        <Link href={`/signup${next}`} className={primaryButton}>
          <Flame size={16} aria-hidden /> {tx(atRisk ? "Save my streak, free" : "Create a free account")}
        </Link>
        <Link href={`/login${next}`} className={secondaryButton}>
          {tx("I have an account")}
        </Link>
      </div>
      {atRisk ? (
        <p className="mt-3 text-[12px] text-[#686863]">{tx("Your streak from this browser comes with you when you sign up.")}</p>
      ) : null}
    </section>
  );
}
