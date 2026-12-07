import type { MetadataRoute } from "next";
import { t } from "@/lib/design/tokens";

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
