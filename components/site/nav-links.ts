/** Primary navigation structure shared by the site header and mobile drawer. */
export const PRIMARY_NAV = [
  { label: "Tests", href: "/test", match: "/test" },
  { label: "Vocabulary", href: "/vocabulary", match: "/vocabulary" },
  { label: "Blog", href: "/blog", match: "/blog" },
  { label: "Today", href: "/today", match: "/today" },
] as const;

export const PRACTICE_NAV = [
  {
    label: "Roadmap A1–C1",
    description: "What to learn at each level",
    href: "/roadmap",
    match: "/roadmap",
  },
  {
    label: "Reading",
    description: "Workplace texts & quizzes",
    href: "/reading",
    match: "/reading",
  },
  {
    label: "Listening",
    description: "Workplace audio dialogues",
    href: "/listening",
    match: "/listening",
  },
  {
    label: "Grammar",
    description: "Rules simply explained",
    href: "/grammar",
    match: "/grammar",
  },
  {
    label: "Mock exam",
    description: "Full B1 exam simulation",
    href: "/exam",
    match: "/exam",
  },
  {
    label: "Alphabet & numbers",
    description: "German basics for beginners",
    href: "/basics",
    match: "/basics",
  },
  {
    label: "Say-it challenge",
    description: "Pronounce long work words",
    href: "/challenge",
    match: "/challenge",
  },
] as const;

/** Translation keys (components/landing/home-text.ts) for the menu items above. */
export const NAV_TEXT_KEY = {
  "/test": "nav.tests",
  "/vocabulary": "nav.vocabulary",
  "/blog": "nav.blog",
  "/today": "nav.today",
  "/roadmap": "nav.roadmap",
  "/reading": "nav.reading",
  "/listening": "nav.listening",
  "/grammar": "nav.grammar",
  "/exam": "nav.exam",
  "/basics": "nav.basics",
  "/challenge": "nav.challenge",
} as const;

/** Flat navigation list kept for legacy/secondary consumers. */
export const SITE_NAV = [
  { label: "Today", href: "/today", match: "/today" },
  { label: "Tests", href: "/test", match: "/test" },
  { label: "Vocabulary", href: "/vocabulary", match: "/vocabulary" },
  { label: "Reading", href: "/reading", match: "/reading" },
  { label: "Listening", href: "/listening", match: "/listening" },
  { label: "Grammar", href: "/grammar", match: "/grammar" },
  { label: "Mock exam", href: "/exam", match: "/exam" },
  { label: "Roadmap A1–C1", href: "/roadmap", match: "/roadmap" },
  { label: "Alphabet & numbers", href: "/basics", match: "/basics" },
  { label: "Say-it challenge", href: "/challenge", match: "/challenge" },
  { label: "Blog", href: "/blog", match: "/blog" },
  { label: "How it works", href: "/#how-it-works", match: null },
] as const;

export function isActivePath(pathname: string, match: string | null): boolean {
  if (!match) return false;
  return pathname === match || pathname.startsWith(`${match}/`);
}

export function isPracticePath(pathname: string): boolean {
  return PRACTICE_NAV.some((item) => isActivePath(pathname, item.match));
}

/** Destinations grouped under the phone tab bar's "More" sheet. */
export const MORE_NAV_MATCHES = ["/blog", "/about", "/account", "/u", "/login", "/signup"] as const;

export function isMorePath(pathname: string): boolean {
  return MORE_NAV_MATCHES.some((match) => isActivePath(pathname, match));
}

/**
 * Task screens that run in focused mode: no tab bar, so the runner's own
 * sticky action bar owns the thumb zone and a stray tap can't leave the task.
 */
export function isFocusedTaskPath(pathname: string): boolean {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] === "test" && segments[1] === "session") return true;
  return segments[0] === "exam" && segments.length >= 3;
}
