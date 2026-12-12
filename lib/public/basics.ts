import type { GrammarQuestion } from "@/lib/public/grammar";

/**
 * German basics (/basics): the alphabet with Ä Ö Ü ß, and numbers, with
 * browser audio. Aimed at A1 beginners and at people searching for
 * "German alphabet pronunciation" or "German numbers 1 to 100".
 */

export const BASICS_PATH = "/basics";

export interface AlphabetLetter {
  letter: string;
  /** Rough sound for English speakers, e.g. "beh". */
  sound: string;
  /** What the speech voice reads out. */
  say: string;
  example: string;
  exampleEn: string;
  /** Extra letters: umlauts and ß. */
  special?: boolean;
}

const l = (letter: string, sound: string, example: string, exampleEn: string, say = letter): AlphabetLetter => ({
  letter,
  sound,
  say,
  example,
  exampleEn,
});

export const ALPHABET: readonly AlphabetLetter[] = [
  l("A", "ah", "Arzt", "doctor"),
  l("B", "beh", "Blut", "blood"),
  l("C", "tseh", "Chef", "boss"),
  l("D", "deh", "Dienst", "shift, duty"),
  l("E", "eh", "Essen", "food, meal"),
  l("F", "eff", "Fieber", "fever"),
  l("G", "geh", "Gesundheit", "health"),
  l("H", "hah", "Hand", "hand"),
  l("I", "ee", "Infusion", "IV drip"),
  l("J", "yot", "Jacke", "jacket"),
  l("K", "kah", "Krankenhaus", "hospital"),
  l("L", "ell", "Labor", "laboratory"),
  l("M", "emm", "Medikament", "medicine"),
  l("N", "enn", "Notfall", "emergency"),
  l("O", "oh", "Operation", "surgery"),
  l("P", "peh", "Patient", "patient"),
  l("Q", "koo", "Qualität", "quality"),
  l("R", "err (from the throat)", "Rücken", "back (body)"),
  l("S", "ess", "Schicht", "shift"),
  l("T", "teh", "Tablette", "tablet, pill"),
  l("U", "oo", "Uhr", "clock, o'clock"),
  l("V", "fow", "Verband", "bandage"),
  l("W", "veh", "Wasser", "water"),
  l("X", "iks", "Taxi", "taxi"),
  l("Y", "üp-see-lon", "Yoga", "yoga", "Ypsilon"),
  l("Z", "tset", "Zimmer", "room"),
];

export const SPECIAL_LETTERS: readonly AlphabetLetter[] = [
  { ...l("Ä", "eh, like “air”", "Ärztin", "female doctor", "Ä"), special: true },
  { ...l("Ö", "say “eh” with round lips", "Öl", "oil", "Ö"), special: true },
  { ...l("Ü", "say “ee” with round lips", "Übergabe", "handover", "Ü"), special: true },
  { ...l("ß", "es-tset (a sharp “ss”)", "Straße", "street", "Eszett"), special: true },
];

/** Letters that sound different from English and trip learners up most. */
export const ALPHABET_TIPS: readonly string[] = [
  "W sounds like an English “v”: Wasser = “vasser”.",
  "V usually sounds like “f”: Verband = “ferband”.",
  "Z sounds like “ts”: Zimmer = “tsimmer”.",
  "J sounds like “y”: Jacke = “yacke”.",
  "E and I swap compared with English: E is “eh”, I is “ee”. Practise them when you spell your name.",
];

const ONES = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"];
const TEENS = [
  "zehn",
  "elf",
  "zwölf",
  "dreizehn",
  "vierzehn",
  "fünfzehn",
  "sechzehn",
  "siebzehn",
  "achtzehn",
  "neunzehn",
];
const TENS = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];

export const MAX_NUMBER = 999_999;

/** 1–99, with "ein" instead of "eins" before "und" (einundzwanzig). */
function underHundred(n: number): string {
  if (n < 10) return ONES[n];
  if (n < 20) return TEENS[n - 10];
  const ten = TENS[Math.floor(n / 10)];
  const one = n % 10;
  if (one === 0) return ten;
  return `${one === 1 ? "ein" : ONES[one]}und${ten}`;
}

/** 1–999 written as one word, e.g. 345 → dreihundertfünfundvierzig. */
function underThousand(n: number): string {
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  const head = hundreds === 0 ? "" : `${hundreds === 1 ? "" : ONES[hundreds]}hundert`;
  if (rest === 0) return head;
  return head + underHundred(rest);
}

/**
 * A whole number 0–999 999 written in German, as one word the way Germans
 * write it: 21 → einundzwanzig, 1234 → tausendzweihundertvierunddreißig.
 * "einhundert" and "eintausend" are also correct; the short forms are more common.
 */
export function germanNumber(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > MAX_NUMBER) throw new RangeError(`Number out of range: ${n}`);
  if (n === 0) return "null";
  const thousands = Math.floor(n / 1000);
  const rest = n % 1000;
  // Before "tausend", a final "eins" becomes "ein": einundzwanzigtausend, hunderteintausend.
  const multiplier = thousands === 1 ? "" : underThousand(thousands).replace(/eins$/, "ein");
  const head = thousands === 0 ? "" : `${multiplier}tausend`;
  return rest === 0 ? head : head + underThousand(rest);
}

/** Numbers shown in the tables on the page. */
export const NUMBERS_0_TO_20 = Array.from({ length: 21 }, (_, i) => i);
export const TENS_20_TO_100 = [20, 30, 40, 50, 60, 70, 80, 90, 100];
export const BIG_NUMBERS = [100, 101, 200, 250, 500, 999, 1000, 1500, 2026, 10000];

/** Real-life uses of numbers at work, each with an example sentence. */
export const NUMBERS_AT_WORK: readonly { label: string; de: string; en: string }[] = [
  { label: "Time", de: "Die Übergabe ist um halb sieben.", en: "The handover is at half past six (6:30)." },
  { label: "Blood pressure", de: "Der Blutdruck ist hundertzwanzig zu achtzig.", en: "Blood pressure is 120 over 80." },
  { label: "Room", de: "Der Patient liegt in Zimmer dreiundzwanzig.", en: "The patient is in room 23." },
  {
    label: "Phone number",
    de: "Meine Nummer ist null eins fünf zwei …",
    en: "Germans read phone numbers digit by digit.",
  },
];

export const BASICS_QUIZ: GrammarQuestion[] = [
  {
    prompt: "How do you say the letter W in German?",
    options: ["“double-u”", "“veh”", "“weh”", "“fow”"],
    answer: 1,
    explanation: "W sounds like an English v: “veh”. So Wasser sounds like “vasser”.",
  },
  {
    prompt: "Which word starts with an umlaut?",
    options: ["Arzt", "Übergabe", "Uhr", "Operation"],
    answer: 1,
    explanation: "Ü is an umlaut. Übergabe (handover) starts with Ü; Uhr starts with a normal U.",
  },
  {
    prompt: "What is 21 in German?",
    options: ["zwanzigeins", "einsundzwanzig", "einundzwanzig", "zwanzigundeins"],
    answer: 2,
    explanation: "Germans say the ones first: ein-und-zwanzig (“one and twenty”). Before “und”, eins becomes ein.",
  },
  {
    prompt: "Which number is „siebenundvierzig“?",
    options: ["74", "47", "17", "407"],
    answer: 1,
    explanation: "sieben (7) und vierzig (40) = 47. Read it backwards: the ones come first.",
  },
  {
    prompt: "How do you write 16 in German?",
    options: ["sechszehn", "sechzehn", "sechsehn", "sechzig"],
    answer: 1,
    explanation: "16 is sechzehn: the “s” of sechs drops. Same for 60: sechzig. Also 17 = siebzehn.",
  },
  {
    prompt: "The patient is in „Zimmer zweihundertzwölf“. Which room?",
    options: ["221", "212", "2012", "202"],
    answer: 1,
    explanation: "zweihundert (200) + zwölf (12) = 212.",
  },
];
