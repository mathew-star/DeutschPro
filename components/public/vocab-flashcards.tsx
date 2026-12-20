"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, RotateCcw, Shuffle, X } from "lucide-react";
import { t } from "@/lib/design/tokens";
import type { PublicVocabItem } from "@/lib/public/content";
import {
  BOX_INTERVAL_DAYS,
  buildDeck,
  grade,
  loadReviewStates,
  saveReviewStates,
  summarize,
  type ReviewStates,
} from "@/lib/public/review-schedule";
import { SpeakButton } from "@/components/public/speak-button";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase } from "@/lib/public/phrases";

interface FlashcardsProps {
  items: PublicVocabItem[];
  accent: string;
  /** Storage scope for review progress, e.g. the profession slug. */
  scope: string;
  limit?: number;
}

function Flashcard({
  item,
  accent,
  result,
  nextBox,
  onGrade,
}: {
  item: PublicVocabItem;
  accent: string;
  result: boolean | undefined;
  nextBox: number | undefined;
  onGrade: (knew: boolean) => void;
}) {
  const lang = useSiteLang();
  const [flipped, setFlipped] = useState(false);
  const days = BOX_INTERVAL_DAYS[nextBox ?? 1];

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="relative">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="relative block w-full text-left cursor-pointer"
          style={{ perspective: "1000px" }}
          aria-label={phrase("Flip card for {word}", lang, { word: item.wordDe })}
          aria-pressed={flipped}
        >
          <div
            className="relative w-full transition-transform duration-200 motion-reduce:transition-none"
            style={{
              transformStyle: "preserve-3d",
              transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
            }}
          >
            {/* Front — German */}
            <div
              className="flex min-h-[220px] flex-col justify-between rounded-xl p-5"
              style={{
                backfaceVisibility: "hidden",
                background: t.inkRaised,
                border: `1px solid ${accent}30`,
              }}
            >
              <span className="text-[12px] font-medium" style={{ color: t.paperRaised }}>
                {phrase("tap to flip", lang)}
              </span>
              <div>
                <span
                  className="block break-words text-[22px] font-semibold mb-1.5"
                  style={{ color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}
                >
                  {item.wordDe}
                </span>
                {item.pronunciationIpa ? (
                  <span className="font-mono-tag text-[11px]" style={{ color: t.paperRaised }}>
                    /{item.pronunciationIpa}/
                  </span>
                ) : null}
              </div>
            </div>

            {/* Back — English */}
            <div
              className="absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-xl p-5"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                background: t.paperRaised,
                border: `1px solid ${t.line}`,
              }}
            >
              <span className="text-[12px] font-medium" style={{ color: t.ink, opacity: 0.7 }}>
                English
              </span>
              <div>
                <span
                  className="block break-words font-bold text-[22px] mb-2"
                  style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
                >
                  {item.wordEn}
                </span>
                {item.sentenceDe ? (
                  <span className="block text-[16px] leading-relaxed" style={{ color: t.ink, opacity: 0.8 }}>
                    {item.sentenceDe}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        </button>
        {/* Outside the flip button: a button may not contain another button. */}
        <SpeakButton
          text={flipped && item.sentenceDe ? item.sentenceDe : item.wordDe}
          label={
            flipped && item.sentenceDe
              ? phrase("Listen to the example for {word}", lang, { word: item.wordDe })
              : phrase("Listen to {word}", lang, { word: item.wordDe })
          }
          color={flipped ? t.ink : t.fog}
          rate={flipped ? 0.9 : 0.8}
          className="absolute top-2.5 right-2.5 z-10"
        />
      </div>

      <div className="flex min-h-[34px] items-center gap-2">
        {result === undefined ? (
          flipped ? (
            <>
              <button
                type="button"
                onClick={() => onGrade(false)}
                className="flex-1 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl py-2 text-[14px] font-semibold"
                style={{ color: t.prose, border: `1px solid ${t.lineOnInk}` }}
              >
                <X size={13} aria-hidden /> {phrase("Again", lang)}
              </button>
              <button
                type="button"
                onClick={() => onGrade(true)}
                className="flex-1 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl py-2 text-[14px] font-semibold"
                style={{ background: t.moss, color: t.prose }}
              >
                <Check size={13} aria-hidden /> {phrase("Knew it", lang)}
              </button>
            </>
          ) : (
            <span className="text-[13px]" style={{ color: t.paperRaised }}>
              {phrase("Flip, then rate yourself", lang)}
            </span>
          )
        ) : (
          <span
            className="text-[13px]"
            style={{ color: t.paperRaised }}
            role="status"
          >
            {result
              ? phrase(days === 1 ? "Next review in {n} day" : "Next review in {n} days", lang, { n: days })
              : phrase("Coming back in the next set", lang)}
          </span>
        )}
      </div>
    </div>
  );
}

/** Wall clock, read only in effects and event handlers. */
const clock = () => Date.now();

/** Fisher–Yates; `Array.sort` with a random comparator is biased. */
function shuffled<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function VocabFlashcards({ items, accent, scope, limit = 10 }: FlashcardsProps) {
  // Start in the curated (admin) order so server HTML and hydration match;
  // saved progress is applied after mount.
  const lang = useSiteLang();
  const [cards, setCards] = useState(() => items.slice(0, limit));
  const [states, setStates] = useState<ReviewStates>({});
  const [graded, setGraded] = useState<Record<string, boolean>>({});
  const [round, setRound] = useState(0);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const saved = loadReviewStates(scope);
    const ts = clock();
    /* eslint-disable react-hooks/set-state-in-effect -- localStorage is only readable after mount */
    setStates(saved);
    setCards(buildDeck(items, saved, ts, limit));
    setNow(ts);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [items, scope, limit]);

  const ids = useMemo(() => items.map((i) => i.id), [items]);
  const stats = now === null ? null : summarize(ids, states, now);

  if (items.length === 0) return null;

  const onGrade = (id: string, knew: boolean) => {
    const ts = clock();
    const next = { ...states, [id]: grade(states[id], knew, ts) };
    setStates(next);
    setGraded((g) => ({ ...g, [id]: knew }));
    setNow(ts);
    saveReviewStates(scope, next);
  };

  const startRound = (deck: PublicVocabItem[]) => {
    setCards(deck);
    setGraded({});
    setRound((r) => r + 1);
    setNow(clock());
  };

  const allGraded = cards.length > 0 && cards.every((c) => graded[c.id] !== undefined);
  const caughtUp = now !== null && cards.length === 0;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <p className="text-[14px]" style={{ color: t.paperRaised }} aria-live="polite">
          {stats
            ? phrase("{learned} learned · {due} due · {new} new", lang, {
                learned: stats.learned,
                due: stats.due,
                new: stats.total - stats.seen,
              })
            : phrase(cards.length === 1 ? "{n} card · tap to flip" : "{n} cards · tap to flip", lang, { n: cards.length })}
        </p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => startRound(buildDeck(items, states, clock(), limit))}
            className="flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-[14px] font-semibold"
            style={{ color: t.signalOnInk }}
          >
            <RotateCcw size={13} aria-hidden />
            {phrase("Next set", lang)}
          </button>
          <button
            type="button"
            onClick={() => startRound(shuffled(items).slice(0, limit))}
            className="flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-[14px] font-semibold"
            style={{ color: t.paperRaised }}
          >
            <Shuffle size={13} aria-hidden />
            {phrase("Shuffle", lang)}
          </button>
        </div>
      </div>

      {caughtUp ? (
        <div className="py-12 text-center" style={{ border: `1px dashed ${t.lineOnInk}` }}>
          <p className="text-[15px] font-semibold" style={{ color: t.prose }}>
            {phrase("All caught up: no words are due right now.", lang)}
          </p>
          <p className="mt-2 text-[13px]" style={{ color: t.paperRaised }}>
            {phrase("Come back tomorrow, or press Shuffle to practise any words.", lang)}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((item) => (
            <Flashcard
              key={`${round}-${item.id}`}
              item={item}
              accent={accent}
              result={graded[item.id]}
              nextBox={states[item.id]?.box}
              onGrade={(knew) => onGrade(item.id, knew)}
            />
          ))}
        </div>
      )}

      {allGraded ? (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => startRound(buildDeck(items, states, clock(), limit))}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold"
            style={{ background: t.signal, color: t.prose }}
          >
            <RotateCcw size={14} aria-hidden />
            {phrase("Set done: next {n} cards", lang, { n: limit })}
          </button>
        </div>
      ) : null}

      <p className="mt-6 text-[14px]" style={{ color: t.paperRaised }}>
        {phrase("Progress is saved on this device. Words you know come back after 1, 3, 7, 14 and 30 days.", lang)}
      </p>
    </div>
  );
}
