import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/public/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Admin, APIs, per-user test sessions/results and account pages are not content.
      disallow: [
        "/admin",
        "/api/",
        "/test/session/",
        "/test/result/",
        "/blog/write",
        "/blog/my-posts",
        "/login",
        "/signup",
        "/account",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
