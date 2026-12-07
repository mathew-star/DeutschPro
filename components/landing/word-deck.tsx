"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { SpeakButton } from "@/components/public/speak-button";
import type { DeckWord } from "./constants";

/** Pick a word, hear it, then turn the card for its meaning and a sentence from work. */
export function WordDeck({ words }: { words: DeckWord[] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const word = words[index];
  const showRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);

  // Focus follows the turn; the face being left becomes inert and would drop it.
  const turn = (toBack: boolean) => {
    setFlipped(toBack);
    requestAnimationFrame(() => (toBack ? backRef : showRef).current?.focus());
  };

  const pick = (i: number) => {
    setIndex(i);
    setFlipped(false);
  };

  return (
    <div className="lp-deck">
      <ul className="lp-words" aria-label="Words">
        {words.map((w, i) => (
          <li key={`${w.de}-${i}`}>
            <button type="button" className="lp-word" aria-pressed={i === index} onClick={() => pick(i)}>
              <span lang="de">{w.de}</span>
              <span className="lp-word__trade">{w.profession}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="lp-flip" data-flipped={flipped}>
        <div className="lp-flip__inner">
          <article className="lp-app lp-face" aria-hidden={flipped} inert={flipped}>
            <div className="lp-face__top">
              <span className="lp-tag">{word.profession}</span>
            </div>
            <div>
              <h3 className="lp-face__word" lang="de">{word.de}</h3>
              {word.ipa && <p className="lp-face__ipa">/{word.ipa}/</p>}
            </div>
            <div className="lp-face__foot">
              <div className="lp-face__actions">
                <button ref={showRef} type="button" className="lp-btn lp-btn--primary" onClick={() => turn(true)}>
                  Show meaning
                </button>
                <SpeakButton text={word.de} label={`Listen to ${word.de}`} color="currentColor" size={18} className="lp-icon-btn" />
              </div>
              {word.professionSlug && (
                <Link href={`/vocabulary/${word.professionSlug}`} className="lp-link">
                  All {word.profession.toLowerCase()} words
                </Link>
              )}
            </div>
          </article>

          <article className="lp-app lp-face lp-face--back" aria-hidden={!flipped} inert={!flipped}>
            <div className="lp-face__top">
              <span className="lp-tag">English</span>
              <span className="lp-small" lang="de">{word.de}</span>
            </div>
            <div>
              <p className="lp-face__meaning">{word.en}</p>
              {(word.sentenceDe || word.sentenceEn) && (
                <div className="lp-face__sentence">
                  {word.sentenceDe && <p lang="de">{word.sentenceDe}</p>}
                  {word.sentenceEn && <p className="lp-small">{word.sentenceEn}</p>}
                </div>
              )}
            </div>
            <div className="lp-face__foot">
              <button ref={backRef} type="button" className="lp-btn lp-btn--secondary" onClick={() => turn(false)}>
                <RotateCcw size={16} aria-hidden /> Turn back
              </button>
            </div>
          </article>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{flipped ? `${word.de} means ${word.en}` : ""}</p>
    </div>
  );
}
