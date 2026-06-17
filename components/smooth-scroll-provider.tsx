"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";

// ─── Smooth-scroll provider ────────────────────────────────────────────────
// A single Lenis instance for the whole landing page. Kept deliberately
// boring: this exists to make scroll *feel* a little more deliberate (closer
// to easing through a printed booklet than a default browser scroll), not to
// add any visible effect of its own. GSAP ScrollTrigger is told to use the
// same scroller so pinned/scrubbed sections elsewhere stay in sync.
export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
    const raf = useRef<number | null>(null);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.05,
            easing: (x: number) => 1 - Math.pow(1 - x, 3),
            smoothWheel: true,
            touchMultiplier: 1.1,
        });

        // Let GSAP ScrollTrigger (used by individual sections) recompute on
        // every Lenis frame, if it's present on the page.
        lenis.on("scroll", () => {
            window.dispatchEvent(new CustomEvent("lenis-scroll"));
        });

        function loop(time: number) {
            lenis.raf(time);
            raf.current = requestAnimationFrame(loop);
        }
        raf.current = requestAnimationFrame(loop);

        return () => {
            if (raf.current) cancelAnimationFrame(raf.current);
            lenis.destroy();
        };
    }, []);

    return <>{children}</>;
}