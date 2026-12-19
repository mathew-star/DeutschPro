import Link from "next/link";
import { WordDeck } from "./word-deck";
import { FALLBACK_WORDS, type DeckWord } from "./constants";
import { T } from "./t";

export type { DeckWord };

export default function VocabPreview({ items }: { items: DeckWord[] }) {
  const words = items.length > 0 ? items : [...FALLBACK_WORDS];

  return (
    <section id="vocabulary" aria-labelledby="vocab-title" className="lp-section lp-band">
      <div className="lp-container">
        <div className="lp-head">
          <h2 id="vocab-title" className="lp-h2">
            <T k="vocab.title" />
          </h2>
          <p className="lp-body">
            <T k="vocab.lead" />{" "}
            <Link href="/vocabulary" className="lp-link"><T k="vocab.link" /></Link>
          </p>
        </div>
        <WordDeck words={words} />
      </div>
    </section>
  );
}
