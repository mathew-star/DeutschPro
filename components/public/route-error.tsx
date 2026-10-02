"use client";

import { useEffect } from "react";
import { t } from "@/lib/design/tokens";
import { RouteStatus } from "@/components/public/route-status";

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
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <RouteStatus
      code={error.digest ? `Error · ref ${error.digest}` : "Error"}
      title="Something went wrong"
      message="We couldn't load this page. It's usually temporary, so please try again."
      links={links}
      action={
        <button
          type="button"
          onClick={retry}
          className="inline-flex items-center px-5 py-2.5 text-[13px] font-semibold"
          style={{ background: t.signal, color: t.prose }}
        >
          Try again
        </button>
      }
    />
  );
}
