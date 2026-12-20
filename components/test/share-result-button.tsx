"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { t } from "@/lib/design/tokens";
import type { CefrLevel } from "@/lib/admin/types";
import { useSiteLang } from "@/lib/public/site-lang";
import { professionName as localProfessionName } from "@/lib/public/profession-names";
import { levelBoundText, shareText, testText } from "@/lib/public/test-text";

interface ShareResultButtonProps {
  cefr: CefrLevel;
  scorePercent: number;
  levelBound?: "exact" | "atLeast" | "atMost";
  /** Set for a profession test: its slug and English name. */
  profession: { slug: string; name: string } | null;
  /** Path of the result page; resolved against the current origin. */
  path: string;
}

/** Uses the native share sheet on phones, otherwise copies the link. */
export function ShareResultButton({ cefr, scorePercent, levelBound, profession, path }: ShareResultButtonProps) {
  const lang = useSiteLang();
  const [copied, setCopied] = useState(false);
  const text = shareText(
    {
      cefr,
      scorePercent,
      professionName: profession ? localProfessionName(profession.slug, profession.name, lang) : null,
      levelSuffix: levelBoundText(cefr, levelBound, lang)?.suffix,
    },
    lang,
  );

  const onShare = async () => {
    const url = new URL(path, window.location.origin).toString();
    if (navigator.share) {
      try {
        await navigator.share({ title: testText("share.title", lang), text, url });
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
      window.prompt(testText("share.prompt", lang), url);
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
      <span aria-live="polite" lang={lang === "en" ? undefined : lang}>
        {copied ? testText("share.copied", lang) : testText("share.button", lang)}
      </span>
    </button>
  );
}
