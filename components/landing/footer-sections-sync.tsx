"use client";

import { useEffect } from "react";

/** Matches the CSS breakpoint where the footer stops collapsing (min-width: 52rem). */
const DESKTOP = "(min-width: 52.0625rem)";

/**
 * CSS already shows the footer sections open on desktop. This keeps the
 * `open` attribute in step, so assistive tech isn't told "collapsed" about
 * links that are on screen.
 */
export function FooterSectionsSync() {
  useEffect(() => {
    const query = window.matchMedia(DESKTOP);
    const sync = () => {
      for (const section of document.querySelectorAll<HTMLDetailsElement>("details.lp-footer__section")) {
        section.open = query.matches;
      }
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return null;
}
