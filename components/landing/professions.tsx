import { ProfessionFinder, type TradeRow } from "./trade-index";

export type { TradeRow };

export default function ProfessionsSection({ items, generalWordCount }: { items: TradeRow[]; generalWordCount: number }) {
  return (
    <section id="professions" aria-labelledby="professions-title" className="lp-section">
      <div className="lp-container">
        <div className="lp-head">
          <h2 id="professions-title" className="lp-h2">
            {items.length > 0 ? `${items.length} professions. A test and a word list for each.` : "Your trade. Your German."}
          </h2>
          <p className="lp-body">
            Pick yours to start its test, or open its word list. Questions use the words of an actual shift.
          </p>
        </div>
        <ProfessionFinder items={items} generalWordCount={generalWordCount} />
      </div>
    </section>
  );
}
