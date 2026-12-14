import { BASICS_PATH } from "@/lib/public/basics";
import { CHALLENGE_PATH } from "@/lib/public/challenge";
import { DAILY_PATH } from "@/lib/public/daily";
import { EXAM_PATH } from "@/lib/public/exam";
import { GRAMMAR_TOPICS, grammarTopicPath } from "@/lib/public/grammar";

export const ROADMAP_PATH = "/roadmap";
/** Browser storage key for the ticked checklist items. Bump the version if item ids change meaning. */
export const ROADMAP_STORAGE_KEY = "wortschicht-roadmap-v1";

export type RoadmapLevelId = "A1" | "A2" | "B1" | "B2" | "C1";

export interface RoadmapItem {
  /** Stable id, used for the checklist in the browser. */
  id: string;
  title: string;
  /** Link to a WortSchicht lesson, when one exists. */
  href?: string;
}

export interface RoadmapTool {
  label: string;
  href: string;
}

export interface RoadmapLevel {
  id: RoadmapLevelId;
  name: string;
  tagline: string;
  color: string;
  /** Rough total hours of study from zero, as a range. */
  hours: [number, number];
  canDo: string[];
  grammar: RoadmapItem[];
  vocabulary: RoadmapItem[];
  exams: string[];
  tools: RoadmapTool[];
}

/** Grammar item: links to our lesson when a topic with this slug exists. */
function g(level: RoadmapLevelId, slug: string, title: string): RoadmapItem {
  const topic = GRAMMAR_TOPICS.find((t) => t.slug === slug);
  return { id: `${level}-g-${slug}`, title, href: topic ? grammarTopicPath(topic.slug) : undefined };
}

function v(level: RoadmapLevelId, slug: string, title: string): RoadmapItem {
  return { id: `${level}-v-${slug}`, title };
}

export const ROADMAP: readonly RoadmapLevel[] = [
  {
    id: "A1",
    name: "Beginner",
    tagline: "Your first German: introduce yourself and get through simple everyday situations.",
    color: "#16A06A",
    hours: [80, 200],
    canDo: [
      "Introduce yourself and say where you are from and what you do",
      "Ask and answer simple questions about yourself and others",
      "Understand slow, clear speech about familiar things",
      "Fill in a simple form with your name, address and date of birth",
    ],
    grammar: [
      { id: "A1-g-alphabet-numbers", title: "Alphabet, sounds and numbers", href: BASICS_PATH },
      g("A1", "present-tense", "Present tense, sein and haben"),
      g("A1", "der-die-das", "Articles: der, die, das"),
      g("A1", "word-order", "Word order: verb in second place, questions"),
      g("A1", "negation", "Negation with nicht and kein"),
      g("A1", "akkusativ", "Akkusativ"),
      g("A1", "modal-verbs", "Modal verbs: können, müssen, wollen…"),
      g("A1", "separable-verbs", "Separable verbs: aufstehen, anrufen"),
      g("A1", "possessives", "Possessive articles: mein, dein, sein"),
      g("A1", "imperative", "Imperative: Kommen Sie bitte!"),
    ],
    vocabulary: [
      v("A1", "people", "Greetings, introductions and family"),
      v("A1", "time", "Numbers, time, days and dates"),
      v("A1", "food", "Food, drinks and shopping"),
      v("A1", "home", "Home and daily routine"),
      v("A1", "body", "The body and saying you feel ill"),
    ],
    exams: ["Goethe-Zertifikat A1: Start Deutsch 1", "telc Deutsch A1", "ÖSD Zertifikat A1"],
    tools: [
      { label: "Alphabet & numbers", href: BASICS_PATH },
      { label: "A1 grammar lessons", href: "/grammar" },
      { label: "Everyday German words", href: "/vocabulary/general" },
      { label: "Daily practice", href: DAILY_PATH },
    ],
  },
  {
    id: "A2",
    name: "Elementary",
    tagline: "Handle routine tasks, talk about your past and your job in simple sentences.",
    color: "#0E9AA7",
    hours: [200, 350],
    canDo: [
      "Deal with routine tasks: shopping, appointments, simple questions at work",
      "Describe your background, your job and what you did yesterday",
      "Understand short messages, notices and announcements",
      "Write a short, simple message or email",
    ],
    grammar: [
      g("A2", "dativ", "Dativ"),
      g("A2", "perfekt", "Perfekt: talking about the past"),
      g("A2", "two-way-prepositions", "Two-way prepositions: in, auf, an…"),
      g("A2", "praeteritum-basics", "Präteritum of sein, haben and modal verbs"),
      g("A2", "reflexive-verbs", "Reflexive verbs: sich freuen, sich waschen"),
      g("A2", "weil-dass-wenn", "Subordinate clauses: weil, dass, wenn"),
      g("A2", "comparison", "Comparison: größer, am größten"),
      g("A2", "adjective-endings", "Adjective endings (basics)"),
    ],
    vocabulary: [
      v("A2", "work", "Work, colleagues and daily tasks"),
      v("A2", "health", "Health, the doctor and appointments"),
      v("A2", "travel", "Travel, transport and directions"),
      v("A2", "housing", "Housing, renting and the neighbourhood"),
      v("A2", "offices", "Offices and forms (Amt, Anmeldung)"),
    ],
    exams: ["Goethe-Zertifikat A2", "telc Deutsch A2", "ÖSD Zertifikat A2"],
    tools: [
      { label: "A2 grammar lessons", href: "/grammar" },
      { label: "Reading practice", href: "/reading" },
      { label: "Listening practice", href: "/listening" },
      { label: "Work vocabulary", href: "/vocabulary" },
    ],
  },
  {
    id: "B1",
    name: "Intermediate",
    tagline: "Get by at work and in daily life, explain, give reasons and share opinions.",
    color: "#2546E8",
    hours: [350, 650],
    canDo: [
      "Deal with most situations at work and when travelling",
      "Describe experiences, plans and problems, and give reasons",
      "Follow the main points of clear talk about work and familiar topics",
      "Write a simple connected text, such as an email to your employer",
    ],
    grammar: [
      g("B1", "praeteritum", "Präteritum of all verbs (for reading)"),
      g("B1", "konjunktiv-ii", "Konjunktiv II: würde, hätte, wäre, könnte"),
      g("B1", "relative-clauses", "Relative clauses: der Patient, der…"),
      g("B1", "passive", "Passive in the present: wird gemacht"),
      g("B1", "infinitive-zu", "Infinitive with zu, um … zu"),
      g("B1", "connectors", "Connectors: obwohl, damit, trotzdem, deshalb"),
      g("B1", "verbs-prepositions", "Verbs with prepositions: warten auf, sich kümmern um"),
      g("B1", "genitive", "Genitive and wegen, während, trotz"),
      g("B1", "futur", "Future: werden + infinitive"),
    ],
    vocabulary: [
      v("B1", "job-search", "Job applications and interviews"),
      v("B1", "workplace", "Your trade's vocabulary at work"),
      v("B1", "phone-email", "Phone calls and work emails"),
      v("B1", "opinions", "Giving opinions, agreeing and disagreeing"),
      v("B1", "complaints", "Problems, complaints and solutions"),
    ],
    exams: ["Goethe-Zertifikat B1", "telc Deutsch B1", "DTZ: Deutsch-Test für Zuwanderer (A2–B1)", "ÖSD Zertifikat B1"],
    tools: [
      { label: "B1 mock exam", href: EXAM_PATH },
      { label: "Profession tests", href: "/test" },
      { label: "Reading & listening stories", href: "/reading" },
      { label: "Say-it challenge", href: CHALLENGE_PATH },
    ],
  },
  {
    id: "B2",
    name: "Upper intermediate",
    tagline: "Work fully in German: talk freely, understand technical texts in your field.",
    color: "#7A4CE0",
    hours: [600, 800],
    canDo: [
      "Talk spontaneously and fluently with native speakers",
      "Understand the main ideas of complex texts, including technical ones in your field",
      "Write clear, detailed texts and reports",
      "Argue for a point of view and weigh up pros and cons",
    ],
    grammar: [
      g("B2", "passive-all", "Passive in all tenses and with modal verbs"),
      g("B2", "plusquamperfekt", "Plusquamperfekt: hatte gemacht"),
      g("B2", "konjunktiv-ii-past", "Konjunktiv II in the past: hätte gemacht"),
      g("B2", "konjunktiv-i", "Konjunktiv I: reported speech"),
      g("B2", "participles", "Participles as adjectives: der gestern operierte Patient"),
      g("B2", "two-part-connectors", "Two-part connectors: sowohl … als auch, je … desto"),
      g("B2", "nominalisation", "Nouns from verbs: die Behandlung, die Versorgung"),
      g("B2", "modal-particles", "Modal particles: doch, mal, eben"),
    ],
    vocabulary: [
      v("B2", "documentation", "Documentation and reports at work"),
      v("B2", "meetings", "Meetings, discussions and negotiation"),
      v("B2", "society", "Society, environment and news topics"),
      v("B2", "idioms", "Common idioms and fixed expressions"),
    ],
    exams: ["Goethe-Zertifikat B2", "telc Deutsch B2", "telc Deutsch B1-B2 Pflege (for nurses)", "ÖSD Zertifikat B2"],
    tools: [
      { label: "Profession tests", href: "/test" },
      { label: "Work vocabulary", href: "/vocabulary" },
      { label: "Write a story in German", href: "/blog/write" },
    ],
  },
  {
    id: "C1",
    name: "Advanced",
    tagline: "Use German flexibly and precisely for study, management and complex work.",
    color: "#D9482A",
    hours: [800, 1000],
    canDo: [
      "Understand long, demanding texts and what is meant between the lines",
      "Express yourself fluently without searching for words",
      "Use German flexibly at work, in training and at university",
      "Write well-structured texts on complex subjects",
    ],
    grammar: [
      g("C1", "nominal-style", "Nominal style: formal and written German"),
      g("C1", "passive-alternatives", "Passive alternatives: sich lassen, sein + zu"),
      g("C1", "extended-attributes", "Long participle phrases before nouns"),
      g("C1", "funktionsverbgefuege", "Noun-verb phrases: zur Verfügung stellen, in Frage kommen"),
      g("C1", "cohesion", "Linking ideas across a text"),
    ],
    vocabulary: [
      v("C1", "specialist", "Specialist and academic texts"),
      v("C1", "presentations", "Presentations and formal discussions"),
      v("C1", "register", "Style: formal, neutral and casual German"),
    ],
    exams: ["Goethe-Zertifikat C1", "telc Deutsch C1 / C1 Hochschule", "TestDaF", "DSH (for university)"],
    tools: [
      { label: "General German test", href: "/test/general" },
      { label: "Write a story in German", href: "/blog/write" },
    ],
  },
];

/** What level is usually asked for, by goal. Requirements vary by state, employer and school. */
export const LEVEL_FOR_GOAL: readonly { goal: string; level: string; note: string }[] = [
  {
    goal: "Nursing recognition (Anerkennung)",
    level: "B2",
    note: "Often telc Deutsch B1-B2 Pflege or Goethe B2.",
  },
  { goal: "Ausbildung", level: "B1–B2", note: "Most schools and employers ask for B1, some for B2." },
  {
    goal: "Permanent residence or citizenship",
    level: "B1",
    note: "B1 is the usual language requirement for both.",
  },
  { goal: "University in German", level: "C1", note: "Usually TestDaF, DSH or telc C1 Hochschule." },
];

export function roadmapItemIds(level: RoadmapLevel): string[] {
  return [...level.grammar, ...level.vocabulary].map((i) => i.id);
}

export function allRoadmapItemIds(): string[] {
  return ROADMAP.flatMap(roadmapItemIds);
}

/** Parse the stored checklist, keeping only ids that still exist. */
export function parseDone(raw: string | null): Set<string> {
  if (!raw) return new Set();
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return new Set();
    const valid = new Set(allRoadmapItemIds());
    return new Set(value.filter((x): x is string => typeof x === "string" && valid.has(x)));
  } catch {
    return new Set();
  }
}

export function levelAnchor(id: RoadmapLevelId): string {
  return id.toLowerCase();
}
