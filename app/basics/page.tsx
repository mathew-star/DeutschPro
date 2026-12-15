import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CaseSensitive } from "lucide-react";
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
import { ReadingChip, ReadingHero } from "@/components/public/reading-hero";
import { AlphabetGrid, MonthGrid, NumberConverter, NumberTable, WeekdayGrid } from "@/components/public/basics-blocks";
import { GrammarQuiz } from "@/components/public/grammar-quiz";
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
        <ReadingHero
          back={{ href: "/", label: "Home" }}
          eyebrow="German basics · A1"
          accent="#2546E8"
          icon={<CaseSensitive size={24} />}
          title="German alphabet, numbers, days and months"
          subtitle="Start here if you are new to German. Tap any letter or number to hear it, then check yourself with a short quiz."
        >
          <ReadingChip onInk>30 letters</ReadingChip>
          <ReadingChip onInk>Numbers 0–999 999</ReadingChip>
          <ReadingChip onInk>Days and months</ReadingChip>
          <ReadingChip onInk>{BASICS_QUIZ.length} questions</ReadingChip>
        </ReadingHero>

        <div className="px-5 sm:px-8 py-10 sm:py-12">
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            <nav aria-label="On this page" className="flex flex-wrap gap-2 text-[14px] font-semibold">
              {[
                ["#alphabet", "Alphabet"],
                ["#numbers", "Numbers"],
                ["#days", "Days"],
                ["#months", "Months"],
                ["#quiz", "Quiz"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-full border border-[#EAEAE5] bg-white px-4 py-2 text-[#191919] hover:border-[#2546E8] hover:text-[#2546E8]"
                >
                  {label}
                </a>
              ))}
            </nav>

            <section id="alphabet" className={cn(card, "scroll-mt-24")}>
              <h2 className={h2}>The alphabet (das Alphabet)</h2>
              <p className={p}>
                German has the same 26 letters as English, plus four extra: <strong>Ä, Ö, Ü</strong> and{" "}
                <strong>ß</strong>. Tap a letter to hear it and a work word that starts with it.
              </p>
              <h3 className={h3}>A to Z</h3>
              <AlphabetGrid letters={ALPHABET} />
              <h3 className={h3}>The extra letters: Ä Ö Ü ß</h3>
              <AlphabetGrid letters={SPECIAL_LETTERS} />
              <p className={p}>
                No umlaut on your keyboard? Write <strong>ae, oe, ue</strong> and <strong>ss</strong>: Ärztin → Aerztin,
                Straße → Strasse.
              </p>
              <h3 className={h3}>Letters that sound different from English</h3>
              <ul className="space-y-2">
                {ALPHABET_TIPS.map((tip) => (
                  <li key={tip} className="rounded-xl bg-[#FFF5EC] px-4 py-2.5 text-[15px] text-[#4A4A46]">
                    💡 {tip}
                  </li>
                ))}
              </ul>
              <h3 className={h3}>Spell your name</h3>
              <p className={p}>
                On the phone or at reception you will often hear <em lang="de">„Wie schreibt man das?“</em> (How do you
                write that?). Practise spelling your own name letter by letter, for example:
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
              <h2 className={h2}>Numbers (die Zahlen)</h2>
              <h3 className={h3}>0 to 20</h3>
              <p className={cn(p, "mb-3 mt-0")}>
                Tap a number to hear it. Learn these by heart. Watch out for <strong>16 sechzehn</strong> and{" "}
                <strong>17 siebzehn</strong>: they drop letters.
              </p>
              <NumberTable numbers={NUMBERS_0_TO_20} compact />

              <h3 className={h3}>The tens</h3>
              <p className={cn(p, "mb-3 mt-0")}>
                Most end in <strong>-zig</strong>. The odd ones out: <strong>30 dreißig</strong> (with ß) and{" "}
                <strong>60 sechzig</strong>, <strong>70 siebzig</strong>.
              </p>
              <NumberTable numbers={TENS_20_TO_100} compact />

              <h3 className={h3}>21 to 99: say them backwards</h3>
              <div className="rounded-xl bg-[#EFF2FE] p-4 text-[15px] text-[#191919]">
                <p>
                  German says the <strong>ones first</strong>, then <strong>und</strong>, then the tens, all in one
                  word:
                </p>
                <p className="mt-2 text-[20px] font-bold" lang="de">
                  <span className="text-[#FF633D]">ein</span>
                  <span className="text-[#8A8A84]">und</span>
                  <span className="text-[#2546E8]">zwanzig</span> = 21
                </p>
                <p className="text-[14px] text-[#686863]">“one-and-twenty”. Before und, eins becomes ein.</p>
                <p className="mt-2 text-[20px] font-bold" lang="de">
                  <span className="text-[#FF633D]">sieben</span>
                  <span className="text-[#8A8A84]">und</span>
                  <span className="text-[#2546E8]">vierzig</span> = 47
                </p>
              </div>

              <h3 className={h3}>Hundreds and thousands</h3>
              <NumberTable numbers={BIG_NUMBERS} />
              <p className={p}>
                Big numbers are one long word: 2026 = zweitausendsechsundzwanzig. Germans write a dot where English uses
                a comma: <strong>10.000</strong> = ten thousand.
              </p>

              <h3 className={h3}>Try any number</h3>
              <NumberConverter />

              <h3 className={h3}>Numbers at work</h3>
              <ul className="space-y-2.5">
                {NUMBERS_AT_WORK.map((x) => (
                  <li key={x.label} className="rounded-xl border border-[#EAEAE5] px-4 py-3">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">{x.label}</p>
                    <div className="flex items-start gap-1">
                      <p className="flex-1 text-[16px] font-semibold text-[#191919]" lang="de">
                        {x.de}
                      </p>
                      <SpeakButton text={x.de} label={`Listen: ${x.de}`} color="#2546E8" size={16} />
                    </div>
                    <p className="text-[14px] text-[#686863]">{x.en}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section id="days" className={cn(card, "scroll-mt-24")}>
              <h2 className={h2}>Days of the week (die Wochentage)</h2>
              <p className={p}>
                Six of the seven days end in <strong>-tag</strong> (day). Tap a day to hear it. All days are{" "}
                <strong>der</strong>: der Montag, der Sonntag.
              </p>
              <h3 className={h3}>Montag to Sonntag</h3>
              <WeekdayGrid days={WEEKDAYS} />

              <h3 className={h3}>Days in sentences</h3>
              <ul className="space-y-2.5">
                {DAYS_IN_USE.map((x) => (
                  <li key={x.label} className="rounded-xl border border-[#EAEAE5] px-4 py-3">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">{x.label}</p>
                    <div className="flex items-start gap-1">
                      <p className="flex-1 text-[16px] font-semibold text-[#191919]" lang="de">
                        {x.de}
                      </p>
                      <SpeakButton text={x.de} label={`Listen: ${x.de}`} color="#2546E8" size={16} />
                    </div>
                    <p className="text-[14px] text-[#686863]">{x.en}</p>
                  </li>
                ))}
              </ul>

              <h3 className={h3}>Good to know</h3>
              <ul className="space-y-2">
                {DAY_TIPS.map((tip) => (
                  <li key={tip} className="rounded-xl bg-[#FFF5EC] px-4 py-2.5 text-[15px] text-[#4A4A46]">
                    💡 {tip}
                  </li>
                ))}
              </ul>
            </section>

            <section id="months" className={cn(card, "scroll-mt-24")}>
              <h2 className={h2}>Months and seasons (die Monate und Jahreszeiten)</h2>
              <p className={p}>
                Most German months look like the English ones, but they sound different. Tap a month to hear it. All
                months are <strong>der</strong>: der Januar, der Mai.
              </p>
              <h3 className={h3}>The 12 months</h3>
              <MonthGrid months={MONTHS} />

              <h3 className={h3}>The seasons</h3>
              <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SEASONS.map((s) => (
                  <li key={s.id} className="rounded-xl px-3.5 py-3" style={{ backgroundColor: SEASON_STYLE[s.id].bg }}>
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-[16px] font-bold text-[#191919]" lang="de">
                        {SEASON_STYLE[s.id].emoji} {s.de}
                      </p>
                      <SpeakButton text={s.de} label={`Listen: ${s.de}`} color="#2546E8" size={16} rate={0.8} />
                    </div>
                    <p className="text-[13px] text-[#686863]">{s.en}</p>
                    <p className="text-[13px] font-semibold" style={{ color: SEASON_STYLE[s.id].ink }} lang="de">
                      {s.months}
                    </p>
                  </li>
                ))}
              </ul>

              <h3 className={h3}>Months in sentences</h3>
              <ul className="space-y-2.5">
                {MONTHS_IN_USE.map((x) => (
                  <li key={x.label} className="rounded-xl border border-[#EAEAE5] px-4 py-3">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">{x.label}</p>
                    <div className="flex items-start gap-1">
                      <p className="flex-1 text-[16px] font-semibold text-[#191919]" lang="de">
                        {x.de}
                      </p>
                      <SpeakButton text={x.de} label={`Listen: ${x.de}`} color="#2546E8" size={16} />
                    </div>
                    <p className="text-[14px] text-[#686863]">{x.en}</p>
                  </li>
                ))}
              </ul>

              <h3 className={h3}>Good to know</h3>
              <ul className="space-y-2">
                {MONTH_TIPS.map((tip) => (
                  <li key={tip} className="rounded-xl bg-[#FFF5EC] px-4 py-2.5 text-[15px] text-[#4A4A46]">
                    💡 {tip}
                  </li>
                ))}
              </ul>
            </section>

            <section id="quiz" className="scroll-mt-24">
              <h2 className={cn(h2, "mb-4")}>Check yourself</h2>
              <GrammarQuiz questions={BASICS_QUIZ} />
            </section>

            <Link
              href="/vocabulary/general"
              className="group flex items-center justify-between gap-4 rounded-2xl bg-[#2546E8] p-5 text-white sm:p-6"
            >
              <span>
                <span className="block text-[17px] font-bold">Next: your first 500 German words</span>
                <span className="block text-[14px] text-[#DCE3FF]">Everyday vocabulary with audio and flashcards</span>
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
