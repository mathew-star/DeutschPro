import type { SiteLang } from "@/lib/public/site-langs";

type Translated = Record<Exclude<SiteLang, "en">, string>;

/**
 * Profession names in each site language, keyed by the profession's slug. Professions live in
 * the database with English and German names only; a slug missing here falls back to English.
 */
export const PROFESSION_NAMES: Record<string, Translated> = {
  "automotive-technician": { ml: "ഓട്ടോമോട്ടീവ് ടെക്നീഷ്യൻ", tr: "Oto teknisyeni", bs: "Automehaničar" },
  bakery: { ml: "ബേക്കറി", tr: "Fırıncılık", bs: "Pekara" },
  chef: { ml: "ഷെഫ്", tr: "Aşçı", bs: "Kuhar" },
  "civil-engineer": { ml: "സിവിൽ എഞ്ചിനീയർ", tr: "İnşaat mühendisi", bs: "Građevinski inženjer" },
  doctor: { ml: "ഡോക്ടർ", tr: "Doktor", bs: "Ljekar" },
  "driving-test": { ml: "ഡ്രൈവിംഗ് ടെസ്റ്റ്", tr: "Ehliyet sınavı", bs: "Vozački ispit" },
  educator: { ml: "ചൈൽഡ്‌കെയർ എജ്യുക്കേറ്റർ", tr: "Çocuk eğitimcisi", bs: "Odgajatelj" },
  electrician: { ml: "ഇലക്ട്രീഷ്യൻ", tr: "Elektrikçi", bs: "Električar" },
  "fashion-textile": { ml: "ഫാഷൻ & ടെക്സ്റ്റൈൽ", tr: "Moda ve tekstil", bs: "Moda i tekstil" },
  "hvac-technician": { ml: "HVAC ടെക്നീഷ്യൻ", tr: "İklimlendirme teknisyeni", bs: "Serviser klime i grijanja" },
  nurse: { ml: "നഴ്സ്", tr: "Hemşire", bs: "Medicinska sestra" },
  pharmacist: { ml: "ഫാർമസിസ്റ്റ്", tr: "Eczacı", bs: "Farmaceut" },
  physiotherapist: { ml: "ഫിസിയോതെറാപ്പിസ്റ്റ്", tr: "Fizyoterapist", bs: "Fizioterapeut" },
  plumber: { ml: "പ്ലംബർ", tr: "Tesisatçı", bs: "Vodoinstalater" },
  "professional-truck-driver": { ml: "ട്രക്ക് ഡ്രൈവർ", tr: "Tır şoförü", bs: "Vozač kamiona" },
  "renting-a-flat": { ml: "വീട് വാടകയ്ക്ക് എടുക്കൽ", tr: "Ev kiralama", bs: "Iznajmljivanje stana" },
  "software-developer": { ml: "സോഫ്റ്റ്‌വെയർ ഡെവലപ്പർ", tr: "Yazılım geliştirici", bs: "Programer" },
};

/**
 * Entries in the profession list that are topics rather than jobs, such as the driving test. Their
 * names are not people, so headings read "German for renting a flat", not "German for Renting a flats".
 */
export const TOPIC_SLUGS: ReadonlySet<string> = new Set(["bakery", "driving-test", "renting-a-flat"]);

export function isTopic(slug: string): boolean {
  return TOPIC_SLUGS.has(slug);
}

/** The profession's name in `lang`, or its English name when there is no translation. */
export function professionName(slug: string, en: string, lang: SiteLang): string {
  return lang === "en" ? en : (PROFESSION_NAMES[slug]?.[lang] ?? en);
}
