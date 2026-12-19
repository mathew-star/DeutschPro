import Link from "next/link";
import { FOOTER_COLUMNS } from "@/components/site/site-footer";
import { LandingBrand } from "./landing-header";
import { FooterSectionsSync } from "./footer-sections-sync";
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/public/contact";
import { IMPRESSUM_PATH, PRIVACY_PATH } from "@/lib/public/legal";
import { T } from "./t";
import { Tx, TxAny } from "@/components/site/tx";

/**
 * On phones the link columns are collapsed sections (the tab bar already
 * covers navigation), so the footer is a few tappable rows instead of a wall
 * of small links. From 52rem up CSS shows every section open. The links stay
 * in the HTML either way, for crawlers and find-in-page.
 */
export function LandingFooter() {
  return (
    <footer className="lp-footer">
      <div className="lp-container">
        <div className="lp-footer__grid">
          <div className="lp-footer__about">
            <LandingBrand />
            <p><T k="footer.tagline" /></p>
          </div>
          <nav aria-label="Footer" className="lp-footer__nav">
            {FOOTER_COLUMNS.map((col) => (
              <details key={col.heading} className="lp-footer__section">
                <summary className="lp-footer__title"><TxAny en={col.heading} /></summary>
                <ul className="lp-footer__links">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}><TxAny en={link.label} /></Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </nav>
          <div className="lp-footer__contact-col">
            <p className="lp-footer__title"><T k="footer.contact" /></p>
            <ul className="lp-footer__links lp-footer__contact">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Instagram @{INSTAGRAM_HANDLE}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="lp-footer__base">
          <span>© {new Date().getFullYear()} WortSchicht</span>
          <span><T k="footer.free" /></span>
          <span className="lp-footer__legal">
            <Link href={IMPRESSUM_PATH}>Impressum</Link>
            <span aria-hidden>·</span>
            <Link href={PRIVACY_PATH}><Tx en="Privacy" /></Link>
          </span>
        </div>
      </div>
      <FooterSectionsSync />
    </footer>
  );
}
