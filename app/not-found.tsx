import type { Metadata } from "next";
import { RouteStatus } from "@/components/public/route-status";

export const metadata: Metadata = {
  title: "Page not found | WortSchicht",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <RouteStatus
      code="404"
      title="Page not found"
      message="This page doesn't exist or has moved. Pick up where most people start:"
      links={[
        { href: "/test", label: "Take a German test" },
        { href: "/vocabulary", label: "Browse vocabulary" },
      ]}
    />
  );
}
