"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { TICKER_ITEMS, t } from "./constants";

export default function Ticker() {
  const tripled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { animate, stagger } = await import("animejs");
      if (cancelled || !stripRef.current) return;
      const tickets = stripRef.current.querySelectorAll<HTMLElement>("[data-ticket]");
      animate(tickets, {
        opacity: [0, 1],
        scale: [0.82, 1],
        delay: stagger(28, { start: 120 }),
        duration: 520,
        ease: "outExpo",
      });
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      className="ticker-mask overflow-hidden w-full py-3"
      style={{ borderTop: `1px solid ${t.lineOnInk}`, borderBottom: `1px solid ${t.lineOnInk}` }}
    >
      <motion.div ref={stripRef} className="flex gap-3 whitespace-nowrap" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 38, repeat: Infinity, ease: "linear" }}>
        {tripled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            data-ticket
            className="font-mono-tag flex items-center gap-2.5 text-[11px] uppercase px-3.5 py-1.5"
            style={{
              color: i % 4 === 0 ? t.signal : t.fog,
              border: `1px solid ${t.lineOnInk}`,
              background: "rgba(244,241,233,0.02)",
            }}
          >
            <span className="w-1 h-1 rounded-full" style={{ background: i % 4 === 0 ? t.signal : t.fog, opacity: 0.7 }} />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}