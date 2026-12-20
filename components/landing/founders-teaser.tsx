import Link from "next/link";
import { ABOUT_PATH } from "@/lib/public/about";
import { ContactCard, FounderNote } from "@/components/landing/founder-note";
import { T } from "./t";
import { Tx } from "@/components/site/tx";

/**
 * Homepage section introducing the founders: their note on why the product
 * exists, signed by both, plus a direct line for requests and corrections.
 */
export default function FoundersTeaser() {
  return (
    <section id="about" aria-labelledby="about-title" className="lp-section lp-section--sunk">
      <div className="lp-container">
        <div className="lp-head">
          <h2 id="about-title" className="lp-h2"><T k="about.title" /></h2>
          <p className="lp-body">
            <T k="about.lead" />{" "}
            <Link href={ABOUT_PATH} className="lp-link"><T k="about.link" /></Link>
          </p>
        </div>

        <div className="lp-founders">
          <FounderNote />
          <ContactCard more={{ href: ABOUT_PATH, label: <Tx en="Everything you can practise" /> }} />
        </div>
      </div>
    </section>
  );
}
