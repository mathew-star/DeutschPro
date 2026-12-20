import { ProfessionFinder, type TradeRow } from "./trade-index";
import { T } from "./t";

export type { TradeRow };

export default function ProfessionsSection({ items, generalWordCount }: { items: TradeRow[]; generalWordCount: number }) {
  return (
    <section id="professions" aria-labelledby="professions-title" className="lp-section">
      <div className="lp-container">
        <div className="lp-head">
          <h2 id="professions-title" className="lp-h2">
            {items.length > 0 ? <T k="prof.title" n={items.length} /> : <T k="prof.titleEmpty" />}
          </h2>
          <p className="lp-body">
            <T k="prof.lead" />
          </p>
        </div>
        <ProfessionFinder items={items} generalWordCount={generalWordCount} />
      </div>
    </section>
  );
}
