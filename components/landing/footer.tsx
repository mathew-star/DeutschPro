"use client";

import { motion } from "framer-motion";
import { FOOTER_COLUMNS, t } from "./constants";

export default function Footer() {
  return (
    <footer style={{ background: t.ink }}>
      {/* Top accent line */}
      <div
        className="h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${t.signal}15, transparent)` }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold"
                style={{ background: t.signal, color: t.ink }}
              >
                D
              </div>
              <span className="font-bold text-[15px]" style={{ color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}>
                Deutsch<span style={{ color: t.signal }}>Pro</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-[200px]" style={{ color: t.fog }}>
              German language tests built for professionals moving to Germany.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <p
                className="text-xs font-bold uppercase tracking-[0.15em] mb-5"
                style={{ color: t.prose }}
              >
                {col.heading}
              </p>
              <div className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <motion.a
                    key={link}
                    href="#"
                    whileHover={{ x: 3 }}
                    className="text-xs transition-colors duration-200 w-fit"
                    style={{ color: t.fog }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = t.signal)}
                    onMouseLeave={(e) => (e.currentTarget.style.color = t.fog)}
                  >
                    {link}
                  </motion.a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: `1px solid ${t.lineOnInk}` }}
        >
          <p className="text-xs" style={{ color: `${t.fog}80` }}>
            © {new Date().getFullYear()} DeutschPro. Built for workers moving to Germany.
          </p>
          <p className="text-xs" style={{ color: `${t.fog}80` }}>
            Free forever · No sign-up required for tests
          </p>
        </div>
      </div>
    </footer>
  );
}
