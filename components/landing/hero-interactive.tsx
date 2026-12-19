"use client";

import { useState } from "react";
import Link from "next/link";
import { DropdownMenu } from "radix-ui";
import { ArrowRight, Check, ChevronDown, Flame, Globe, HeartPulse, Wrench, Zap, type LucideIcon } from "lucide-react";
import { SpeakButton } from "@/components/public/speak-button";
import { TrialQuestionCard } from "./trial-question";
import { TRIAL_QUESTIONS, type DeckWord } from "./constants";
import { HERO_COPY } from "./hero-copy";
import { homeText } from "./home-text";
import { useSiteLang } from "@/lib/public/site-lang";
import { SITE_LANGS } from "@/lib/public/site-langs";

const FACTS = ["Free", "No sign-up", "About 5 minutes"] as const;

/** Job title as the headline says it, with its article. */
const AS_A: Record<string, string> = {
  nurse: "a nurse",
  electrician: "an electrician",
  "automotive-technician": "a mechanic",
};

const TRADE_ICON: Record<string, LucideIcon> = {
  nurse: HeartPulse,
  electrician: Zap,
  "automotive-technician": Wrench,
};

interface HeroInteractiveProps {
  /** One word per trial question, same order as TRIAL_QUESTIONS. */
  words: readonly DeckWord[];
  professionCount: number;
}

/** The headline names a job; changing it re-sets the question, the word and the action below. */
export function HeroInteractive({ words, professionCount }: HeroInteractiveProps) {
  const [index, setIndex] = useState(0);
  // The menu portals into the hero, not into the h1, so it stays inside the landing theme.
  const [menuHost, setMenuHost] = useState<HTMLDivElement | null>(null);
  const question = TRIAL_QUESTIONS[index];
  const word = words[index];
  const TradeIcon = TRADE_ICON[question.slug] ?? HeartPulse;
  const job = AS_A[question.slug] ?? `a ${question.trade.toLowerCase()}`;
  const [article, ...rest] = job.split(" ");
  const next = () => setIndex((i) => (i + 1) % TRIAL_QUESTIONS.length);
  const siteLang = useSiteLang();
  const copy = siteLang === "en" ? null : HERO_COPY[siteLang];
  const htmlLang = copy ? siteLang : undefined;
  const jobWord = copy ? (copy.jobs[question.slug] ?? question.trade) : rest.join(" ");

  return (
    <div className="lp-container lp-hero__grid" ref={setMenuHost}>
      <div className="lp-hero__copy">
        {copy ? (
          <Link href={copy.badgeHref} className="lp-announce">
            <span className="lp-announce__tag" lang={htmlLang}>{homeText("new", siteLang)}</span>
            <span lang={htmlLang}>{copy.badge}</span>
            <ArrowRight size={14} aria-hidden />
          </Link>
        ) : (
          <nav className="lp-langchoose" aria-labelledby="hero-langchoose">
            <span id="hero-langchoose" className="lp-langchoose__label">
              <Globe size={16} aria-hidden /> Choose your language
            </span>
            <span className="lp-langchoose__list">
              {SITE_LANGS.filter((l) => l.value !== "en").map((l) => (
                <Link key={l.value} href={`/${l.value}`} lang={l.htmlLang} hrefLang={l.htmlLang} className="lp-langchoose__link">
                  {l.label}
                </Link>
              ))}
            </span>
          </nav>
        )}
        <h1 id="hero-title" className="lp-display" lang={htmlLang}>
          {copy ? copy.before : <>German for your first shift as {article} </>}
          <DropdownMenu.Root>
            <DropdownMenu.Trigger className="lp-jobpick" aria-label={`${rest.join(" ")}, change profession`}>
              <span key={question.slug} className="lp-jobpick__word">{jobWord}</span>
              <ChevronDown className="lp-jobpick__caret" aria-hidden />
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal container={menuHost}>
              <DropdownMenu.Content className="lp-menu" align="start" sideOffset={10}>
                <DropdownMenu.RadioGroup value={question.slug} onValueChange={(slug) => setIndex(TRIAL_QUESTIONS.findIndex((q) => q.slug === slug))}>
                  {TRIAL_QUESTIONS.map((q) => (
                    <DropdownMenu.RadioItem key={q.slug} value={q.slug} className="lp-menu__item">
                      {copy ? (copy.jobs[q.slug] ?? q.trade) : q.trade}
                      <DropdownMenu.ItemIndicator className="lp-menu__check"><Check size={16} aria-hidden /></DropdownMenu.ItemIndicator>
                    </DropdownMenu.RadioItem>
                  ))}
                </DropdownMenu.RadioGroup>
                <DropdownMenu.Separator className="lp-menu__sep" />
                <DropdownMenu.Item asChild className="lp-menu__item lp-menu__item--more">
                  <Link href="#professions">
                    {copy && professionCount > 0
                      ? copy.allProfessions(professionCount)
                      : professionCount > 0
                        ? `All ${professionCount} professions`
                        : "All professions"}
                  </Link>
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
          {copy?.after}
        </h1>
        <p className="lp-lead" lang={htmlLang}>
          {copy ? copy.lead : "Test your level and learn the words your workplace uses, before you start."}
        </p>
        <div className="lp-actions">
          <Link href={`/test/${question.slug}`} id="hero-cta-primary" className="lp-btn lp-btn--primary lp-btn--lg">
            {copy ? copy.primary(jobWord) : `Take the ${question.trade.toLowerCase()} test`}
          </Link>
          <Link href="/test/general" id="hero-cta-secondary" className="lp-btn lp-btn--secondary lp-btn--lg">
            {copy ? copy.secondary : "General German test"}
          </Link>
        </div>
        <ul className="lp-facts" aria-label="About the test" lang={htmlLang}>
          {(copy ? copy.facts : FACTS).map((fact) => (
            <li key={fact}><Check size={16} strokeWidth={2.5} aria-hidden />{fact}</li>
          ))}
        </ul>
        <Link href="/today" className="lp-today-card">
          <span className="lp-today-card__icon" aria-hidden="true"><Flame size={20} /></span>
          <span className="lp-today-card__text" lang={htmlLang}>
            <strong>{copy ? copy.todayTitle : "Today\u2019s 5-minute German"}</strong>
            <span>{copy ? copy.todayText : "New words and questions every day. Keep your streak going."}</span>
          </span>
          <ArrowRight size={18} className="lp-today-card__go" aria-hidden />
        </Link>
      </div>

      <div className="lp-bento" role="region" aria-label={`Sample from the ${question.trade.toLowerCase()} test`}>
        <div className="lp-app lp-bento__question" key={`q-${question.slug}`}>
          <div className="lp-qhead">
            <span className="lp-qhead__icon" aria-hidden="true"><TradeIcon size={22} /></span>
            <span className="lp-qhead__name">
              <strong lang="de">{question.tradeDe}</strong>
              <span lang={htmlLang}>{homeText("tour.question", siteLang)}</span>
            </span>
            <span className="lp-tag" lang={htmlLang}>{homeText("card.level", siteLang, question.level)}</span>
          </div>
          <TrialQuestionCard question={question} onNext={next} lang={siteLang} job={copy ? jobWord : question.trade.toLowerCase()} />
        </div>

        {word && (
          <div className="lp-app lp-bento__word" key={`w-${question.slug}`}>
            <div className="lp-wordchip__text">
              <span className="lp-small" lang={htmlLang}>{homeText("card.word", siteLang)}</span>
              <span className="lp-wordchip__de" lang="de">{word.de}</span>
              <span className="lp-wordchip__en">{word.en}</span>
            </div>
            <SpeakButton text={word.de} label={`Listen to ${word.de}`} color="currentColor" size={18} className="lp-icon-btn" />
          </div>
        )}

        <div className="lp-bento__result" aria-hidden="true">
          <span className="lp-bento__grade">B1</span>
          <span className="lp-bento__resulttext" lang={htmlLang}>
            <strong>{homeText("card.estimated", siteLang)}</strong>
            <span>{homeText("card.example", siteLang)}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
