import Link from "next/link";
import { FOOTER_COLUMNS } from "@/components/site/site-footer";
import { LandingBrand } from "./landing-header";
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/public/contact";
import { IMPRESSUM_PATH, PRIVACY_PATH } from "@/lib/public/legal";

export function LandingFooter() {
  return (
    <footer className="lp-footer">
      <div className="lp-container">
        <div className="lp-footer__grid">
          <div className="lp-footer__about">
            <LandingBrand />
            <p>German for your working life. Tests, job vocabulary and stories from people who made the move.</p>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="lp-footer__title">{col.heading}</p>
              <ul className="lp-footer__links">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Contact us" className="lp-footer__contact-col">
            <p className="lp-footer__title">Contact us</p>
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
          </nav>
        </div>
        <div className="lp-footer__base">
          <span>© {new Date().getFullYear()} WortSchicht</span>
          <span>Free tests. No sign-up for tests or vocabulary.</span>
          <span>
            <Link href={IMPRESSUM_PATH}>Impressum</Link> · <Link href={PRIVACY_PATH}>Privacy</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
