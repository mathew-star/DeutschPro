import { ProductTour, type TourProfession } from "./product-tour";

export default function HowItWorks({ professions }: { professions: TourProfession[] }) {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="lp-section">
      <div className="lp-container">
        <div className="lp-head">
          <h2 id="how-title" className="lp-h2">
            Your CEFR level, in one sitting.
          </h2>
          <p className="lp-body">
            Generic “improve your grammar” feedback is useless. You get what is blocking you, in the context of your trade.
          </p>
        </div>
        <ProductTour professions={professions} />
      </div>
    </section>
  );
}
