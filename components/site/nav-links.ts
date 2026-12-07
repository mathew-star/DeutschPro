/** The one navigation set used by the site header (desktop + mobile). */
export const SITE_NAV = [
  { label: "Tests", href: "/test", match: "/test" },
  { label: "Vocabulary", href: "/vocabulary", match: "/vocabulary" },
  { label: "Reading", href: "/reading", match: "/reading" },
  { label: "Listening", href: "/listening", match: "/listening" },
  { label: "Mock exam", href: "/exam", match: "/exam" },
  { label: "Blog", href: "/blog", match: "/blog" },
  { label: "How it works", href: "/#how-it-works", match: null },
] as const;

export function isActivePath(pathname: string, match: string | null): boolean {
  if (!match) return false;
  return pathname === match || pathname.startsWith(`${match}/`);
}
