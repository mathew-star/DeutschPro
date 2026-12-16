/** Public brand name, used in titles, Open Graph and structured data. */
export const SITE_NAME = "WortSchicht";

/** Default meta description for pages that don't set their own. */
export const SITE_DESCRIPTION =
  "Free German practice for 15 professions, from nurses and electricians to chefs: a level test with AI feedback, reading and listening stories from real workplaces, and a full B1 mock exam. No sign-up.";

/**
 * Site-wide Open Graph fields. A page that sets its own `openGraph` replaces the
 * parent's object wholesale, so it spreads this in to keep them.
 */
export const BASE_OPEN_GRAPH = {
  type: "website",
  siteName: SITE_NAME,
  locale: "en_US",
} as const;

/**
 * The default share card (`app/opengraph-image.tsx`). Pages inherit it on their
 * own unless they replace `openGraph`; those add it back explicitly. Never set
 * it on a segment with its own opengraph-image file (test results): explicit
 * images override the file.
 */
export const DEFAULT_OG_IMAGES = [
  {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${SITE_NAME}: free German tests and job vocabulary for skilled workers`,
  },
];
