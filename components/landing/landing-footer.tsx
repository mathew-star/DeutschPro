import Link from "next/link";
import { FOOTER_COLUMNS } from "@/components/site/site-footer";
import { LandingBrand } from "./landing-header";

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
        </div>
        <div className="lp-footer__base">
          <span>© {new Date().getFullYear()} WortSchicht</span>
          <span>Free tests. No sign-up for tests or vocabulary.</span>
        </div>
      </div>
    </footer>
  );
}
