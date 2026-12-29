import { addDays } from "@/lib/daily/day";
import { DAILY_PATH } from "@/lib/public/daily";
import { DAILY_FOR_IDLE_DAYS, idleDays } from "@/lib/push/schedule";
import type { SiteLang } from "@/lib/public/site-langs";

/**
 * The text of a daily reminder. Pure: everything it needs comes in.
 * Copy stays short: Android shows about two lines of body text.
 */

export interface ReminderContext {
  day: string;
  lastPracticeDay: string | null;
  engagedDay: string;
  streak: number;
  dueCount: number;
  word: { article: string; noun: string; en: string } | null;
  /** The learner's site language. The German word stays German and its meaning stays English. */
  lang?: SiteLang;
}

export interface ReminderMessage {
  title: string;
  body: string;
  /** Same-origin path; the service worker refuses anything else. */
  url: string;
  /** A newer daily reminder replaces an unread older one. */
  tag: string;
}

export const REMINDER_URL = `${DAILY_PATH}?src=push`;
const MAX_BODY = 160;
/** A streak this long is worth naming; shorter ones read as pressure, not progress. */
const STREAK_WORTH_NAMING = 3;

interface ReminderCopy {
  todayWord: (label: string, en: string) => string;
  newWord: string;
  toReview: (n: number) => string;
  idleTitle: string;
  idleBody: string;
  streakTitle: (n: number) => string;
  quick: string;
  ready: string;
  defaultTitle: string;
  defaultBody: string;
}

/** The same wording as the site's phrasebook uses for streaks and reviews in each language. */
const COPY: Record<SiteLang, ReminderCopy> = {
  en: {
    todayWord: (label, en) => `Today's word: ${label} (${en}).`,
    newWord: "A new word is waiting.",
    toReview: (n) => (n === 1 ? "1 word to review." : `${n} words to review.`),
    idleTitle: "Your German is waiting",
    idleBody: "Two minutes gets you back in.",
    streakTitle: (n) => `🔥 Keep your ${n}-day streak`,
    quick: "Five quick questions, about 2 minutes.",
    ready: "Your 5 questions for today are ready (2 min).",
    defaultTitle: "Your daily German is ready",
    defaultBody: "A new word and five quick questions, about 2 minutes.",
  },
  ml: {
    todayWord: (label, en) => `ഇന്നത്തെ വാക്ക്: ${label} (${en}).`,
    newWord: "പുതിയൊരു വാക്ക് കാത്തിരിക്കുന്നു.",
    toReview: (n) => (n === 1 ? "ആവർത്തിക്കാൻ 1 വാക്ക്." : `ആവർത്തിക്കാൻ ${n} വാക്കുകൾ.`),
    idleTitle: "നിങ്ങളുടെ ജർമ്മൻ കാത്തിരിക്കുന്നു",
    idleBody: "തിരിച്ചുവരാൻ രണ്ട് മിനിറ്റ് മതി.",
    streakTitle: (n) => `🔥 നിങ്ങളുടെ ${n} ദിവസത്തെ സ്ട്രീക്ക് നിലനിർത്തൂ`,
    quick: "അഞ്ച് ചെറിയ ചോദ്യങ്ങൾ, ഏകദേശം 2 മിനിറ്റ്.",
    ready: "ഇന്നത്തെ 5 ചോദ്യങ്ങൾ തയ്യാർ (2 മിനിറ്റ്).",
    defaultTitle: "ഇന്നത്തെ ജർമ്മൻ തയ്യാർ",
    defaultBody: "ഒരു പുതിയ വാക്കും അഞ്ച് ചെറിയ ചോദ്യങ്ങളും, ഏകദേശം 2 മിനിറ്റ്.",
  },
  tr: {
    todayWord: (label, en) => `Bugünün kelimesi: ${label} (${en}).`,
    newWord: "Yeni bir kelime seni bekliyor.",
    toReview: (n) => `Tekrar edilecek ${n} kelime.`,
    idleTitle: "Almancan seni bekliyor",
    idleBody: "Geri dönmek için iki dakika yeter.",
    streakTitle: (n) => `🔥 ${n} günlük serini koru`,
    quick: "Beş kısa soru, yaklaşık 2 dakika.",
    ready: "Bugünkü 5 sorun hazır (2 dk).",
    defaultTitle: "Günlük Almancan hazır",
    defaultBody: "Yeni bir kelime ve beş kısa soru, yaklaşık 2 dakika.",
  },
  bs: {
    todayWord: (label, en) => `Današnja riječ: ${label} (${en}).`,
    newWord: "Čeka vas nova riječ.",
    // "riječ" for 1, 21, 31…; "riječi" otherwise.
    toReview: (n) => `Za ponavljanje: ${n} ${n % 10 === 1 && n % 100 !== 11 ? "riječ" : "riječi"}.`,
    idleTitle: "Vaš njemački vas čeka",
    idleBody: "Dvije minute su dovoljne da se vratite.",
    streakTitle: (n) => `🔥 Sačuvajte niz od ${n} dana`,
    quick: "Pet kratkih pitanja, oko 2 minute.",
    ready: "Vaših 5 pitanja za danas je spremno (2 min).",
    defaultTitle: "Vaš dnevni njemački je spreman",
    defaultBody: "Nova riječ i pet kratkih pitanja, oko 2 minute.",
  },
  hi: {
    todayWord: (label, en) => `आज का शब्द: ${label} (${en})।`,
    newWord: "एक नया शब्द आपका इंतज़ार कर रहा है।",
    toReview: (n) => (n === 1 ? "रिव्यू के लिए 1 शब्द।" : `रिव्यू के लिए ${n} शब्द।`),
    idleTitle: "आपकी जर्मन आपका इंतज़ार कर रही है",
    idleBody: "वापस आने के लिए दो मिनट काफ़ी हैं।",
    streakTitle: (n) => `🔥 अपनी ${n} दिन की स्ट्रीक बनाए रखें`,
    quick: "पाँच छोटे सवाल, लगभग 2 मिनट।",
    ready: "आज के आपके 5 सवाल तैयार हैं (2 मिनट)।",
    defaultTitle: "आपकी आज की जर्मन तैयार है",
    defaultBody: "एक नया शब्द और पाँच छोटे सवाल, लगभग 2 मिनट।",
  },
};

function clip(text: string): string {
  return text.length <= MAX_BODY ? text : `${text.slice(0, MAX_BODY - 1).trimEnd()}…`;
}

export function composeReminder(ctx: ReminderContext): ReminderMessage {
  const c = COPY[ctx.lang ?? "en"] ?? COPY.en;
  const label = ctx.word ? `${ctx.word.article} ${ctx.word.noun}` : null;
  const wordLine = ctx.word && label ? c.todayWord(label, ctx.word.en) : c.newWord;
  const reviews = ctx.dueCount > 0 ? ` ${c.toReview(ctx.dueCount)}` : "";
  const streakAlive = ctx.streak > 0 && ctx.lastPracticeDay === addDays(ctx.day, -1);
  const base = { url: REMINDER_URL, tag: "daily-reminder" };

  if (idleDays(ctx.day, ctx.engagedDay, ctx.lastPracticeDay) > DAILY_FOR_IDLE_DAYS) {
    return { ...base, title: c.idleTitle, body: clip(`${wordLine} ${c.idleBody}`) };
  }

  if (streakAlive && ctx.streak >= STREAK_WORTH_NAMING) {
    return { ...base, title: c.streakTitle(ctx.streak), body: clip(`${wordLine} ${c.quick}${reviews}`) };
  }

  if (ctx.word && label) {
    return { ...base, title: label, body: clip(`${ctx.word.en} · ${c.ready}${reviews}`) };
  }

  return { ...base, title: c.defaultTitle, body: clip(`${c.defaultBody}${reviews}`) };
}
