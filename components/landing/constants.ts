import type { CategoryKey } from "@/lib/design/tokens";

export { CATEGORY_LABEL, type CategoryKey } from "@/lib/design/tokens";

// ─── Hero trial questions ────────────────────────────────────────────────────
// Hand-written showcase items, deliberately NOT drawn from the question bank:
// they ship their answer to the client so the hero can mark a pick instantly.
// Never move real bank questions here; bank answers stay server-side.
export interface TrialQuestion {
  trade: string;
  /** The German job title, as it appears in job adverts. */
  tradeDe: string;
  slug: string;
  level: string;
  before: string;
  after: string;
  options: readonly string[];
  answer: number;
  translation: string;
}

export const TRIAL_QUESTIONS: readonly TrialQuestion[] = [
  {
    trade: "Nurse",
    tradeDe: "Pflegefachkraft",
    slug: "nurse",
    level: "B1",
    before: "Bitte nehmen Sie die Tablette nach dem Essen",
    after: ".",
    options: ["ein", "an", "auf", "mit"],
    answer: 0,
    translation: "Please take the tablet after eating. Einnehmen is a separable verb, so ein moves to the end.",
  },
  {
    trade: "Electrician",
    tradeDe: "Elektroniker/in",
    slug: "electrician",
    level: "A2",
    before: "Bevor Sie am Verteiler arbeiten, müssen Sie den Strom",
    after: ".",
    options: ["abschalten", "einschalten", "aufladen", "anmachen"],
    answer: 0,
    translation: "Before you work on the distribution board, you must switch off the power.",
  },
  {
    trade: "Mechanic",
    tradeDe: "Kfz-Mechatroniker/in",
    slug: "automotive-technician",
    level: "B1",
    before: "Die Radmuttern ziehe ich mit dem",
    after: "fest.",
    options: ["Drehmomentschlüssel", "Scheibenwischer", "Lenkrad", "Kofferraum"],
    answer: 0,
    translation: "I tighten the wheel nuts with the torque wrench.",
  },
];

// ─── How it works ────────────────────────────────────────────────────────────
export const HOW_STEPS = [
  { step: "01", title: "Pick your profession", body: "Choose your trade and the level you think you're at, A1 to C2." },
  { step: "02", title: "Answer 25 questions", body: "Drawn fresh from a large bank each time, so a retake never repeats." },
  { step: "03", title: "Read your result", body: "A CEFR estimate, a skill breakdown and what to fix next, for your trade." },
] as const;

// ─── Sample result ───────────────────────────────────────────────────────────
// An illustration of the result page, labelled "Sample result" wherever shown.
export const SAMPLE_SKILLS = [
  { label: "Vocabulary", score: 88 },
  { label: "Comprehension", score: 79 },
  { label: "Grammar", score: 74 },
  { label: "Reading", score: 61 },
] as const;

export const RESULT_FEATURES = [
  "A CEFR level estimate, A1 to C2",
  "Grammar, vocabulary and reading, scored apart",
  "A written analysis of your specific gaps",
  "A result link you can share",
] as const;

// ─── Word deck fallback ──────────────────────────────────────────────────────
// Used only when the database returns no vocabulary, so the deck never renders empty.
export interface DeckWord {
  de: string;
  en: string;
  ipa: string;
  sentenceDe: string;
  sentenceEn: string;
  profession: string;
  professionSlug: string | null;
  category: CategoryKey;
}

export const FALLBACK_WORDS: readonly DeckWord[] = [
  { de: "die Spritze", en: "Syringe", ipa: "ˈʃprɪt͡sə", sentenceDe: "", sentenceEn: "", profession: "Nurse", professionSlug: "nurse", category: "healthcare" },
  { de: "der Schraubenzieher", en: "Screwdriver", ipa: "ˈʃraʊ̯bn̩ˌt͡siːɐ̯", sentenceDe: "", sentenceEn: "", profession: "Electrician", professionSlug: "electrician", category: "trades" },
  { de: "die Zange", en: "Pliers", ipa: "ˈt͡saŋə", sentenceDe: "", sentenceEn: "", profession: "Mechanic", professionSlug: "automotive-technician", category: "trades" },
];
