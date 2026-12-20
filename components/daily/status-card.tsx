import Link from "next/link";
import { ArrowRight, Cloud, Flame } from "lucide-react";
import type { DailyMeView } from "@/lib/daily/schemas";
import { DAILY_STEPS } from "@/lib/public/daily";
import { cn } from "@/lib/utils";
import { GoalRing, card } from "@/components/daily/ui";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import type { SiteLang } from "@/lib/public/site-langs";

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];
const weekdayFormat = (lang: SiteLang) =>
  new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, { weekday: "long", timeZone: "UTC" });

/** "12 days in a row", with the number large: split around `{n}` so the number keeps its own style. */
function StreakCount({ n, lang }: { n: number; lang: SiteLang }) {
  const [before, after] = phrase(n === 1 ? "{n} day in a row" : "{n} days in a row", lang, { n: "\u0000" }).split("\u0000");
  const small = "text-[16px] font-semibold text-[#4A4A46]";
  return (
    <>
      {before ? <span className={small}>{before}</span> : null}
      {n}
      {after ? <span className={small}>{after}</span> : null}
    </>
  );
}

function streakMessage(current: number, todayDone: boolean, lang: SiteLang): string {
  if (current === 0)
    return todayDone
      ? phrase("Streak started. Come back tomorrow!", lang)
      : phrase("Finish today's challenge to start your streak.", lang);
  if (todayDone) return phrase("Great! Come back tomorrow to make it {n}.", lang, { n: current + 1 });
  return phrase("Do today's challenge to keep your streak.", lang);
}

function FlameBadge({ on }: { on: boolean }) {
  return (
    <span
      className={cn(
        "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl",
        on ? "bg-[#FFF1E6] text-[#E8590C]" : "bg-[#F5F5F1] text-[#B8B8B3]"
      )}
      aria-hidden
    >
      <Flame size={30} />
    </span>
  );
}

function GoalBlock({ done }: { done: number }) {
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  return (
    <div className="flex items-center gap-4 sm:border-l sm:border-[#EAEAE5] sm:pl-5">
      <GoalRing done={done} total={DAILY_STEPS} />
      <div>
        <p className="text-[16px] font-bold text-[#191919]">{done === DAILY_STEPS ? tx("Today's goal reached") : tx("Today's goal")}</p>
        <p className="mt-1 text-[14px] text-[#686863]">
          {done === DAILY_STEPS
            ? tx("All 3 steps done. Viel Erfolg morgen!")
            : tx("Word of the day, the 5-question challenge and your reviews. About 5 minutes.")}
        </p>
      </div>
    </div>
  );
}

/** Streak, goal ring and this week, saved on the server for signed-in learners. */
export function AccountStatusCard({ me, username }: { me: DailyMeView; username: string | null }) {
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  const { streak } = me;
  const done = [me.wordLearned, me.score !== null, me.reviewed].filter(Boolean).length;

  return (
    <div className={card}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex items-center gap-4">
          <FlameBadge on={streak.current > 0} />
          <div>
            <p className="text-[28px] font-bold leading-none tabular-nums text-[#191919]">
              <StreakCount n={streak.current} lang={lang} />
            </p>
            <p className="mt-1.5 text-[14px] text-[#686863]">
              {streakMessage(streak.current, streak.todayDone, lang)}
              {streak.best > streak.current ? tx(" Best: {n}.", { n: streak.best }) : ""}
            </p>
          </div>
        </div>
        <GoalBlock done={done} />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAEAE5] pt-4">
        <ol className="flex gap-1" aria-label={tx("This week")}>
          {me.week.map((d, i) => (
            <li key={d.day} className="flex flex-col items-center gap-1">
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full",
                  d.done ? "bg-[#FFF1E6] text-[#E8590C]" : d.future ? "border border-dashed border-[#DADAD4]" : "bg-[#F5F5F1]"
                )}
              >
                {d.done ? <Flame size={14} aria-hidden /> : null}
                <span className="sr-only">
                  {tx(d.done ? "{day}: practised" : d.future ? "{day}: coming" : "{day}: missed", {
                    day: weekdayFormat(lang).format(new Date(`${d.day}T00:00:00Z`)),
                  })}
                </span>
              </span>
              <span className="text-[11px] font-semibold text-[#8A8A84]" aria-hidden>
                {lang === "en"
                  ? WEEKDAYS[i]
                  : new Intl.DateTimeFormat(lang, { weekday: "narrow", timeZone: "UTC" }).format(new Date(`${d.day}T00:00:00Z`))}
              </span>
            </li>
          ))}
        </ol>
        <div className="flex flex-col items-start gap-1 text-[13px] sm:items-end">
          <span className="inline-flex items-center gap-1.5 text-[#157A45]">
            <Cloud size={14} aria-hidden /> {tx("Saved to your account")}
          </span>
          {username ? (
            <Link
              href={`/u/${username}#activity`}
              className="inline-flex min-h-11 items-center gap-1 font-semibold text-[#2546E8] underline-offset-2 hover:underline"
            >
              {tx("See your year")} <ArrowRight size={14} aria-hidden />
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** The browser-only streak for anonymous learners, as before. */
export function LocalStatusCard({ streak, best, done, doneToday }: { streak: number; best: number; done: number; doneToday: boolean }) {
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  return (
    <div className={cn(card, "grid gap-5 sm:grid-cols-2")}>
      <div className="flex items-center gap-4">
        <FlameBadge on={streak > 0} />
        <div>
          <p className="text-[28px] font-bold leading-none tabular-nums text-[#191919]">
            <StreakCount n={streak} lang={lang} />
          </p>
          <p className="mt-1.5 text-[14px] text-[#686863]">
            {streakMessage(streak, doneToday, lang)}
            {best > streak ? tx(" Best: {n}.", { n: best }) : ""}
          </p>
        </div>
      </div>
      <GoalBlock done={done} />
    </div>
  );
}
