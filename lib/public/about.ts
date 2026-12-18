import { BASICS_PATH } from "@/lib/public/basics";
import { CHALLENGE_PATH } from "@/lib/public/challenge";

export const ABOUT_PATH = "/about";

export interface Founder {
  name: string;
  initials: string;
  role: string;
  color: string;
}

export const FOUNDERS: readonly Founder[] = [
  { name: "Jerin Joseph Sebastian", initials: "JS", role: "Co-founder", color: "#2546E8" },
  { name: "Mathew Joseph", initials: "MJ", role: "Co-founder", color: "#FF633D" },
];

/** Why WortSchicht exists, in the founders' words. Shared by the About page and the homepage note. */
export const ABOUT_WHY = [
  "Moving to Germany for work means learning German fast, and not just textbook German. You need the words you hear on your shift: at the handover, with patients, with your boss, on the phone.",
  "Most courses are expensive or too general. So we started building the practice we wanted: short daily exercises, the vocabulary of real jobs, B1-style tests and pronunciation help, all free to use.",
] as const;

export const OFFERS = [
  { label: "German tests", description: "General and job-specific level tests", href: "/test" },
  { label: "Work vocabulary", description: "Words for nurses, electricians and more", href: "/vocabulary" },
  { label: "Daily practice", description: "A few minutes of German every day", href: "/today" },
  { label: "B1 mock exam", description: "A full practice exam, timed", href: "/exam" },
  { label: "Say-it challenge", description: "Pronounce long work words", href: CHALLENGE_PATH },
  { label: "Alphabet & numbers", description: "German basics with audio", href: BASICS_PATH },
] as const;
