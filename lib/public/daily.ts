import { z } from "zod";
import { GRAMMAR_TOPICS, grammarTopicPath } from "@/lib/public/grammar";
import { reviewKey, parseReviewStates } from "@/lib/public/review-schedule";

/**
 * The daily practice page (/today): a word of the day, a five-question
 * challenge and a streak. Words and questions are picked from the date alone,
 * so every learner gets the same ones on the same day and can compare scores.
 * Progress lives in the learner's browser, like the flashcard reviews.
 */

export const DAILY_PATH = "/today";

export type Article = "der" | "die" | "das";
export const ARTICLES: readonly Article[] = ["der", "die", "das"];

export interface DailyWord {
  article: Article;
  noun: string;
  en: string;
  sentenceDe: string;
  sentenceEn: string;
  trade: string;
}

const w = (
  article: Article,
  noun: string,
  en: string,
  trade: string,
  sentenceDe: string,
  sentenceEn: string
): DailyWord => ({ article, noun, en, trade, sentenceDe, sentenceEn });

/** Workplace nouns with their article, across the trades the site teaches. */
export const DAILY_WORDS: readonly DailyWord[] = [
  w("die", "Spritze", "the syringe, injection", "Nursing", "Ich gebe Ihnen jetzt die Spritze.", "I am giving you the injection now."),
  w("der", "Blutdruck", "the blood pressure", "Nursing", "Ich messe jetzt Ihren Blutdruck.", "I am taking your blood pressure now."),
  w("das", "Pflaster", "the plaster", "Nursing", "Das Pflaster muss heute gewechselt werden.", "The plaster has to be changed today."),
  w("die", "Übergabe", "the handover", "Nursing", "Die Übergabe beginnt um 14 Uhr.", "The handover starts at 2 pm."),
  w("der", "Verband", "the bandage, dressing", "Nursing", "Der Verband ist zu fest.", "The bandage is too tight."),
  w("das", "Fieber", "the fever", "Nursing", "Der Patient hat seit gestern Fieber.", "The patient has had a fever since yesterday."),
  w("die", "Visite", "the ward round", "Nursing", "Die Visite ist heute um 9 Uhr.", "The ward round is at 9 am today."),
  w("der", "Schmerz", "the pain", "Nursing", "Wo genau ist der Schmerz?", "Where exactly is the pain?"),
  w("die", "Infusion", "the drip, IV", "Nursing", "Die Infusion läuft noch eine Stunde.", "The drip runs for another hour."),
  w("der", "Rollstuhl", "the wheelchair", "Nursing", "Ich hole schnell den Rollstuhl.", "I'll quickly get the wheelchair."),
  w("die", "Schicht", "the shift", "Nursing", "Meine Schicht endet um 22 Uhr.", "My shift ends at 10 pm."),
  w("das", "Zimmer", "the room", "Nursing", "Frau Klein liegt in Zimmer 12.", "Mrs Klein is in room 12."),
  w("die", "Klingel", "the call bell", "Nursing", "Bitte drücken Sie die Klingel, wenn Sie Hilfe brauchen.", "Please press the call bell if you need help."),
  w("der", "Sauerstoff", "the oxygen", "Nursing", "Der Patient braucht mehr Sauerstoff.", "The patient needs more oxygen."),
  w("das", "Bett", "the bed", "Care", "Ich mache jetzt das Bett.", "I am making the bed now."),
  w("die", "Pflege", "the care, nursing", "Care", "Die Pflege dauert am Morgen eine Stunde.", "Care takes an hour in the morning."),
  w("der", "Bewohner", "the resident (care home)", "Care", "Der Bewohner möchte heute duschen.", "The resident would like to shower today."),
  w("die", "Brille", "the glasses", "Care", "Haben Sie Ihre Brille gesehen?", "Have you seen your glasses?"),
  w("das", "Medikament", "the medicine", "Care", "Das Medikament nehmen Sie nach dem Essen.", "You take the medicine after the meal."),
  w("die", "Leitung", "the cable, line", "Electrician", "Die Leitung liegt in der Wand.", "The cable runs inside the wall."),
  w("der", "Schalter", "the switch", "Electrician", "Der Schalter ist neben der Tür.", "The switch is next to the door."),
  w("das", "Kabel", "the cable", "Electrician", "Das Kabel ist zu kurz.", "The cable is too short."),
  w("die", "Steckdose", "the socket", "Electrician", "Die Steckdose funktioniert nicht.", "The socket doesn't work."),
  w("der", "Strom", "the electricity, power", "Electrician", "Bitte schalten Sie den Strom ab.", "Please switch off the power."),
  w("die", "Sicherung", "the fuse", "Electrician", "Die Sicherung ist rausgeflogen.", "The fuse has blown."),
  w("das", "Werkzeug", "the tools", "Electrician", "Das Werkzeug liegt im Auto.", "The tools are in the car."),
  w("der", "Zähler", "the meter", "Electrician", "Der Zähler hängt im Keller.", "The meter is in the basement."),
  w("die", "Zange", "the pliers", "Electrician", "Gib mir bitte die Zange.", "Please hand me the pliers."),
  w("der", "Schraubendreher", "the screwdriver", "Trades", "Der Schraubendreher ist zu klein.", "The screwdriver is too small."),
  w("die", "Baustelle", "the building site", "Trades", "Auf der Baustelle trägt man einen Helm.", "You wear a helmet on the building site."),
  w("der", "Helm", "the helmet", "Trades", "Vergiss deinen Helm nicht!", "Don't forget your helmet!"),
  w("das", "Rohr", "the pipe", "Trades", "Das Rohr ist undicht.", "The pipe is leaking."),
  w("die", "Leiter", "the ladder", "Trades", "Halte bitte die Leiter fest.", "Please hold the ladder."),
  w("der", "Auftrag", "the job, order", "Trades", "Der Auftrag muss bis Freitag fertig sein.", "The job must be done by Friday."),
  w("die", "Küche", "the kitchen", "Hospitality", "Die Küche öffnet um 11 Uhr.", "The kitchen opens at 11 am."),
  w("der", "Herd", "the stove", "Hospitality", "Der Herd ist noch heiß.", "The stove is still hot."),
  w("das", "Messer", "the knife", "Hospitality", "Das Messer muss scharf sein.", "The knife has to be sharp."),
  w("die", "Bestellung", "the order", "Hospitality", "Die Bestellung für Tisch 4 ist fertig.", "The order for table 4 is ready."),
  w("der", "Gast", "the guest", "Hospitality", "Der Gast möchte die Rechnung.", "The guest would like the bill."),
  w("die", "Rechnung", "the bill, invoice", "Hospitality", "Ich bringe Ihnen sofort die Rechnung.", "I'll bring you the bill right away."),
  w("das", "Zimmermädchen", "the room attendant", "Hospitality", "Das Zimmermädchen kommt um 10 Uhr.", "The room attendant comes at 10 am."),
  w("der", "Schlüssel", "the key", "Hospitality", "Hier ist Ihr Schlüssel für Zimmer 205.", "Here is your key for room 205."),
  w("die", "Speisekarte", "the menu", "Hospitality", "Möchten Sie die Speisekarte sehen?", "Would you like to see the menu?"),
  w("das", "Lager", "the warehouse, storeroom", "Logistics", "Die Kartons stehen im Lager.", "The boxes are in the warehouse."),
  w("der", "Gabelstapler", "the forklift", "Logistics", "Der Gabelstapler muss geladen werden.", "The forklift needs charging."),
  w("die", "Lieferung", "the delivery", "Logistics", "Die Lieferung kommt morgen früh.", "The delivery arrives tomorrow morning."),
  w("das", "Paket", "the parcel", "Logistics", "Das Paket ist beschädigt.", "The parcel is damaged."),
  w("der", "Lkw", "the lorry, truck", "Logistics", "Der Lkw steht an Tor 3.", "The lorry is at gate 3."),
  w("die", "Werkstatt", "the workshop", "Mechanic", "Das Auto ist noch in der Werkstatt.", "The car is still in the workshop."),
  w("der", "Reifen", "the tyre", "Mechanic", "Der Reifen hat zu wenig Luft.", "The tyre has too little air."),
  w("das", "Öl", "the oil", "Mechanic", "Wir wechseln heute das Öl.", "We are changing the oil today."),
  w("die", "Bremse", "the brake", "Mechanic", "Die Bremse quietscht.", "The brake squeaks."),
  w("der", "Motor", "the engine", "Mechanic", "Der Motor startet nicht.", "The engine won't start."),
  w("der", "Termin", "the appointment", "Everyday work", "Ich habe morgen einen Termin beim Arzt.", "I have a doctor's appointment tomorrow."),
  w("die", "Pause", "the break", "Everyday work", "Wann machen wir Pause?", "When do we take a break?"),
  w("das", "Gehalt", "the salary", "Everyday work", "Das Gehalt kommt am Monatsende.", "The salary comes at the end of the month."),
  w("der", "Vertrag", "the contract", "Everyday work", "Bitte unterschreiben Sie den Vertrag.", "Please sign the contract."),
  w("die", "Krankmeldung", "the sick note", "Everyday work", "Ich schicke heute meine Krankmeldung.", "I am sending my sick note today."),
  w("das", "Team", "the team", "Everyday work", "Das Team trifft sich jeden Montag.", "The team meets every Monday."),
  w("der", "Urlaub", "the holiday, leave", "Everyday work", "Ich nehme im August Urlaub.", "I am taking leave in August."),
  w("die", "Besprechung", "the meeting", "Everyday work", "Die Besprechung ist um 9 Uhr.", "The meeting is at 9 am."),
  w("das", "Formular", "the form", "Everyday work", "Füllen Sie bitte das Formular aus.", "Please fill in the form."),
  w("der", "Chef", "the boss", "Everyday work", "Der Chef ist heute nicht da.", "The boss isn't here today."),
  w("die", "Kollegin", "the colleague (female)", "Everyday work", "Meine Kollegin hilft mir gern.", "My colleague is happy to help me."),
];

export const wordLabel = (word: DailyWord) => `${word.article} ${word.noun}`;

// ── Dates ──────────────────────────────────────────────────────────────────

const DAY_MS = 24 * 60 * 60 * 1000;
const KEY_RE = /^\d{4}-\d{2}-\d{2}$/;

/** The learner's local calendar day, e.g. "2026-12-09". */
export function dayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Whole days since 1970-01-01 for a day key; the same number in every timezone. */
export function dayNumber(key: string): number {
  return Math.floor(Date.parse(`${key}T00:00:00Z`) / DAY_MS);
}

export function previousDayKey(key: string): string {
  return new Date((dayNumber(key) - 1) * DAY_MS).toISOString().slice(0, 10);
}

// ── Picks ──────────────────────────────────────────────────────────────────

/** Small seeded generator so a day's picks are stable and the same for everyone. */
function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: readonly T[], rand: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Steps through the whole list before any word repeats. */
export function wordOfTheDay(key: string): DailyWord {
  const n = DAILY_WORDS.length;
  // 37 shares no factor with the list length, so consecutive days jump around the list.
  const step = n % 37 === 0 ? 1 : 37;
  const i = (((dayNumber(key) * step) % n) + n) % n;
  return DAILY_WORDS[i];
}

export interface DailyQuestion {
  kind: "article" | "meaning" | "grammar";
  prompt: string;
  /** Optional hint under the prompt, e.g. the English meaning. */
  hint?: string;
  options: string[];
  answer: number;
  explanation: string;
  /** Where to read more about this question's rule. */
  learnMore?: { label: string; href: string };
}

export const CHALLENGE_SIZE = 5;

/** Words each challenge uses: three article questions and one meaning question. */
const WORDS_PER_DAY = 4;

const GRAMMAR_POOL = GRAMMAR_TOPICS.flatMap((topic) => topic.questions.map((q) => ({ topic, q })));

/**
 * The words and grammar question for one round. Round 0 is the day's official
 * challenge: everyone gets it, and it walks through a shuffled cycle of the
 * word list, so no word comes back for about two weeks. Later rounds are
 * practice ("Practise again"): new words and a new grammar question each
 * time, avoiding everything the learner has already seen that day.
 */
function roundPicks(key: string, round: number): { words: DailyWord[]; grammar: number } {
  const today = wordOfTheDay(key);
  const day = dayNumber(key);
  const n = DAILY_WORDS.length;
  const perCycle = Math.floor(n / WORDS_PER_DAY);
  const cycle = Math.floor(day / perCycle);
  const order = shuffled(DAILY_WORDS, seeded(cycle * 104729 + 31));
  const start = (((day % perCycle) + perCycle) % perCycle) * WORDS_PER_DAY;
  const official = Array.from({ length: WORDS_PER_DAY }, (_, i) => order[(start + i) % n]);
  // The word of the day can't be an article question (the answer is on the page),
  // so if it's in today's slice it becomes the meaning question instead.
  const todayAt = official.indexOf(today);
  if (todayAt >= 0) [official[todayAt], official[WORDS_PER_DAY - 1]] = [official[WORDS_PER_DAY - 1], official[todayAt]];
  const gCount = GRAMMAR_POOL.length;
  const officialGrammar = ((day % gCount) + gCount) % gCount;
  const gOrder = shuffled(
    GRAMMAR_POOL.map((_, i) => i),
    seeded(Math.floor(day / gCount) * 7919 + 13)
  );
  if (round <= 0) return { words: official, grammar: gOrder[officialGrammar] };

  const seenWords = new Set<DailyWord>([today, ...official]);
  const seenGrammar = new Set<number>([gOrder[officialGrammar]]);
  let picks = { words: official, grammar: gOrder[officialGrammar] };
  for (let r = 1; r <= round; r++) {
    const rand = seeded(day * 7919 + r * 104729 + 17);
    let fresh = DAILY_WORDS.filter((w) => !seenWords.has(w));
    if (fresh.length < WORDS_PER_DAY) {
      // Seen every word today: start over, still skipping the last round's words.
      seenWords.clear();
      seenWords.add(today);
      fresh = DAILY_WORDS.filter((w) => w !== today && !picks.words.includes(w));
    }
    let freshGrammar = GRAMMAR_POOL.map((_, i) => i).filter((i) => !seenGrammar.has(i));
    if (freshGrammar.length === 0) {
      seenGrammar.clear();
      freshGrammar = GRAMMAR_POOL.map((_, i) => i).filter((i) => i !== picks.grammar);
    }
    const words = shuffled(fresh, rand).slice(0, WORDS_PER_DAY);
    const grammar = freshGrammar[Math.floor(rand() * freshGrammar.length)];
    words.forEach((w) => seenWords.add(w));
    seenGrammar.add(grammar);
    picks = { words, grammar };
  }
  return picks;
}

/**
 * Five questions: three articles, one meaning, one grammar check from the guide.
 * Round 0 is the same for everyone on a day; higher rounds are fresh practice sets.
 */
export function dailyChallenge(key: string, round = 0): DailyQuestion[] {
  const rand = seeded(dayNumber(key) * 7919 + round * 7 + 17);
  const { words, grammar } = roundPicks(key, round);
  const today = wordOfTheDay(key);

  const articleQs: DailyQuestion[] = words.slice(0, 3).map((word) => ({
    kind: "article",
    prompt: `___ ${word.noun}`,
    hint: word.en,
    options: [...ARTICLES],
    answer: ARTICLES.indexOf(word.article),
    explanation: `It's ${wordLabel(word)}. ${word.sentenceDe}`,
    learnMore: { label: "der, die, das guide", href: grammarTopicPath("der-die-das") },
  }));

  const target = words[3];
  const distractors = shuffled(
    DAILY_WORDS.filter((x) => x !== today && !words.includes(x) && x.en !== target.en),
    rand
  ).slice(0, 3);
  const meaningOptions = shuffled([target, ...distractors], rand);
  const meaningQ: DailyQuestion = {
    kind: "meaning",
    prompt: `What does „${wordLabel(target)}“ mean?`,
    options: meaningOptions.map((x) => x.en),
    answer: meaningOptions.indexOf(target),
    explanation: `${target.sentenceDe} (${target.sentenceEn})`,
  };

  const { topic, q } = GRAMMAR_POOL[grammar];
  const grammarQ: DailyQuestion = {
    kind: "grammar",
    prompt: q.prompt,
    options: [...q.options],
    answer: q.answer,
    explanation: q.explanation,
    learnMore: { label: topic.title, href: grammarTopicPath(topic.slug) },
  };

  return [...articleQs, meaningQ, grammarQ];
}

// ── Progress and streak ────────────────────────────────────────────────────

export const DAILY_STORAGE_KEY = "deutschpro:daily";
/** Fired on window when daily progress changes, so the header badge updates. */
export const DAILY_EVENT = "deutschpro:daily-change";

const dayEntrySchema = z.object({
  /** Correct answers in the day's challenge, once finished. */
  score: z.number().int().min(0).max(CHALLENGE_SIZE).optional(),
  word: z.boolean().optional(),
  review: z.boolean().optional(),
});
const progressSchema = z.object({
  v: z.literal(1),
  days: z.record(z.string().regex(KEY_RE), dayEntrySchema),
});

export type DayEntry = z.infer<typeof dayEntrySchema>;
export type DailyProgress = z.infer<typeof progressSchema>;

export const emptyProgress = (): DailyProgress => ({ v: 1, days: {} });

export function parseProgress(raw: string | null): DailyProgress {
  if (!raw) return emptyProgress();
  try {
    const parsed = progressSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

/** Keeps the last 400 days so storage stays small. */
export function updateDay(progress: DailyProgress, key: string, patch: DayEntry): DailyProgress {
  const days = { ...progress.days, [key]: { ...progress.days[key], ...patch } };
  const keys = Object.keys(days).sort();
  for (const old of keys.slice(0, Math.max(0, keys.length - 400))) delete days[old];
  return { v: 1, days };
}

/** A day counts for the streak once its challenge is finished. */
const counts = (entry: DayEntry | undefined) => entry?.score !== undefined;

/**
 * Days in a row with a finished challenge, ending today, or yesterday when
 * today isn't done yet (so the streak doesn't look lost before the learner
 * has had a chance to practise).
 */
export function currentStreak(progress: DailyProgress, today: string): number {
  let key = counts(progress.days[today]) ? today : previousDayKey(today);
  let streak = 0;
  while (counts(progress.days[key])) {
    streak++;
    key = previousDayKey(key);
  }
  return streak;
}

export function bestStreak(progress: DailyProgress): number {
  const done = Object.keys(progress.days)
    .filter((k) => counts(progress.days[k]))
    .map(dayNumber)
    .sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  for (let i = 0; i < done.length; i++) {
    run = i > 0 && done[i] === done[i - 1] + 1 ? run + 1 : 1;
    best = Math.max(best, run);
  }
  return best;
}

export const DAILY_STEPS = 3;

export function stepsDone(entry: DayEntry | undefined): number {
  return [entry?.word, counts(entry), entry?.review].filter(Boolean).length;
}

export function loadProgress(): DailyProgress {
  try {
    return parseProgress(window.localStorage.getItem(DAILY_STORAGE_KEY));
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress: DailyProgress): void {
  try {
    window.localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Private mode or full storage: progress just isn't kept.
  }
  window.dispatchEvent(new Event(DAILY_EVENT));
}

// ── Flashcard reviews due across all word lists ────────────────────────────

export interface DueList {
  /** The word list's path, which is also its review scope, e.g. "/vocabulary/nurse". */
  href: string;
  due: number;
}

const REVIEW_PREFIX = reviewKey("");

/** Lists with flashcards due for review, most due first. */
export function dueReviewLists(entries: [string, string | null][], now: number): DueList[] {
  const lists: DueList[] = [];
  for (const [key, raw] of entries) {
    if (!key.startsWith(REVIEW_PREFIX)) continue;
    const href = key.slice(REVIEW_PREFIX.length);
    if (!href.startsWith("/")) continue;
    const due = Object.values(parseReviewStates(raw)).filter((s) => s.due <= now).length;
    if (due > 0) lists.push({ href, due });
  }
  return lists.sort((a, b) => b.due - a.due);
}

export function loadDueReviewLists(now: number): DueList[] {
  try {
    const store = window.localStorage;
    const entries: [string, string | null][] = [];
    for (let i = 0; i < store.length; i++) {
      const key = store.key(i);
      if (key) entries.push([key, store.getItem(key)]);
    }
    return dueReviewLists(entries, now);
  } catch {
    return [];
  }
}

/** A readable name for a word list path, e.g. "/vocabulary/nurse" → "Nurse". */
export function listName(href: string): string {
  const slug = href.split("/").filter(Boolean).pop() ?? "";
  const words = slug.replace(/-/g, " ");
  return words ? words[0].toUpperCase() + words.slice(1) : "Vocabulary";
}

export function shareDailyText(score: number, streak: number, url: string): string {
  const fire = streak > 1 ? ` 🔥 ${streak}-day streak.` : "";
  return `I got ${score}/${CHALLENGE_SIZE} in today's WortSchicht German challenge.${fire} Try today's 5 questions, free: ${url}`;
}
