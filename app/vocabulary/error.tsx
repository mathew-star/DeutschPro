"use client";

import { RouteError } from "@/components/public/route-error";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return <RouteError error={error} retry={unstable_retry} links={[{ href: "/vocabulary", label: "All vocabulary" }, { href: "/test", label: "Take a test" }]} />;
}
