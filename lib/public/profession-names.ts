import type { SiteLang } from "@/lib/public/site-langs";

type Translated = Record<Exclude<SiteLang, "en">, string>;

/**
 * Profession names in each site language, keyed by the profession's slug. Professions live in
 * the database with English and German names only; a slug missing here falls back to English.
 */
export const PROFESSION_NAMES: Record<string, Translated> = {
  "automotive-technician": {
    ml: "ഓട്ടോമോട്ടീവ് ടെക്നീഷ്യൻ",
    tr: "Oto teknisyeni",
    bs: "Automehaničar",
    hi: "ऑटोमोटिव टेक्नीशियन",
  },
  "booking-appointments": {
    ml: "അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യൽ",
    tr: "Randevu alma",
    bs: "Zakazivanje termina",
    hi: "अपॉइंटमेंट बुक करना",
  },
  bakery: { ml: "ബേക്കറി", tr: "Fırıncılık", bs: "Pekara", hi: "बेकरी" },
  chef: { ml: "ഷെഫ്", tr: "Aşçı", bs: "Kuhar", hi: "शेफ़" },
  "civil-engineer": { ml: "സിവിൽ എഞ്ചിനീയർ", tr: "İnşaat mühendisi", bs: "Građevinski inženjer", hi: "सिविल इंजीनियर" },
  doctor: { ml: "ഡോക്ടർ", tr: "Doktor", bs: "Ljekar", hi: "डॉक्टर" },
  "driving-test": { ml: "ഡ്രൈവിംഗ് ടെസ്റ്റ്", tr: "Ehliyet sınavı", bs: "Vozački ispit", hi: "ड्राइविंग टेस्ट" },
  educator: { ml: "ചൈൽഡ്‌കെയർ എജ്യുക്കേറ്റർ", tr: "Çocuk eğitimcisi", bs: "Odgajatelj", hi: "चाइल्डकेयर एजुकेटर" },
  electrician: { ml: "ഇലക്ട്രീഷ്യൻ", tr: "Elektrikçi", bs: "Električar", hi: "इलेक्ट्रीशियन" },
  "fashion-textile": {
    ml: "ഫാഷൻ & ടെക്സ്റ്റൈൽ",
    tr: "Moda ve tekstil",
    bs: "Moda i tekstil",
    hi: "फ़ैशन और टेक्सटाइल",
  },
  "hvac-technician": {
    ml: "HVAC ടെക്നീഷ്യൻ",
    tr: "İklimlendirme teknisyeni",
    bs: "Serviser klime i grijanja",
    hi: "HVAC टेक्नीशियन",
  },
  nurse: { ml: "നഴ്സ്", tr: "Hemşire", bs: "Medicinska sestra", hi: "नर्स" },
  pharmacist: { ml: "ഫാർമസിസ്റ്റ്", tr: "Eczacı", bs: "Farmaceut", hi: "फ़ार्मासिस्ट" },
  police: { ml: "പോലീസുമായി ഇടപെടൽ", tr: "Polisle iletişim", bs: "Kontakt s policijom", hi: "पुलिस से बातचीत" },
  physiotherapist: { ml: "ഫിസിയോതെറാപ്പിസ്റ്റ്", tr: "Fizyoterapist", bs: "Fizioterapeut", hi: "फ़िज़ियोथेरेपिस्ट" },
  plumber: { ml: "പ്ലംബർ", tr: "Tesisatçı", bs: "Vodoinstalater", hi: "प्लंबर" },
  "professional-truck-driver": { ml: "ട്രക്ക് ഡ്രൈവർ", tr: "Tır şoförü", bs: "Vozač kamiona", hi: "ट्रक ड्राइवर" },
  "renting-a-flat": {
    ml: "വീട് വാടകയ്ക്ക് എടുക്കൽ",
    tr: "Ev kiralama",
    bs: "Iznajmljivanje stana",
    hi: "मकान किराए पर लेना",
  },
  "sales-assistant": { ml: "സെയിൽസ് അസിസ്റ്റന്റ്", tr: "Satış danışmanı", bs: "Prodavač", hi: "सेल्स असिस्टेंट" },
  shopping: { ml: "ഷോപ്പിംഗ്", tr: "Alışveriş", bs: "Kupovina", hi: "शॉपिंग" },
  "software-developer": {
    ml: "സോഫ്റ്റ്‌വെയർ ഡെവലപ്പർ",
    tr: "Yazılım geliştirici",
    bs: "Programer",
    hi: "सॉफ़्टवेयर डेवलपर",
  },
  waiter: { ml: "വെയിറ്റർ", tr: "Garson", bs: "Konobar", hi: "वेटर" },
};

/**
 * Entries in the profession list that are topics rather than jobs, such as the driving test. Their
 * names are not people, so headings read "German for renting a flat", not "German for Renting a flats".
 */
export const TOPIC_SLUGS: ReadonlySet<string> = new Set([
  "bakery",
  "booking-appointments",
  "driving-test",
  "police",
  "renting-a-flat",
  "shopping",
]);

export function isTopic(slug: string): boolean {
  return TOPIC_SLUGS.has(slug);
}

/** The profession's name in `lang`, or its English name when there is no translation. */
export function professionName(slug: string, en: string, lang: SiteLang): string {
  return lang === "en" ? en : (PROFESSION_NAMES[slug]?.[lang] ?? en);
}
