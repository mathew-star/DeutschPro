"use client";

import { useState, useSyncExternalStore } from "react";
import { Volume2 } from "lucide-react";
import { SpeakButton } from "@/components/public/speak-button";
import {
  MAX_NUMBER,
  germanNumber,
  SEASON_STYLE,
  type AlphabetLetter,
  type Month,
  type Weekday,
} from "@/lib/public/basics";
import { canSpeak, speakGerman } from "@/lib/public/speech";
import { cn } from "@/lib/utils";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import type { SiteLang } from "@/lib/public/site-langs";
import { monthName as localMonth, weekdayName } from "@/lib/public/date-names";

function monthName(i: number, en: string, lang: SiteLang): string {
  return lang === "en" ? en : localMonth(i, lang);
}
function dayName(i: number, en: string, lang: SiteLang): string {
  return lang === "en" ? en : weekdayName(i, lang);
}

const BLUE = "#2546E8";
const subscribe = () => () => {};

/** Letter tiles: tap one to hear the letter, then its example word. */
export function AlphabetGrid({ letters }: { letters: readonly AlphabetLetter[] }) {
  const supported = useSyncExternalStore(subscribe, canSpeak, () => false);
  const [active, setActive] = useState<string | null>(null);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  const play = (a: AlphabetLetter) => {
    setActive(a.letter);
    speakGerman(`${a.say}. ${a.example}.`, 0.75);
  };

  return (
    <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {letters.map((a) => (
        <li key={a.letter}>
          <button
            type="button"
            onClick={() => play(a)}
            disabled={!supported}
            aria-label={tx("Listen to {letter}, as in {word}", { letter: a.letter, word: a.example })}
            className={cn(
              "flex h-full w-full flex-col items-start rounded-2xl border p-3.5 text-left transition-colors disabled:cursor-default",
              active === a.letter
                ? "border-[#2546E8] bg-[#EFF2FE]"
                : a.special
                  ? "border-[#FFD9CC] bg-[#FFF5F1] hover:border-[#FF633D]"
                  : "border-[#EAEAE5] bg-white hover:border-[#D6D6CF] hover:bg-[#FCFCFA]",
            )}
          >
            <span className="flex w-full items-center justify-between">
              <span className="text-[34px] font-bold leading-none tracking-[-0.02em] text-[#191919]">
                {a.letter}
                {a.letter.toLowerCase() !== a.letter ? (
                  <span className="ml-1 text-[22px] font-semibold text-[#8A8A84]">{a.letter.toLowerCase()}</span>
                ) : null}
              </span>
              {supported ? <Volume2 size={16} className="text-[#2546E8]" aria-hidden /> : null}
            </span>
            <span className="mt-1.5 text-[13px] font-semibold text-[#2546E8]">“{a.sound}”</span>
            <span className="mt-1 text-[14px] text-[#191919]" lang="de">
              {a.example}
            </span>
            <span className="text-[12px] text-[#686863]">{a.exampleEn}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** Small table of numbers with their words and audio. Compact: stacked tiles, tap to play. */
export function NumberTable({ numbers, compact = false }: { numbers: readonly number[]; compact?: boolean }) {
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  if (compact) {
    return (
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {numbers.map((n) => {
          const word = germanNumber(n);
          return (
            <li key={n}>
              <button
                type="button"
                onClick={() => speakGerman(word, 0.8)}
                aria-label={phrase("Listen to {n}, {word}", lang, { n, word })}
                className="flex h-full w-full flex-col items-center rounded-xl border border-[#EAEAE5] bg-white px-1.5 py-2.5 text-center transition-colors hover:border-[#2546E8] hover:bg-[#F7F8FE]"
              >
                <span className="text-[22px] font-bold leading-none tabular-nums text-[#2546E8]">{n}</span>
                <span className="mt-1.5 text-[14px] leading-tight text-[#191919] [overflow-wrap:anywhere]" lang="de">
                  {word}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    );
  }
  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {numbers.map((n) => {
        const word = germanNumber(n);
        return (
          <li key={n} className="flex items-center gap-3 rounded-xl border border-[#EAEAE5] bg-white px-3.5 py-2">
            <span className="w-16 shrink-0 text-right text-[20px] font-bold tabular-nums text-[#2546E8]">
              {n.toLocaleString("de-DE")}
            </span>
            <span className="min-w-0 flex-1 text-[16px] text-[#191919] [overflow-wrap:anywhere]" lang="de">
              {word}
            </span>
            <SpeakButton text={word} label={tx("Listen to {word}", { word: String(n) })} color={BLUE} size={16} rate={0.8} />
          </li>
        );
      })}
    </ul>
  );
}

/** Type any number and see and hear it in German. */
export function NumberConverter() {
  const [value, setValue] = useState("47");
  const n = Number(value);
  const valid = value.trim() !== "" && Number.isInteger(n) && n >= 0 && n <= MAX_NUMBER;
  const word = valid ? germanNumber(n) : "";
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  return (
    <div className="rounded-2xl border border-[#DCE3FC] bg-[#F7F8FE] p-5 sm:p-6" lang={lang === "en" ? undefined : lang}>
      <label htmlFor="num" className="text-[15px] font-semibold text-[#191919]">
        {tx("Type any number (0 to {max})", { max: MAX_NUMBER.toLocaleString(lang === "en" ? "en-GB" : lang) })}
      </label>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <input
          id="num"
          inputMode="numeric"
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/[^\d]/g, "").slice(0, 6))}
          className="h-12 w-36 rounded-xl border border-[#D6D6CF] bg-white px-4 text-[20px] font-bold tabular-nums text-[#191919] focus:border-[#2546E8] focus:outline-none"
        />
        <button
          type="button"
          onClick={() => word && speakGerman(word, 0.8)}
          disabled={!word}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#2546E8] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#1C3AD2] disabled:opacity-50"
        >
          <Volume2 size={16} aria-hidden /> {tx("Listen")}
        </button>
      </div>
      <p
        className="mt-4 min-h-8 text-[24px] font-bold text-[#191919] [overflow-wrap:anywhere]"
        lang="de"
        aria-live="polite"
      >
        {word || (
          <span className="text-[15px] font-normal text-[#686863]" lang={lang === "en" ? undefined : lang}>
            {tx("Type a number to see it in German.")}
          </span>
        )}
      </p>
    </div>
  );
}

/** The 12 months as tiles, tinted by season: tap one to hear it. */
export function MonthGrid({ months }: { months: readonly Month[] }) {
  const supported = useSyncExternalStore(subscribe, canSpeak, () => false);
  const [active, setActive] = useState<string | null>(null);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  return (
    <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {months.map((m, i) => {
        const style = SEASON_STYLE[m.season];
        return (
          <li key={m.de}>
            <button
              type="button"
              onClick={() => {
                setActive(m.de);
                speakGerman(`der ${m.de}`, 0.8);
              }}
              disabled={!supported}
              aria-label={tx("Listen to {word}, {meaning}", { word: m.de, meaning: monthName(i, m.en, lang) })}
              style={{ backgroundColor: style.bg }}
              className={cn(
                "flex h-full w-full flex-col items-start rounded-2xl border p-3.5 text-left transition-colors disabled:cursor-default",
                active === m.de ? "border-[#2546E8]" : "border-transparent hover:border-[#D6D6CF]",
              )}
            >
              <span
                className="flex w-full items-center justify-between text-[12px] font-bold tabular-nums"
                style={{ color: style.ink }}
              >
                <span>
                  {String(i + 1).padStart(2, "0")} · {style.emoji}
                </span>
                {supported ? <Volume2 size={16} className="text-[#2546E8]" aria-hidden /> : null}
              </span>
              <span className="mt-1 text-[22px] font-bold leading-tight tracking-[-0.02em] text-[#191919]" lang="de">
                {m.de}
              </span>
              <span className="mt-0.5 text-[13px] font-semibold text-[#2546E8]">“{m.sound}”</span>
              <span className="text-[13px] text-[#686863]" lang={lang === "en" ? undefined : lang}>
                {monthName(i, m.en, lang)}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

/** The 7 days as tiles, weekend highlighted: tap one to hear it. */
export function WeekdayGrid({ days }: { days: readonly Weekday[] }) {
  const supported = useSyncExternalStore(subscribe, canSpeak, () => false);
  const [active, setActive] = useState<string | null>(null);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  return (
    <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      {days.map((d, i) => (
        <li key={d.de}>
          <button
            type="button"
            onClick={() => {
              setActive(d.de);
              speakGerman(`der ${d.de}`, 0.8);
            }}
            disabled={!supported}
            aria-label={tx("Listen to {word}, {meaning}", { word: d.de, meaning: dayName(i, d.en, lang) })}
            className={cn(
              "flex h-full w-full flex-col items-start rounded-2xl border p-3.5 text-left transition-colors disabled:cursor-default",
              active === d.de
                ? "border-[#2546E8] bg-[#EFF2FE]"
                : d.weekend
                  ? "border-[#FFD9CC] bg-[#FFF5F1] hover:border-[#FF633D]"
                  : "border-[#EAEAE5] bg-white hover:border-[#D6D6CF] hover:bg-[#FCFCFA]",
            )}
          >
            <span className="flex w-full items-center justify-between">
              <span
                className={cn(
                  "rounded-md px-1.5 py-0.5 text-[12px] font-bold",
                  d.weekend ? "bg-[#FF633D] text-white" : "bg-[#EFF2FE] text-[#2546E8]",
                )}
              >
                {d.short}
              </span>
              {supported ? <Volume2 size={16} className="text-[#2546E8]" aria-hidden /> : null}
            </span>
            <span className="mt-1.5 text-[20px] font-bold leading-tight tracking-[-0.02em] text-[#191919]" lang="de">
              {d.de}
            </span>
            <span className="mt-0.5 text-[13px] font-semibold text-[#2546E8]">“{d.sound}”</span>
            <span className="text-[13px] text-[#686863]" lang={lang === "en" ? undefined : lang}>
              {dayName(i, d.en, lang)}
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}
