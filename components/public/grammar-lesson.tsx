"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { GrammarTopic } from "@/lib/public/grammar";
import type { GrammarLang } from "@/lib/public/grammar-ml";
import { GrammarSectionCard } from "@/components/public/grammar-blocks";
import { GrammarQuiz } from "@/components/public/grammar-quiz";
import { cn } from "@/lib/utils";

/** The learner's choice of explanation language, kept for every grammar topic. */
export const GRAMMAR_LANG_KEY = "wortschicht-grammar-lang";

function readLang(): GrammarLang {
  try {
    // A link such as /grammar/dativ?lang=ml opens in Malayalam and remembers it.
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl === "ml" || fromUrl === "en") {
      window.localStorage.setItem(GRAMMAR_LANG_KEY, fromUrl);
      return fromUrl;
    }
    return window.localStorage.getItem(GRAMMAR_LANG_KEY) === "ml" ? "ml" : "en";
  } catch {
    return "en";
  }
}

function LangSwitch({ lang, onChange }: { lang: GrammarLang; onChange: (lang: GrammarLang) => void }) {
  const options: { value: GrammarLang; label: string; htmlLang: string }[] = [
    { value: "en", label: "English", htmlLang: "en" },
    { value: "ml", label: "മലയാളം", htmlLang: "ml" },
  ];
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[13px] text-[#686863]">
        Explanation language <span lang="ml">· വിശദീകരണ ഭാഷ</span>
      </p>
      <div
        role="radiogroup"
        aria-label="Explanation language"
        className="inline-flex self-start rounded-xl bg-[#F0F0EB] p-1"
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
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * A grammar topic's explanation and quiz. When the topic has a Malayalam version, a switch
 * shows the explanations in English or Malayalam; the choice is remembered in this browser.
 */
export function GrammarLesson({
  topic,
  malayalam,
  children,
}: {
  topic: GrammarTopic;
  malayalam: GrammarTopic | null;
  /** Shown under the quiz (links to the next topic and the level test). */
  children?: ReactNode;
}) {
  const [lang, setLang] = useState<GrammarLang>("en");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after mount
    if (malayalam) setLang(readLang());
  }, [malayalam]);

  const choose = (next: GrammarLang) => {
    setLang(next);
    try {
      window.localStorage.setItem(GRAMMAR_LANG_KEY, next);
    } catch {
      // Private mode or full storage: the choice just isn't remembered.
    }
  };

  const ml = malayalam !== null && lang === "ml";
  const shown = ml ? malayalam : topic;

  return (
    <>
      <div className="px-5 sm:px-8 pt-8 sm:pt-10">
        <div className="max-w-3xl mx-auto flex flex-col gap-5">
          {malayalam ? <LangSwitch lang={ml ? "ml" : "en"} onChange={choose} /> : null}
          {shown.sections.map((s, i) => (
            <GrammarSectionCard key={i} section={s} index={i} lang={ml ? "ml" : "en"} />
          ))}
        </div>
      </div>

      <section className="px-5 sm:px-8 py-10 sm:py-12">
        <div className="max-w-3xl mx-auto">
          <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h2 lang={ml ? "ml" : undefined} className="text-[22px] font-bold tracking-[-0.025em] text-[#191919]">
              {ml ? "സ്വയം പരിശോധിക്കൂ" : "Check yourself"}
            </h2>
            <span lang={ml ? "ml" : undefined} className="text-[13px] text-[#686863]">
              {ml ? "ഓരോ ഉത്തരവും ഉടനെ ശരിയാണോ എന്ന് കാണിക്കും" : "Each answer is marked straight away"}
            </span>
          </div>

          <GrammarQuiz questions={shown.questions} lang={ml ? "ml" : "en"} />

          {children}
        </div>
      </section>
    </>
  );
}
