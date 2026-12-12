/**
 * The "Say it" challenge (/challenge): long German workplace words built up
 * one piece at a time, the same way our Instagram reels do it. Learners listen
 * to each step, then record themselves saying the full word and a real
 * sentence. The browser's speech recognition hears them and we score how close
 * it was. Everything runs in the browser; nothing is sent to our server.
 */

export const CHALLENGE_PATH = "/challenge";

export interface ChainStep {
  /** The German word at this step, e.g. "Krankenhaus". */
  de: string;
  en: string;
}

export interface SayItChallenge {
  slug: string;
  word: string;
  en: string;
  trade: string;
  /** Shown as a label on the challenge card. */
  badge?: string;
  steps: readonly ChainStep[];
  sentenceDe: string;
  sentenceEn: string;
  /** Why the word matters at work, one short line. */
  context: string;
}

const step = (de: string, en: string): ChainStep => ({ de, en });

export const CHALLENGES: readonly SayItChallenge[] = [
  {
    slug: "krankenversicherungskarte",
    word: "Krankenversicherungskarte",
    en: "health insurance card",
    trade: "Nursing",
    badge: "From our reel",
    steps: [
      step("Kranken", "sick"),
      step("Krankenhaus", "hospital"),
      step("Krankenversicherung", "health insurance"),
      step("Krankenversicherungskarte", "health insurance card"),
    ],
    sentenceDe: "Haben Sie Ihre Krankenversicherungskarte dabei?",
    sentenceEn: "Do you have your health insurance card with you?",
    context: "Reception asks every patient this. The small “s” glues the words together.",
  },
  {
    slug: "arbeitsunfaehigkeitsbescheinigung",
    word: "Arbeitsunfähigkeitsbescheinigung",
    en: "sick note (doctor's certificate)",
    trade: "Every job",
    steps: [
      step("Arbeit", "work"),
      step("arbeitsunfähig", "unfit for work"),
      step("Arbeitsunfähigkeit", "incapacity for work"),
      step("Arbeitsunfähigkeitsbescheinigung", "sick note"),
    ],
    sentenceDe: "Ich brauche eine Arbeitsunfähigkeitsbescheinigung.",
    sentenceEn: "I need a sick note.",
    context: "When you are ill, your employer needs this paper. Most people just say „AU“.",
  },
  {
    slug: "blutdruckmessgeraet",
    word: "Blutdruckmessgerät",
    en: "blood pressure monitor",
    trade: "Nursing",
    steps: [
      step("Blut", "blood"),
      step("Blutdruck", "blood pressure"),
      step("Blutdruckmessgerät", "blood pressure monitor"),
    ],
    sentenceDe: "Wo ist das Blutdruckmessgerät?",
    sentenceEn: "Where is the blood pressure monitor?",
    context: "You will measure blood pressure on every shift.",
  },
  {
    slug: "haendedesinfektionsmittel",
    word: "Händedesinfektionsmittel",
    en: "hand sanitiser",
    trade: "Nursing",
    steps: [
      step("Hände", "hands"),
      step("Händedesinfektion", "hand disinfection"),
      step("Händedesinfektionsmittel", "hand sanitiser"),
    ],
    sentenceDe: "Bitte benutzen Sie das Händedesinfektionsmittel.",
    sentenceEn: "Please use the hand sanitiser.",
    context: "Hygiene rules on every ward start with this word.",
  },
];

export function challengePath(slug: string): string {
  return `${CHALLENGE_PATH}/${slug}`;
}

export function findChallenge(slug: string): SayItChallenge | undefined {
  return CHALLENGES.find((c) => c.slug === slug);
}

/**
 * Lower-cases and keeps letters only, so "Krankenversicherungs-Karte",
 * "krankenversicherungs karte" and "Krankenversicherungskarte." all match.
 * ß and umlauts are folded because recognisers spell them inconsistently.
 */
export function normalizeSpeech(text: string): string {
  return text
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/[^a-z]/g, "");
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

/** How close what was heard is to the target, 0–100. */
export function speechScore(target: string, heard: string): number {
  const a = normalizeSpeech(target);
  const b = normalizeSpeech(heard);
  if (!a || !b) return 0;
  const distance = levenshtein(a, b);
  return Math.max(0, Math.round((1 - distance / Math.max(a.length, b.length)) * 100));
}

/** Best score across the recogniser's alternatives, with the text it heard. */
export function bestAttempt(target: string, alternatives: readonly string[]): { score: number; heard: string } {
  let best = { score: 0, heard: alternatives[0] ?? "" };
  for (const heard of alternatives) {
    const score = speechScore(target, heard);
    if (score > best.score) best = { score, heard };
  }
  return best;
}

export function scoreVerdict(score: number): { title: string; note: string } {
  if (score >= 90)
    return {
      title: "Perfekt! 🎉",
      note: "A German colleague would understand you straight away.",
    };
  if (score >= 75)
    return {
      title: "Sehr gut! 👏",
      note: "Very close. Listen once more and try again for 90+.",
    };
  if (score >= 50)
    return {
      title: "Fast! 💪",
      note: "Nearly there. Go step by step, then say it slowly.",
    };
  return {
    title: "Noch einmal! 🔁",
    note: "Listen to each step, then try again a little slower.",
  };
}

export function shareChallengeText(challenge: SayItChallenge, score: number, url: string): string {
  return `I scored ${score}% saying „${challenge.word}“ (${challenge.en}) in the WortSchicht German challenge 🇩🇪 Can you beat me? ${url}`;
}

/**
 * Splits step `upTo` into the pieces earlier steps contributed, e.g.
 * Krankenversicherung → [Kranken (step 0), versicherung (step 2)]. Steps that
 * are a side branch (Krankenhaus) are skipped because the word doesn't start
 * with them. Used to colour each piece and to wrap long words between pieces.
 */
export function stepPieces(steps: readonly ChainStep[], upTo: number): { text: string; step: number }[] {
  const target = steps[upTo].de;
  const pieces: { text: string; step: number }[] = [];
  let covered = 0;
  for (let i = 0; i <= upTo; i++) {
    const de = steps[i].de;
    if (de.length > covered && target.toLowerCase().startsWith(de.toLowerCase())) {
      pieces.push({ text: target.slice(covered, de.length), step: i });
      covered = de.length;
    }
  }
  if (covered < target.length) pieces.push({ text: target.slice(covered), step: upTo });
  return pieces;
}

/** The full word split where its steps join, so long words wrap at a sensible place. */
export function wordPieces(challenge: SayItChallenge): string[] {
  return stepPieces(challenge.steps, challenge.steps.length - 1).map((p) => p.text);
}
