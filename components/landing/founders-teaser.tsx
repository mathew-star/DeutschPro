import Link from "next/link";
import { ABOUT_PATH } from "@/lib/public/about";
import { ContactCard, FounderNote } from "@/components/landing/founder-note";

/**
 * Homepage section introducing the founders: their note on why the product
 * exists, signed by both, plus a direct line for requests and corrections.
 */
export default function FoundersTeaser() {
  return (
    <section id="about" aria-labelledby="about-title" className="lp-section lp-section--sunk">
      <div className="lp-container">
        <div className="lp-head">
          <h2 id="about-title" className="lp-h2">Built by two people, free for everyone.</h2>
          <p className="lp-body">
            WortSchicht is free German practice for people who came to Germany to work.{" "}
            <Link href={ABOUT_PATH} className="lp-link">Read our story</Link>
          </p>
        </div>

        <div className="lp-founders">
          <FounderNote />
          <ContactCard more={{ href: ABOUT_PATH, label: "Everything you can practise" }} />
        </div>
      </div>
    </section>
  );
}
