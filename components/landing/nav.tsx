"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { t } from "./constants";

const NAV_LINKS = [
  { label: "Professions", href: "/test" },
  { label: "Vocabulary", href: "/vocabulary" },
  { label: "Blog", href: "/#blog" },
  { label: "About", href: "/#how-it-works" },
] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${pct})`;
      }
    };
    // GSAP drives ticker/pin elsewhere; this bar listens to the same Lenis
    // scroll event so it stays smooth without pulling in ScrollTrigger here.
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("lenis-scroll", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("lenis-scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: scrolled ? "rgba(21,23,27,0.92)" : "rgba(21,23,27,0.0)",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          transition: "background 0.4s ease",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between">
          {/* Logo — bracketed instrument mark, not a gradient blob */}
          <Link href="/" className="flex items-center gap-3 group" id="nav-logo">
            <div
              className="w-9 h-9 flex items-center justify-center relative"
              style={{ border: `1.5px solid ${t.signal}` }}
            >
              <span
                className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5"
                style={{ background: t.signal }}
              />
              <span
                className="font-mono-tag text-[15px] font-semibold"
                style={{ color: t.prose, fontFamily: "var(--font-plex-mono), monospace" }}
              >
                D.
              </span>
            </div>
            <span
              className="font-semibold text-[15px] tracking-tight"
              style={{ color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}
            >
              Deutsch<span style={{ color: t.signal }}>Pro</span>
            </span>
          </Link>

          {/* Desktop links — mono field-tag treatment */}
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative text-[13px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 group"
                style={{ color: t.fog, fontFamily: "var(--font-plex-mono), monospace" }}
                id={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
                <span
                  className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                  style={{ background: t.signal }}
                />
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-5">
            <Link
              href="/admin/login"
              className="text-[13px] font-medium transition-colors duration-200"
              style={{ color: t.fog }}
              onMouseEnter={(e) => (e.currentTarget.style.color = t.prose)}
              onMouseLeave={(e) => (e.currentTarget.style.color = t.fog)}
              id="nav-signin"
            >
              Sign in
            </Link>
            <motion.a
              href="/test"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="relative px-5 py-2.5 text-[13px] font-semibold flex items-center gap-1.5"
              style={{ background: t.signal, color: t.prose }}
              id="nav-cta"
            >
              Start free test
              <ArrowRight size={14} />
            </motion.a>
          </div>

          {/* Mobile hamburger */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden p-2.5"
            style={{ color: t.prose, border: `1px solid ${t.lineOnInk ?? "rgba(244,241,233,0.14)"}` }}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            id="nav-mobile-toggle"
          >
            <Menu size={19} />
          </motion.button>
        </div>

        {/* Scroll-progress rule — a ruler filling in as you move through the page */}
        <div className="h-[2px] w-full" style={{ background: "rgba(244,241,233,0.08)" }}>
          <div
            ref={progressRef}
            className="h-full origin-left"
            style={{ background: t.signal, transform: "scaleX(0)", width: "100%" }}
          />
        </div>
      </motion.nav>

      {/* Mobile drawer — styled as a printed work order pulled from a dark panel */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-[60] w-[86%] max-w-[320px] md:hidden flex flex-col"
              style={{ background: t.paper, color: t.ink }}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: `1px solid ${t.line ?? "rgba(21,23,27,0.14)"}` }}>
                <span className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
                  Work order · No. 0001
                </span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </motion.button>
              </div>

              <div className="flex flex-col p-4 flex-1">
                {[
                  ...NAV_LINKS,
                  { label: "Sign in", href: "/admin/login" },
                ].map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      className="flex items-center justify-between px-3 py-4 text-[15px] font-medium"
                      style={{ borderBottom: `1px solid ${t.line ?? "rgba(21,23,27,0.1)"}`, color: t.ink }}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                      <span className="font-mono-tag text-[11px]" style={{ color: t.graphite }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="p-5">
                <motion.a
                  href="/test"
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-2 w-full py-3.5 text-sm font-semibold"
                  style={{ background: t.signal, color: t.prose }}
                >
                  Start free test <ArrowRight size={16} />
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}