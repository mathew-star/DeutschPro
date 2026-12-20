"use client";

import { useState } from "react";
import { ArrowBigUp } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase } from "@/lib/public/phrases";

export function UpvoteButton({
  postId,
  initialCount,
}: {
  postId: string;
  initialCount: number;
}) {
  const [count, setCount] = useState(initialCount);
  const [voted, setVoted] = useState(false);
  const [loading, setLoading] = useState(false);
  const lang = useSiteLang();

  async function handleUpvote() {
    if (loading || voted) return;
    setLoading(true);

    try {
      const res = await fetch("/api/blog/upvote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId }),
      });
      const data = await res.json();
      if (res.ok) {
        setCount(data.upvotes);
        setVoted(true);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleUpvote}
      disabled={loading || voted}
      className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold transition-opacity disabled:opacity-70"
      style={{
        background: voted ? `${t.signal}22` : t.paperRaised,
        color: voted ? t.signal : t.ink,
        border: `1px solid ${voted ? t.signal : t.line}`,
      }}
      aria-pressed={voted}
    >
      <ArrowBigUp size={16} className={voted ? "fill-current" : undefined} />
      {count === 1 ? phrase("1 upvote", lang) : phrase("{n} upvotes", lang, { n: count })}
    </button>
  );
}
