import {
  Stethoscope,
  Zap,
  Wrench,
  HardHat,
  ChefHat,
  Truck,
  FlaskConical,
  Code2,
  Hammer,
  Siren,
  Drill,
  Cog,
  type LucideIcon,
} from "lucide-react";

// Design tokens are shared with the vocabulary/test pages — see lib/design/tokens.
export {
  t,
  CATEGORY_COLOR,
  CATEGORY_LABEL,
  CEFR_SCALE,
  type CategoryKey,
} from "@/lib/design/tokens";

import type { CategoryKey } from "@/lib/design/tokens";

// ─── Ticket-strip profession callouts (hero conveyor) ─────────────────────
export const TICKER_ITEMS = [
  "Krankenschwester · Nurse",
  "Elektriker · Electrician",
  "Mechaniker · Mechanic",
  "Ingenieur · Engineer",
  "Koch · Chef",
  "Fahrer · Driver",
  "Schweißer · Welder",
  "Klempner · Plumber",
  "Zahnarzt · Dentist",
  "Apotheker · Pharmacist",
  "Zimmermann · Carpenter",
  "Softwareentwickler · Developer",
];

// ─── Profession cards ───────────────────────────────────────────────────
export interface Profession {
  icon: LucideIcon;
  en: string;
  de: string;
  category: CategoryKey;
  desc: string;
  code: string; // docket-style reference code
}

export const PROFESSIONS: Profession[] = [
  { icon: Stethoscope, en: "Nurse", de: "Krankenschwester", category: "healthcare", desc: "Patient care, medication, handover language", code: "PF-04" },
  { icon: Zap, en: "Electrician", de: "Elektriker", category: "trades", desc: "Circuits, fault-finding, site safety calls", code: "PF-11" },
  { icon: Wrench, en: "Mechanic", de: "Mechaniker", category: "trades", desc: "Parts, diagnostics, workshop instructions", code: "PF-07" },
  { icon: HardHat, en: "Engineer", de: "Ingenieur", category: "engineering", desc: "Technical drawings, specs, site meetings", code: "PF-02" },
  { icon: ChefHat, en: "Chef", de: "Koch", category: "services", desc: "Kitchen line, recipes, allergy talk", code: "PF-15" },
  { icon: Truck, en: "Driver", de: "Fahrer", category: "services", desc: "Routes, loading docks, logbooks", code: "PF-09" },
  { icon: FlaskConical, en: "Pharmacist", de: "Apotheker", category: "healthcare", desc: "Dosage, counter advice, prescriptions", code: "PF-05" },
  { icon: Code2, en: "Developer", de: "Softwareentwickler", category: "engineering", desc: "Stand-ups, tickets, technical review", code: "PF-18" },
  { icon: Hammer, en: "Carpenter", de: "Zimmermann", category: "trades", desc: "Measurements, materials, site terms", code: "PF-12" },
  { icon: Siren, en: "Paramedic", de: "Rettungssanitäter", category: "healthcare", desc: "Emergency calls, triage, dispatch", code: "PF-06" },
  { icon: Drill, en: "Welder", de: "Schweißer", category: "trades", desc: "Joints, materials, workshop safety", code: "PF-13" },
  { icon: Cog, en: "Plumber", de: "Klempner", category: "trades", desc: "Fittings, callouts, customer access", code: "PF-14" },
];

// ─── How-it-works docket lines (a real 3-step sequence) ───────────────────
export const HOW_STEPS = [
  {
    step: "01",
    title: "Pick your profession",
    body: "Choose from 20+ trades and fields. Every question bank is built from vocabulary used on an actual shift, not a textbook.",
    field: "PROFESSION",
  },
  {
    step: "02",
    title: "Choose your level",
    body: "A1 through C2. 25 questions are drawn fresh from a large bank each time, so a retake never repeats.",
    field: "DIFFICULTY",
  },
  {
    step: "03",
    title: "Read your protocol",
    body: "An AI reads your wrong answers and writes what to fix next — specific to your trade, not generic grammar advice.",
    field: "RESULT",
  },
] as const;

// ─── Testimonials ("field reports") ────────────────────────────────────────
export const TESTIMONIALS = [
  {
    name: "Priya M.",
    role: "Nurse → Hamburg, 2024",
    flag: "🇮🇳",
    text: "I failed my first B2 attempt. After two weeks focused on medical vocabulary, I passed. The test knew exactly what a nurse needs to say on a ward.",
    score: "B2",
  },
  {
    name: "Andrei C.",
    role: "Electrician → Munich, 2023",
    flag: "🇷🇴",
    text: "The tools section saved me. I could ask for die Zange on day one, and my supervisor noticed. That's the whole pitch, really.",
    score: "B1",
  },
  {
    name: "Fatima R.",
    role: "Pharmacist → Berlin, 2024",
    flag: "🇵🇭",
    text: "No other platform has pharmacy-specific German. The feedback told me I was mixing up drug categories in German — that was exactly my problem.",
    score: "C1",
  },
] as const;

// ─── Stat row (dimension-line callouts) ────────────────────────────────────
export const STATS = [
  { value: "20+", label: "Professions covered" },
  { value: "2,400+", label: "Vocabulary terms" },
  { value: "05:00", label: "Minutes to your level" },
  { value: "€0", label: "Cost, no sign-up" },
];

// ─── Vocab preview ("tool tags") ────────────────────────────────────────────
export const VOCAB_ROWS = [
  { de: "die Spritze", en: "Syringe", phonetic: "shprit-zeh", prof: "Nurse", category: "healthcare" as CategoryKey },
  { de: "der Schraubenzieher", en: "Screwdriver", phonetic: "shrow-ben-tsee-er", prof: "Electrician", category: "trades" as CategoryKey },
  { de: "die Zange", en: "Pliers", phonetic: "tsan-geh", prof: "Mechanic", category: "trades" as CategoryKey },
  { de: "das Stethoskop", en: "Stethoscope", phonetic: "steh-toh-skohp", prof: "Doctor", category: "healthcare" as CategoryKey },
  { de: "der Schweißbrenner", en: "Welding torch", phonetic: "shvice-bren-er", prof: "Welder", category: "trades" as CategoryKey },
];

// ─── Result protocol skill breakdown ───────────────────────────────────────
export const SKILLS = [
  { label: "Grammar", score: 74 },
  { label: "Vocabulary", score: 88 },
  { label: "Reading", score: 61 },
  { label: "Comprehension", score: 79 },
];

export const RESULT_FEATURES = [
  "CEFR level estimate (A1–C2)",
  "Skill breakdown: grammar, vocab, reading",
  "Written analysis of your specific gaps",
  "Profession-specific improvement notes",
  "Shareable protocol card for WhatsApp",
];

// ─── Blog teaser ("field notes") ────────────────────────────────────────────
export const BLOG_POSTS = [
  {
    title: "How I learned enough German to survive my first week as a nurse in Hamburg",
    author: "Priya M.",
    flag: "🇮🇳",
    tag: "Nurse",
    category: "healthcare" as CategoryKey,
    readTime: "4 min",
    excerpt: "Nobody told me die Klingel meant call bell, not doorbell. Week one was an education in humility.",
  },
  {
    title: "20 electrical terms I had to memorise before my German apprenticeship",
    author: "Mihai D.",
    flag: "🇷🇴",
    tag: "Electrician",
    category: "trades" as CategoryKey,
    readTime: "6 min",
    excerpt: "My supervisor was patient, but I watched him age a little every time I said Schraubenzieher wrong.",
  },
  {
    title: "From B1 to B2 in three months — the honest version",
    author: "Fatima R.",
    flag: "🇵🇭",
    tag: "Pharmacist",
    category: "healthcare" as CategoryKey,
    readTime: "8 min",
    excerpt: "I failed the B2 test twice. Here's what actually worked once I stopped studying like a student.",
  },
];

// ─── Footer columns ─────────────────────────────────────────────────────────
export const FOOTER_COLUMNS = [
  {
    heading: "Tests",
    links: ["General German", "Profession tests", "A1–A2 beginner", "B1–B2 intermediate", "C1–C2 advanced"],
  },
  {
    heading: "Vocabulary",
    links: ["Nursing German", "Electrician German", "Mechanic German", "Engineering German", "All professions"],
  },
  {
    heading: "Community",
    links: ["Blog", "Write a story", "About", "Privacy", "Contact"],
  },
];