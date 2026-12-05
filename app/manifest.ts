import type { MetadataRoute } from "next";
import { t } from "@/lib/design/tokens";

/** Lets learners add DeutschPro to their phone's home screen like an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DeutschPro: German for your job",
    short_name: "DeutschPro",
    description: "Free German tests and vocabulary for skilled workers. No sign-up.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: t.ink,
    theme_color: t.ink,
    categories: ["education"],
    icons: [
      { src: "/icons/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
