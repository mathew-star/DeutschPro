import { ProductTour, type TourProfession } from "./product-tour";
import { T } from "./t";

export default function HowItWorks({ professions }: { professions: TourProfession[] }) {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="lp-section">
      <div className="lp-container">
        <div className="lp-head">
          <h2 id="how-title" className="lp-h2">
            <T k="how.title" />
          </h2>
          <p className="lp-body">
            <T k="how.lead" />
          </p>
        </div>
        <ProductTour professions={professions} />
      </div>
    </section>
  );
}
