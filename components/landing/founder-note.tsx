import Link from "next/link";
import { ArrowRight, AtSign, Mail } from "lucide-react";
import { ABOUT_WHY, FOUNDERS } from "@/lib/public/about";
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/public/contact";
import { Tx, TxAny } from "@/components/site/tx";

/** The founders' note on why WortSchicht exists, signed by both. Used on the homepage and the About page. */
export function FounderNote() {
  return (
    <figure className="lp-note">
      <blockquote className="lp-note__body">
        {ABOUT_WHY.map((paragraph) => (
          <p key={paragraph}>
            <TxAny en={paragraph} />
          </p>
        ))}
      </blockquote>
      <figcaption>
        <ul className="lp-note__sign" aria-label="Founders">
          {FOUNDERS.map((f) => (
            <li key={f.name} className="lp-author">
              {/* Each founder's own colour is data, so it is passed as a custom property. */}
              <span className="lp-avatar lp-avatar--founder" style={{ "--lp-founder": f.color } as React.CSSProperties} aria-hidden="true">
                {f.initials}
              </span>
              <span>
                <span className="lp-author__name">{f.name}</span>
                <span className="lp-note__role">
                  <TxAny en={f.role} />
                </span>
              </span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}

/** A direct line to the founders for requests and corrections; `more` adds a closing link. */
export function ContactCard({ more }: { more?: { href: string; label: React.ReactNode } }) {
  return (
    <aside className="lp-tile lp-reach" aria-labelledby="reach-title">
      <h3 id="reach-title" className="lp-h3">
        <Tx en="Tell us what to build next." />
      </h3>
      <p className="lp-body">
        <Tx en="Your job isn't listed, a word is wrong, or a test felt off? Write to us. It helps us decide what to add next." />
      </p>
      <div className="lp-reach__actions">
        <a href={`mailto:${CONTACT_EMAIL}`} className="lp-btn lp-btn--primary">
          <Mail size={16} aria-hidden /> <Tx en="Email us" />
        </a>
        <a href={INSTAGRAM_URL} className="lp-btn lp-btn--secondary" target="_blank" rel="noopener noreferrer">
          <AtSign size={16} aria-hidden /> {INSTAGRAM_HANDLE}
          <span className="sr-only">
            <Tx en=" on Instagram (opens in a new tab)" />
          </span>
        </a>
      </div>
      {more ? (
        <Link href={more.href} className="lp-reach__more">
          {more.label} <ArrowRight size={16} aria-hidden />
        </Link>
      ) : null}
    </aside>
  );
}
