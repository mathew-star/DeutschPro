"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { T } from "./t";

/**
 * Phone-only "Start free test" bar. It appears once the hero's test button has
 * scrolled away and hides again while the closing call to action is on screen,
 * so the long homepage always has one test button within thumb reach.
 */
export function StickyTestCta() {
  const [heroGone, setHeroGone] = useState(false);
  const [closeVisible, setCloseVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-cta-primary");
    const close = document.getElementById("close-title")?.closest("section");
    if (!hero || typeof IntersectionObserver === "undefined") return;

    const heroObserver = new IntersectionObserver(([entry]) => {
      // Only count it as gone once it has left through the top of the screen.
      setHeroGone(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    heroObserver.observe(hero);

    const closeObserver = new IntersectionObserver(([entry]) => setCloseVisible(entry.isIntersecting));
    if (close) closeObserver.observe(close);

    return () => {
      heroObserver.disconnect();
      closeObserver.disconnect();
    };
  }, []);

  const shown = heroGone && !closeVisible;

  return (
    <div className="lp-sticky-cta" data-shown={shown || undefined} aria-hidden={!shown}>
      <Link href="/test" className="lp-btn lp-btn--primary lp-sticky-cta__btn" tabIndex={shown ? undefined : -1}>
        <T k="sticky.test" />
        <ArrowRight size={18} aria-hidden />
      </Link>
    </div>
  );
}
