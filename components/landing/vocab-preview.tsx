import Link from "next/link";
import { WordDeck } from "./word-deck";
import { FALLBACK_WORDS, type DeckWord } from "./constants";

export type { DeckWord };

export default function VocabPreview({ items }: { items: DeckWord[] }) {
  const words = items.length > 0 ? items : [...FALLBACK_WORDS];

  return (
    <section id="vocabulary" aria-labelledby="vocab-title" className="lp-section lp-band">
      <div className="lp-container">
        <div className="lp-head">
          <h2 id="vocab-title" className="lp-h2">
            Words from the shift. Tap to flip.
          </h2>
          <p className="lp-body">
            Every word list is free, with pronunciation and a sentence from real work.{" "}
            <Link href="/vocabulary" className="lp-link">Open the vocabulary library</Link>
          </p>
        </div>
        <WordDeck words={words} />
      </div>
    </section>
  );
}
