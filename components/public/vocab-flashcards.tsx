"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Volume2 } from "lucide-react";
import { t } from "@/lib/design/tokens";
import type { PublicVocabItem } from "@/lib/public/content";

interface FlashcardsProps {
  items: PublicVocabItem[];
  accent: string;
  limit?: number;
}

function Flashcard({ item, accent }: { item: PublicVocabItem; accent: string }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className="relative text-left cursor-pointer"
      style={{ perspective: "1000px" }}
      aria-label={`Flip card for ${item.wordDe}`}
    >
      <div
        className="relative w-full transition-transform duration-500"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front — German */}
        <div
          className="flex min-h-[140px] flex-col justify-between p-5"
          style={{
            backfaceVisibility: "hidden",
            background: t.inkRaised,
            border: `1px solid ${accent}30`,
          }}
        >
          <span
            className="font-mono-tag text-[9px] uppercase"
            style={{ color: t.fog }}
          >
            tap to flip
          </span>
          <div>
            <span
              className="block text-[17px] font-semibold mb-1.5"
              style={{ color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}
            >
              {item.wordDe}
            </span>
            {item.pronunciationIpa ? (
              <span className="font-mono-tag text-[11px]" style={{ color: t.fog }}>
                /{item.pronunciationIpa}/
              </span>
            ) : null}
          </div>
        </div>

        {/* Back — English */}
        <div
          className="absolute inset-0 flex flex-col justify-between p-5"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            background: accent,
            border: `1px solid ${accent}`,
          }}
        >
          <span
            className="font-mono-tag text-[9px] uppercase"
            style={{ color: t.ink, opacity: 0.7 }}
          >
            English
          </span>
          <div>
            <span
              className="block font-bold text-[19px] mb-2"
              style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
            >
              {item.wordEn}
            </span>
            {item.pronunciationIpa ? (
              <div className="flex items-center gap-2">
                <Volume2 size={13} style={{ color: t.ink, opacity: 0.7 }} />
                <span className="font-mono-tag text-[11px]" style={{ color: t.ink, opacity: 0.7 }}>
                  {item.pronunciationIpa}
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </button>
  );
}

export function VocabFlashcards({ items, accent, limit = 10 }: FlashcardsProps) {
  const [nonce, setNonce] = useState(0);

  const cards = useMemo(() => {
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, limit);
    // re-shuffle when nonce changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, limit, nonce]);

  if (items.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <p className="font-mono-tag text-[11px] uppercase" style={{ color: t.fog }}>
          {cards.length} card{cards.length === 1 ? "" : "s"} · tap to flip
        </p>
        <button
          type="button"
          onClick={() => setNonce((n) => n + 1)}
          className="flex items-center gap-1.5 text-[12px] font-semibold"
          style={{ color: t.signal }}
        >
          <RotateCcw size={13} />
          Shuffle
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((item) => (
          <Flashcard key={item.id} item={item} accent={accent} />
        ))}
      </div>
    </div>
  );
}
