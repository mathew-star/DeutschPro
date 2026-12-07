"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { t } from "@/lib/design/tokens";

interface ShareResultButtonProps {
  text: string;
  /** Path of the result page; resolved against the current origin. */
  path: string;
}

/** Uses the native share sheet on phones, otherwise copies the link. */
export function ShareResultButton({ text, path }: ShareResultButtonProps) {
  const [copied, setCopied] = useState(false);

  const onShare = async () => {
    const url = new URL(path, window.location.origin).toString();
    if (navigator.share) {
      try {
        await navigator.share({ title: "My WortSchicht result", text, url });
        return;
      } catch (error) {
        // The learner closed the share sheet: nothing more to do.
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this link to share your result:", url);
    }
  };

  return (
    <button
      type="button"
      onClick={onShare}
      className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold transition-transform hover:-translate-y-0.5"
      style={{ background: t.ink, color: t.prose }}
    >
      {copied ? <Check size={15} aria-hidden /> : <Share2 size={15} aria-hidden />}
      <span aria-live="polite">{copied ? "Link copied" : "Share my result"}</span>
    </button>
  );
}
