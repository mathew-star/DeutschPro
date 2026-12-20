"use client";

import type { ReactNode } from "react";
import type { GrammarTopic } from "@/lib/public/grammar";
import { GRAMMAR_UI } from "@/lib/public/grammar-ui";
import { useChooseSiteLang, useSiteLang } from "@/lib/public/site-lang";
import { SITE_LANGS, type SiteLang } from "@/lib/public/site-langs";
import { GrammarSectionCard } from "@/components/public/grammar-blocks";
import { GrammarQuiz } from "@/components/public/grammar-quiz";
import { cn } from "@/lib/utils";

function LangSwitch({
  lang,
  available,
  onChange,
}: {
  lang: SiteLang;
  available: SiteLang[];
  onChange: (lang: SiteLang) => void;
}) {
  const options = SITE_LANGS.filter((o) => o.value === "en" || available.includes(o.value));
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[13px] text-[#686863]">Explanation language</p>
      <div
        role="radiogroup"
        aria-label="Explanation language"
        className="inline-flex flex-wrap self-start rounded-xl bg-[#F0F0EB] p-1"
      >
        {options.map((o) => {
          const active = lang === o.value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={active}
              lang={o.htmlLang}
              onClick={() => onChange(o.value)}
              className={cn(
                "min-h-10 rounded-lg px-4 text-[14px] font-semibold transition-colors",
                active
                  ? "bg-white text-[#2546E8] shadow-[0_1px_2px_rgba(25,25,25,0.08)]"
                  : "text-[#4A4A46] hover:text-[#191919]",
              )}
            >
              {o.value === "bs" ? "Bosanski" : o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * A grammar topic's explanation and quiz. When the topic has translations, a switch shows the
 * explanations in English or another language. The choice is the site language, so it is
 * remembered in this browser and shared with the header picker.
 */
export function GrammarLesson({
  topic,
  translations,
  children,
}: {
  topic: GrammarTopic;
  translations: Partial<Record<SiteLang, GrammarTopic>>;
  /** Shown under the quiz (links to the next topic and the level test). */
  children?: ReactNode;
}) {
  const siteLang = useSiteLang();
  const choose = useChooseSiteLang();
  const available = Object.keys(translations) as SiteLang[];
  const lang: SiteLang = siteLang !== "en" && translations[siteLang] ? siteLang : "en";
  const shown = lang === "en" ? topic : translations[lang]!;
  const ui = GRAMMAR_UI[lang];
  const htmlLang = lang === "en" ? undefined : lang;

  return (
    <>
      <div className="px-5 sm:px-8 pt-8 sm:pt-10">
        <div className="max-w-3xl mx-auto flex flex-col gap-5">
          {available.length > 0 ? <LangSwitch lang={lang} available={available} onChange={choose} /> : null}
          {shown.sections.map((s, i) => (
            <GrammarSectionCard key={i} section={s} index={i} lang={lang} />
          ))}
        </div>
      </div>

      <section className="px-5 sm:px-8 py-10 sm:py-12">
        <div className="max-w-3xl mx-auto">
          <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h2 lang={htmlLang} className="text-[22px] font-bold tracking-[-0.025em] text-[#191919]">
              {ui.checkYourself}
            </h2>
            <span lang={htmlLang} className="text-[13px] text-[#686863]">
              {ui.markedStraightAway}
            </span>
          </div>

          <GrammarQuiz questions={shown.questions} lang={lang} />

          {children}
        </div>
      </section>
    </>
  );
}
