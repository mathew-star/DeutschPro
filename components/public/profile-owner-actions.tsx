"use client";

import Link from "next/link";
import { PenLine, Settings } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase } from "@/lib/public/phrases";

/**
 * Shown only to the person whose profile this is. A client leaf, so the
 * public profile page itself stays cached and the same for every visitor.
 */
export function ProfileOwnerActions({ username }: { username: string }) {
  const { data: session } = authClient.useSession();
  const lang = useSiteLang();
  if (session?.user.username !== username) return null;

  return (
    // Full width: it sits in the header's wrapping chip row but needs its own line.
    <div className="mt-2 grid w-full grid-cols-2 gap-2 sm:flex sm:flex-wrap">
      <Link href="/account" className="lp-btn lp-btn--secondary lp-btn--sm">
        <Settings size={15} aria-hidden /> {phrase("Edit profile", lang)}
      </Link>
      <Link href="/blog/write" className="lp-btn lp-btn--primary lp-btn--sm">
        <PenLine size={15} aria-hidden /> {phrase("Write a story", lang)}
      </Link>
    </div>
  );
}
