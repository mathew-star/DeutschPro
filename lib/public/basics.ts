import type { GrammarQuestion } from "@/lib/public/grammar";

/**
 * German basics (/basics): the alphabet with Ä Ö Ü ß, numbers, the days
 * of the week, and the months and seasons, with browser audio. Aimed at A1 beginners and at people searching for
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

export interface Weekday {
  /** German name. All days are masculine: der Montag. */
  de: string;
  en: string;
  /** Rough sound for English speakers; the stressed part in capitals. */
  sound: string;
  /** Two-letter short form used on timetables and shift plans. */
  short: string;
  weekend?: boolean;
}

export const WEEKDAYS: readonly Weekday[] = [
  { de: "Montag", en: "Monday", sound: "MOHN-tahk", short: "Mo" },
  { de: "Dienstag", en: "Tuesday", sound: "DEENS-tahk", short: "Di" },
  { de: "Mittwoch", en: "Wednesday", sound: "MIT-vokh", short: "Mi" },
  { de: "Donnerstag", en: "Thursday", sound: "DON-ers-tahk", short: "Do" },
  { de: "Freitag", en: "Friday", sound: "FRY-tahk", short: "Fr" },
  { de: "Samstag", en: "Saturday", sound: "ZAMS-tahk", short: "Sa", weekend: true },
  { de: "Sonntag", en: "Sunday", sound: "ZON-tahk", short: "So", weekend: true },
];

/** How days are used in sentences, each with an example. */
export const DAYS_IN_USE: readonly { label: string; de: string; en: string }[] = [
  { label: "On a day: am", de: "Am Montag habe ich Frühdienst.", en: "On Monday I have the early shift." },
  { label: "Every week: -s", de: "Ich arbeite montags und freitags.", en: "I work on Mondays and Fridays." },
  { label: "The weekend", de: "Am Wochenende habe ich frei.", en: "I am off at the weekend." },
  {
    label: "Today, tomorrow",
    de: "Heute ist Dienstag, morgen ist Mittwoch.",
    en: "Today is Tuesday, tomorrow is Wednesday.",
  },
];

/** Things about the days that trip learners up. */
export const DAY_TIPS: readonly string[] = [
  "All days are masculine: der Montag. So you say am (an dem) Montag.",
  "Add -s and a small letter for “every”: montags = on Mondays, sonntags = on Sundays.",
  "Mittwoch means “mid-week”. It is the only day that does not end in -tag.",
  "In the north you may hear Sonnabend for Samstag (Saturday). Both are correct.",
  "Shift plans use short forms: Mo, Di, Mi, Do, Fr, Sa, So.",
];

export type Season = "winter" | "spring" | "summer" | "autumn";

export interface Month {
  /** German name. All months are masculine: der Januar. */
  de: string;
  en: string;
  /** Rough sound for English speakers; the stressed part in capitals. */
  sound: string;
  /** Short form used on calendars and forms. */
  short: string;
  season: Season;
}

export const MONTHS: readonly Month[] = [
  { de: "Januar", en: "January", sound: "YAH-noo-ar", short: "Jan.", season: "winter" },
  { de: "Februar", en: "February", sound: "FAY-broo-ar", short: "Feb.", season: "winter" },
  { de: "März", en: "March", sound: "mairts", short: "März", season: "spring" },
  { de: "April", en: "April", sound: "ah-PRIL", short: "Apr.", season: "spring" },
  { de: "Mai", en: "May", sound: "my", short: "Mai", season: "spring" },
  { de: "Juni", en: "June", sound: "YOO-nee", short: "Juni", season: "summer" },
  { de: "Juli", en: "July", sound: "YOO-lee", short: "Juli", season: "summer" },
  { de: "August", en: "August", sound: "ow-GOOST", short: "Aug.", season: "summer" },
  { de: "September", en: "September", sound: "zep-TEM-ber", short: "Sept.", season: "autumn" },
  { de: "Oktober", en: "October", sound: "ok-TOH-ber", short: "Okt.", season: "autumn" },
  { de: "November", en: "November", sound: "no-VEM-ber", short: "Nov.", season: "autumn" },
  { de: "Dezember", en: "December", sound: "deh-TSEM-ber", short: "Dez.", season: "winter" },
];

/** Background tint and text colour for each season, shared by the month tiles and the season legend. */
export const SEASON_STYLE: Record<Season, { bg: string; ink: string; emoji: string }> = {
  winter: { bg: "#EAF6FD", ink: "#0B6A93", emoji: "❄️" },
  spring: { bg: "#EAF9F1", ink: "#13774A", emoji: "🌱" },
  summer: { bg: "#FFF1EC", ink: "#B83A17", emoji: "☀️" },
  autumn: { bg: "#FDF3E4", ink: "#8E5408", emoji: "🍂" },
};

/** The four seasons, in the order of the year as Germans list them. */
export const SEASONS: readonly { id: Season; de: string; en: string; months: string }[] = [
  { id: "spring", de: "der Frühling", en: "spring", months: "März – Mai" },
  { id: "summer", de: "der Sommer", en: "summer", months: "Juni – August" },
  { id: "autumn", de: "der Herbst", en: "autumn", months: "September – November" },
  { id: "winter", de: "der Winter", en: "winter", months: "Dezember – Februar" },
];

/** How months are used in sentences, each with an example. */
export const MONTHS_IN_USE: readonly { label: string; de: string; en: string }[] = [
  { label: "In a month: im", de: "Ich fange im Oktober an.", en: "I start in October." },
  {
    label: "On a date: am",
    de: "Mein Termin ist am dritten März.",
    en: "My appointment is on the 3rd of March. Written: am 3. März.",
  },
  { label: "From … to …", de: "Der Kurs geht von Januar bis Juni.", en: "The course runs from January to June." },
  { label: "Seasons: im", de: "Im Winter arbeite ich oft nachts.", en: "In winter I often work nights." },
];

/** Things about months and dates that trip learners up. */
export const MONTH_TIPS: readonly string[] = [
  "All months are masculine: der Januar, der Mai. That is why you say im (in dem) Mai.",
  "Germans write the day first: 15.12.2026 is the 15th of December 2026, not a typo.",
  "Juni and Juli sound alike. On the phone Germans often say „Juno“ and „Julei“ so nobody mixes them up.",
  "März has an umlaut. Without one, write Maerz.",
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
  {
    prompt: "Which word goes in the gap? „Ich habe ___ August Urlaub.“",
    options: ["am", "um", "im", "an"],
    answer: 2,
    explanation: "Use im with months and seasons: im August, im Winter. Use am with a date: am 5. August.",
  },
  {
    prompt: "What does 03.05.2027 mean on a German form?",
    options: ["5 March 2027", "3 May 2027", "3 March 2027", "5 May 2027"],
    answer: 1,
    explanation: "Germans write the day first, then the month: 03.05. is the 3rd of May (am dritten Mai).",
  },
  {
    prompt: "Which month is „Dezember“?",
    options: ["October", "November", "December", "September"],
    answer: 2,
    explanation: "Dezember is December. The Z sounds like “ts”: deh-TSEM-ber.",
  },
  {
    prompt: "Which word goes in the gap? „___ Freitag habe ich Nachtdienst.“",
    options: ["Im", "Am", "Um", "In"],
    answer: 1,
    explanation: "Use am with days: am Freitag, am Wochenende. Use im with months: im Mai.",
  },
  {
    prompt: "Your shift plan says „Mi“. Which day is it?",
    options: ["Monday", "Wednesday", "Thursday", "Tuesday"],
    answer: 1,
    explanation: "Mi is Mittwoch (Wednesday). Mo = Montag, Di = Dienstag, Do = Donnerstag.",
  },
];
