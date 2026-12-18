"use client";

import { RouteError } from "@/components/public/route-error";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return <RouteError error={error} retry={retry} links={[{ href: "/test", label: "All tests" }, { href: "/vocabulary", label: "Vocabulary" }]} />;
}
