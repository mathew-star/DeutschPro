import Link from "next/link";
import { T } from "./t";

export default function FinalCTA({ wordCount, professionCount }: { wordCount: number; professionCount: number }) {
  return (
    <section aria-labelledby="close-title" className="lp-section lp-close">
      <div className="lp-container">
        <div className="lp-on-sign lp-close__panel">
          <div className="lp-close__copy">
            <h2 id="close-title" className="lp-h2"><T k="close.title" /></h2>
            <p className="lp-body"><T k="close.lead" /></p>
            <div className="lp-actions">
              <Link href="/test" className="lp-btn lp-btn--primary"><T k="close.test" /></Link>
              <Link href="/vocabulary" className="lp-btn lp-btn--secondary"><T k="close.vocab" /></Link>
            </div>
          </div>
          {wordCount > 0 && (
            <div className="lp-figure">
              <span className="lp-figure__num lp-num">{wordCount.toLocaleString("en-US")}</span>
              <p className="lp-figure__label"><T k="close.figure" /></p>
              <p className="lp-small">
                {professionCount > 0 ? <T k="close.across" n={professionCount} /> : <T k="close.everyday" />}{" "}
                <T k="close.counted" />
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
