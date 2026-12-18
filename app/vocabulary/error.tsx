"use client";

import { RouteError } from "@/components/public/route-error";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return <RouteError error={error} retry={retry} links={[{ href: "/vocabulary", label: "All vocabulary" }, { href: "/test", label: "Take a test" }]} />;
}
