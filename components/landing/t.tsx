"use client";

import { useSiteLang } from "@/lib/public/site-lang";
import { homeText, type HomeKey } from "@/components/landing/home-text";

/** Homepage text in the learner's language. Server-rendered in English, swapped after load. */
export function T({ k, n }: { k: HomeKey; n?: number | string }) {
  const lang = useSiteLang();
  return <>{homeText(k, lang, n)}</>;
}
