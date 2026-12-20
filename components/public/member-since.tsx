"use client";

import { useSiteLang } from "@/lib/public/site-lang";
import { phrase } from "@/lib/public/phrases";
import { monthYear } from "@/lib/public/date-names";

/** "Member since Dec 2026"; `en` is the server-rendered English date, kept as is in English. */
export function MemberSince({ iso, en }: { iso: string; en: string }) {
  const lang = useSiteLang();
  const date = lang === "en" ? en : monthYear(new Date(iso), lang);
  const text = phrase("Member since {date}", lang, { date });
  return lang === "en" ? <>{text}</> : <span lang={lang}>{text}</span>;
}
