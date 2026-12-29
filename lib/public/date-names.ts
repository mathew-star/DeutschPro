import type { SiteLang } from "@/lib/public/site-langs";

/**
 * Month and weekday names for the site languages. Written out because some
 * browsers report Bosnian support but print "M01" for month names.
 */
const MONTHS: Record<SiteLang, string[]> = {
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  ml: [
    "ജനുവരി",
    "ഫെബ്രുവരി",
    "മാർച്ച്",
    "ഏപ്രിൽ",
    "മേയ്",
    "ജൂൺ",
    "ജൂലൈ",
    "ഓഗസ്റ്റ്",
    "സെപ്റ്റംബർ",
    "ഒക്ടോബർ",
    "നവംബർ",
    "ഡിസംബർ",
  ],
  tr: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
  bs: [
    "januar",
    "februar",
    "mart",
    "april",
    "maj",
    "juni",
    "juli",
    "august",
    "septembar",
    "oktobar",
    "novembar",
    "decembar",
  ],
  hi: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
};

/** Monday first. */
const WEEKDAYS: Record<SiteLang, string[]> = {
  en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  ml: ["തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി", "ഞായർ"],
  tr: ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"],
  bs: ["ponedjeljak", "utorak", "srijeda", "četvrtak", "petak", "subota", "nedjelja"],
  hi: ["सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार", "रविवार"],
};

/** 0 = January. */
export function monthName(month: number, lang: SiteLang): string {
  return MONTHS[lang][month];
}

/** 0 = Monday. */
export function weekdayName(day: number, lang: SiteLang): string {
  return WEEKDAYS[lang][day];
}

/** Weekday of a "YYYY-MM-DD" day key, Monday = 0. */
export function weekdayOfKey(key: string): number {
  return (new Date(`${key}T00:00:00Z`).getUTCDay() + 6) % 7;
}

/** "Sunday, 20 December" in the learner's language (the order each language uses). */
export function longDate(key: string, lang: SiteLang): string {
  const d = new Date(`${key}T00:00:00Z`);
  const day = d.getUTCDate();
  const wd = weekdayName(weekdayOfKey(key), lang);
  const month = monthName(d.getUTCMonth(), lang);
  if (lang === "en") return `${wd} ${day} ${month}`;
  if (lang === "tr") return `${day} ${month}, ${wd}`;
  if (lang === "bs") return `${wd}, ${day}. ${month}`;
  if (lang === "hi") return `${day} ${month}, ${wd}`;
  return `${month} ${day}, ${wd}`;
}

/** "December 2026" in the learner's language (local time). */
export function monthYear(date: Date, lang: SiteLang): string {
  return `${monthName(date.getMonth(), lang)} ${date.getFullYear()}`;
}

/** "20 December 2026" in the learner's language, in that language's order (local time). */
export function dayMonthYear(date: Date, lang: SiteLang): string {
  const day = date.getDate();
  const month = monthName(date.getMonth(), lang);
  const year = date.getFullYear();
  if (lang === "bs") return `${day}. ${month} ${year}.`;
  if (lang === "ml") return `${month} ${day}, ${year}`;
  return `${day} ${month} ${year}`;
}

const MONTHS_SHORT: Record<SiteLang, string[]> = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  ml: ["ജനു", "ഫെബ്രു", "മാർ", "ഏപ്രി", "മേയ്", "ജൂൺ", "ജൂലൈ", "ഓഗ", "സെപ്", "ഒക്ടോ", "നവം", "ഡിസം"],
  tr: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
  bs: ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"],
  hi: ["जन", "फ़र", "मार्च", "अप्रै", "मई", "जून", "जुला", "अग", "सितं", "अक्टू", "नवं", "दिसं"],
};

/** Short month name for tight labels; 0 = January. */
export function monthShort(month: number, lang: SiteLang): string {
  return MONTHS_SHORT[lang][month];
}
