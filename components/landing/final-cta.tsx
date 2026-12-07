import Link from "next/link";

export default function FinalCTA({ wordCount, professionCount }: { wordCount: number; professionCount: number }) {
  return (
    <section aria-labelledby="close-title" className="lp-section lp-close">
      <div className="lp-container">
        <div className="lp-on-sign lp-close__panel">
          <div className="lp-close__copy">
            <h2 id="close-title" className="lp-h2">Your CEFR level, in the next five minutes.</h2>
            <p className="lp-body">Free, anonymous and no account. Your result gets its own link to keep or share.</p>
            <div className="lp-actions">
              <Link href="/test" className="lp-btn lp-btn--primary">Test my German level</Link>
              <Link href="/vocabulary" className="lp-btn lp-btn--secondary">Browse the vocabulary</Link>
            </div>
          </div>
          {wordCount > 0 && (
            <div className="lp-figure">
              <span className="lp-figure__num lp-num">{wordCount.toLocaleString("en-US")}</span>
              <p className="lp-figure__label">German words, sorted by trade</p>
              <p className="lp-small">
                {professionCount > 0 ? `Across ${professionCount} professions and everyday German.` : "Everyday German."} Counted live from the library.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
