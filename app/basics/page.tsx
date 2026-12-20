import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_URL } from "@/lib/public/site-url";
import {
  ALPHABET,
  ALPHABET_TIPS,
  BASICS_PATH,
  BASICS_QUIZ,
  BIG_NUMBERS,
  DAYS_IN_USE,
  DAY_TIPS,
  MONTHS,
  MONTHS_IN_USE,
  MONTH_TIPS,
  NUMBERS_0_TO_20,
  NUMBERS_AT_WORK,
  SEASONS,
  SEASON_STYLE,
  SPECIAL_LETTERS,
  TENS_20_TO_100,
  WEEKDAYS,
} from "@/lib/public/basics";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, PageHeader } from "@/components/public/page-header";
import { AlphabetGrid, MonthGrid, NumberConverter, NumberTable, WeekdayGrid } from "@/components/public/basics-blocks";
import { BasicsQuiz } from "@/components/public/basics-quiz";
import { Tx, TxAny, TxRich } from "@/components/site/tx";
import { SpeakButton } from "@/components/public/speak-button";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "German alphabet, numbers, days and months with pronunciation",
  description:
    "Learn the German alphabet with Ä, Ö, Ü and ß, numbers from 0 to 1000, the days of the week, and the months and seasons with audio. Tap to listen, type any number, and check yourself with a short quiz. Free, no sign-up.",
  alternates: { canonical: `${SITE_URL}${BASICS_PATH}` },
};

const card = "rounded-2xl border border-[#EAEAE5] bg-white p-5 sm:p-7 shadow-[0_1px_2px_rgba(25,25,25,0.05)]";
const h2 = "text-[22px] font-bold tracking-[-0.025em] text-[#191919]";
const h3 = "mb-3 mt-7 text-[16px] font-bold text-[#191919]";
const p = "mt-2 text-[15px] leading-relaxed text-[#4A4A46]";

export default function BasicsPage() {
  return (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <PageHeader
          back={{ href: "/", label: <Tx en="Home" /> }}
          eyebrow={<Tx en="German basics · A1" />}
          title={<Tx en="German alphabet, numbers, days and months" />}
          description={
            <Tx en="Start here if you are new to German. Tap any letter or number to hear it, then check yourself with a short quiz." />
          }
        >
          <ReadingChip onInk>
            <Tx en="30 letters" />
          </ReadingChip>
          <ReadingChip onInk>
            <Tx en="Numbers 0–999 999" />
          </ReadingChip>
          <ReadingChip onInk>
            <Tx en="Days and months" />
          </ReadingChip>
          <ReadingChip onInk>
            <Tx en="{n} questions" vars={{ n: BASICS_QUIZ.length }} />
          </ReadingChip>
        </PageHeader>

        <div className="px-5 sm:px-8 py-10 sm:py-12">
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            <nav aria-label="On this page" className="flex flex-wrap gap-2 text-[14px] font-semibold">
              {(
                [
                ["#alphabet", "Alphabet"],
                ["#numbers", "Numbers"],
                ["#days", "Days"],
                ["#months", "Months"],
                ["#quiz", "Quiz"],
              ] as const).map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-full border border-[#EAEAE5] bg-white px-4 py-2 text-[#191919] hover:border-[#2546E8] hover:text-[#2546E8]"
                >
                  <Tx en={label} />
                </a>
              ))}
            </nav>

            <section id="alphabet" className={cn(card, "scroll-mt-24")}>
              <h2 className={h2}>
                <Tx en="The alphabet (das Alphabet)" />
              </h2>
              <p className={p}>
                <TxRich en="German has the same 26 letters as English, plus four extra: **Ä, Ö, Ü** and **ß**. Tap a letter to hear it and a work word that starts with it." />
              </p>
              <h3 className={h3}>
                <Tx en="A to Z" />
              </h3>
              <AlphabetGrid letters={ALPHABET} />
              <h3 className={h3}>
                <Tx en="The extra letters: Ä Ö Ü ß" />
              </h3>
              <AlphabetGrid letters={SPECIAL_LETTERS} />
              <p className={p}>
                <TxRich en="No umlaut on your keyboard? Write **ae, oe, ue** and **ss**: Ärztin → Aerztin, Straße → Strasse." />
              </p>
              <h3 className={h3}>
                <Tx en="Letters that sound different from English" />
              </h3>
              <ul className="space-y-2">
                {ALPHABET_TIPS.map((tip) => (
                  <li key={tip} className="rounded-xl bg-[#FFF5EC] px-4 py-2.5 text-[15px] text-[#4A4A46]">
                    💡 <TxAny en={tip} />
                  </li>
                ))}
              </ul>
              <h3 className={h3}>
                <Tx en="Spell your name" />
              </h3>
              <p className={p}>
                <TxRich en="On the phone or at reception you will often hear **„Wie schreibt man das?“** (How do you write that?). Practise spelling your own name letter by letter, for example:" />
              </p>
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#F7F8FE] px-4 py-3">
                <p className="flex-1 text-[16px] font-semibold text-[#191919]" lang="de">
                  Mein Name ist Anu: A – N – U.
                </p>
                <SpeakButton
                  text="Mein Name ist Anu. A. N. U."
                  label="Listen to the spelling example"
                  color="#2546E8"
                  size={18}
                />
              </div>
            </section>

            <section id="numbers" className={cn(card, "scroll-mt-24")}>
              <h2 className={h2}>
                <Tx en="Numbers (die Zahlen)" />
              </h2>
              <h3 className={h3}>
                <Tx en="0 to 20" />
              </h3>
              <p className={cn(p, "mb-3 mt-0")}>
                <TxRich en="Tap a number to hear it. Learn these by heart. Watch out for **16 sechzehn** and **17 siebzehn**: they drop letters." />
              </p>
              <NumberTable numbers={NUMBERS_0_TO_20} compact />

              <h3 className={h3}>
                <Tx en="The tens" />
              </h3>
              <p className={cn(p, "mb-3 mt-0")}>
                <TxRich en="Most end in **-zig**. The odd ones out: **30 dreißig** (with ß) and **60 sechzig**, **70 siebzig**." />
              </p>
              <NumberTable numbers={TENS_20_TO_100} compact />

              <h3 className={h3}>
                <Tx en="21 to 99: say them backwards" />
              </h3>
              <div className="rounded-xl bg-[#EFF2FE] p-4 text-[15px] text-[#191919]">
                <p>
                  <TxRich en="German says the **ones first**, then **und**, then the tens, all in one word:" />
                </p>
                <p className="mt-2 text-[20px] font-bold" lang="de">
                  <span className="text-[#FF633D]">ein</span>
                  <span className="text-[#8A8A84]">und</span>
                  <span className="text-[#2546E8]">zwanzig</span> = 21
                </p>
                <p className="text-[14px] text-[#686863]">
                  <Tx en="“one-and-twenty”. Before und, eins becomes ein." />
                </p>
                <p className="mt-2 text-[20px] font-bold" lang="de">
                  <span className="text-[#FF633D]">sieben</span>
                  <span className="text-[#8A8A84]">und</span>
                  <span className="text-[#2546E8]">vierzig</span> = 47
                </p>
              </div>

              <h3 className={h3}>
                <Tx en="Hundreds and thousands" />
              </h3>
              <NumberTable numbers={BIG_NUMBERS} />
              <p className={p}>
                <TxRich en="Big numbers are one long word: 2026 = zweitausendsechsundzwanzig. Germans write a dot where English uses a comma: **10.000** = ten thousand." />
              </p>

              <h3 className={h3}>
                <Tx en="Try any number" />
              </h3>
              <NumberConverter />

              <h3 className={h3}>
                <Tx en="Numbers at work" />
              </h3>
              <ul className="space-y-2.5">
                {NUMBERS_AT_WORK.map((x) => (
                  <li key={x.label} className="rounded-xl border border-[#EAEAE5] px-4 py-3">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">
                      <TxAny en={x.label} />
                    </p>
                    <div className="flex items-start gap-1">
                      <p className="flex-1 text-[16px] font-semibold text-[#191919]" lang="de">
                        {x.de}
                      </p>
                      <SpeakButton text={x.de} label={`Listen: ${x.de}`} color="#2546E8" size={16} />
                    </div>
                    <p className="text-[14px] text-[#686863]">
                      <TxAny en={x.en} />
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section id="days" className={cn(card, "scroll-mt-24")}>
              <h2 className={h2}>
                <Tx en="Days of the week (die Wochentage)" />
              </h2>
              <p className={p}>
                <TxRich en="Six of the seven days end in **-tag** (day). Tap a day to hear it. All days are **der**: der Montag, der Sonntag." />
              </p>
              <h3 className={h3}>
                <Tx en="Montag to Sonntag" />
              </h3>
              <WeekdayGrid days={WEEKDAYS} />

              <h3 className={h3}>
                <Tx en="Days in sentences" />
              </h3>
              <ul className="space-y-2.5">
                {DAYS_IN_USE.map((x) => (
                  <li key={x.label} className="rounded-xl border border-[#EAEAE5] px-4 py-3">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">
                      <TxAny en={x.label} />
                    </p>
                    <div className="flex items-start gap-1">
                      <p className="flex-1 text-[16px] font-semibold text-[#191919]" lang="de">
                        {x.de}
                      </p>
                      <SpeakButton text={x.de} label={`Listen: ${x.de}`} color="#2546E8" size={16} />
                    </div>
                    <p className="text-[14px] text-[#686863]">
                      <TxAny en={x.en} />
                    </p>
                  </li>
                ))}
              </ul>

              <h3 className={h3}>
                <Tx en="Good to know" />
              </h3>
              <ul className="space-y-2">
                {DAY_TIPS.map((tip) => (
                  <li key={tip} className="rounded-xl bg-[#FFF5EC] px-4 py-2.5 text-[15px] text-[#4A4A46]">
                    💡 <TxAny en={tip} />
                  </li>
                ))}
              </ul>
            </section>

            <section id="months" className={cn(card, "scroll-mt-24")}>
              <h2 className={h2}>
                <Tx en="Months and seasons (die Monate und Jahreszeiten)" />
              </h2>
              <p className={p}>
                <TxRich en="Most German months look like the English ones, but they sound different. Tap a month to hear it. All months are **der**: der Januar, der Mai." />
              </p>
              <h3 className={h3}>
                <Tx en="The 12 months" />
              </h3>
              <MonthGrid months={MONTHS} />

              <h3 className={h3}>
                <Tx en="The seasons" />
              </h3>
              <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SEASONS.map((s) => (
                  <li key={s.id} className="rounded-xl px-3.5 py-3" style={{ backgroundColor: SEASON_STYLE[s.id].bg }}>
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-[16px] font-bold text-[#191919]" lang="de">
                        {SEASON_STYLE[s.id].emoji} {s.de}
                      </p>
                      <SpeakButton text={s.de} label={`Listen: ${s.de}`} color="#2546E8" size={16} rate={0.8} />
                    </div>
                    <p className="text-[13px] text-[#686863]">
                      <TxAny en={s.en} />
                    </p>
                    <p className="text-[13px] font-semibold" style={{ color: SEASON_STYLE[s.id].ink }} lang="de">
                      {s.months}
                    </p>
                  </li>
                ))}
              </ul>

              <h3 className={h3}>
                <Tx en="Months in sentences" />
              </h3>
              <ul className="space-y-2.5">
                {MONTHS_IN_USE.map((x) => (
                  <li key={x.label} className="rounded-xl border border-[#EAEAE5] px-4 py-3">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">
                      <TxAny en={x.label} />
                    </p>
                    <div className="flex items-start gap-1">
                      <p className="flex-1 text-[16px] font-semibold text-[#191919]" lang="de">
                        {x.de}
                      </p>
                      <SpeakButton text={x.de} label={`Listen: ${x.de}`} color="#2546E8" size={16} />
                    </div>
                    <p className="text-[14px] text-[#686863]">
                      <TxAny en={x.en} />
                    </p>
                  </li>
                ))}
              </ul>

              <h3 className={h3}>
                <Tx en="Good to know" />
              </h3>
              <ul className="space-y-2">
                {MONTH_TIPS.map((tip) => (
                  <li key={tip} className="rounded-xl bg-[#FFF5EC] px-4 py-2.5 text-[15px] text-[#4A4A46]">
                    💡 <TxAny en={tip} />
                  </li>
                ))}
              </ul>
            </section>

            <section id="quiz" className="scroll-mt-24">
              <h2 className={cn(h2, "mb-4")}>
                <Tx en="Check yourself" />
              </h2>
              <BasicsQuiz />
            </section>

            <Link
              href="/vocabulary/general"
              className="group flex items-center justify-between gap-4 rounded-2xl bg-[#2546E8] p-5 text-white sm:p-6"
            >
              <span>
                <span className="block text-[17px] font-bold">
                  <Tx en="Next: your first 500 German words" />
                </span>
                <span className="block text-[14px] text-[#DCE3FF]">
                  <Tx en="Everyday vocabulary with audio and flashcards" />
                </span>
              </span>
              <ArrowRight size={20} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
