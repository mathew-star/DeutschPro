"use client";

import { useSiteLang } from "@/lib/public/site-lang";
import { phrase } from "@/lib/public/phrases";
import { monthYear } from "@/lib/public/date-names";

/** "@name · email · member since December 2026" in the learner's language. */
export function AccountMeta({ username, email, since }: { username: string; email: string; since: string }) {
  const lang = useSiteLang();
  const date = monthYear(new Date(since), lang);
  return <>{phrase("@{username} · {email} · member since {date}", lang, { username, email, date })}</>;
}
