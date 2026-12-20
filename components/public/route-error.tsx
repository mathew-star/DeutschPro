"use client";

import { useEffect } from "react";
import { t } from "@/lib/design/tokens";
import { RouteStatus } from "@/components/public/route-status";
import { useSiteLang } from "@/lib/public/site-lang";
import { anyPhrase, phrase } from "@/lib/public/phrases";

/** Shared body for public `error.tsx` boundaries. */
export function RouteError({
  error,
  retry,
  links,
}: {
  error: Error & { digest?: string };
  retry: () => void;
  links: { href: string; label: string }[];
}) {
  const lang = useSiteLang();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <RouteStatus
      code={error.digest ? phrase("Error · ref {ref}", lang, { ref: error.digest }) : phrase("Error", lang)}
      title={phrase("Something went wrong", lang)}
      message={phrase("We couldn't load this page. It's usually temporary, so please try again.", lang)}
      links={links.map((link) => ({ ...link, label: anyPhrase(link.label, lang) }))}
      action={
        <button
          type="button"
          onClick={retry}
          className="inline-flex items-center px-5 py-2.5 text-[13px] font-semibold"
          style={{ background: t.signal, color: t.prose }}
        >
          {phrase("Try again", lang)}
        </button>
      }
    />
  );
}
