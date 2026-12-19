import type { MetadataRoute } from "next";
import { t } from "@/lib/design/tokens";
import { SITE_URL } from "@/lib/public/site-url";

/** Installable identity for the public app and its offline fallback. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "WortSchicht — German for working life",
    short_name: "WortSchicht",
    description: "Free German tests and vocabulary for skilled workers. No sign-up.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: t.paper,
    theme_color: t.paper,
    categories: ["education"],
    // Points at itself so Chrome's getInstalledRelatedApps() can tell a tab the
    // app is already installed, and the "Get app" button can hide.
    related_applications: [{ platform: "webapp", url: `${SITE_URL}/manifest.webmanifest` }],
    prefer_related_applications: false,
    shortcuts: [
      { name: "Take a test", url: "/test" },
      { name: "Vocabulary", url: "/vocabulary" },
      { name: "Stories", url: "/blog" },
    ],
    icons: [
      { src: "/icons/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
