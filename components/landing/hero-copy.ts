import type { SiteLang } from "@/lib/public/site-langs";

/** The hero's own words in each site language. The sample question itself stays in German, like the test. */
export interface HeroCopy {
  /** Headline parts around the job picker; `before` + job + `after`. */
  before: string;
  after: string;
  /** The job as the headline says it. English keeps its article in `before`. */
  jobs: Record<string, string>;
  lead: string;
  primary: (trade: string) => string;
  secondary: string;
  facts: [string, string, string];
  todayTitle: string;
  todayText: string;
}

export const HERO_COPY: Record<Exclude<SiteLang, "en">, HeroCopy> = {
  ml: {
    before: "",
    after: " ആയി നിങ്ങളുടെ ആദ്യ ഷിഫ്റ്റിനുള്ള ജർമ്മൻ",
    jobs: { nurse: "നഴ്സ്", electrician: "ഇലക്ട്രീഷ്യൻ", "automotive-technician": "മെക്കാനിക്ക്" },
    lead: "ജോലി തുടങ്ങുന്നതിന് മുമ്പ് നിങ്ങളുടെ ലെവൽ ടെസ്റ്റ് ചെയ്യൂ, ജോലിസ്ഥലത്തെ വാക്കുകൾ പഠിക്കൂ.",
    primary: () => "ടെസ്റ്റ് തുടങ്ങൂ",
    secondary: "General German ടെസ്റ്റ്",
    facts: ["സൗജന്യം", "Sign-up വേണ്ട", "ഏകദേശം 5 മിനിറ്റ്"],
    todayTitle: "ഇന്നത്തെ 5 മിനിറ്റ് ജർമ്മൻ",
    todayText: "എല്ലാ ദിവസവും പുതിയ വാക്കുകളും ചോദ്യങ്ങളും. നിങ്ങളുടെ streak നിലനിർത്തൂ.",
  },
  tr: {
    before: "",
    after: " olarak ilk vardiyan için Almanca",
    jobs: { nurse: "Hemşire", electrician: "Elektrikçi", "automotive-technician": "Oto teknisyeni" },
    lead: "İşe başlamadan önce seviyeni test et ve iş yerinde kullanılan kelimeleri öğren.",
    primary: () => "Testi başlat",
    secondary: "Genel Almanca testi",
    facts: ["Ücretsiz", "Kayıt gerekmez", "Yaklaşık 5 dakika"],
    todayTitle: "Bugünün 5 dakikalık Almancası",
    todayText: "Her gün yeni kelimeler ve sorular. Serini devam ettir.",
  },
  bs: {
    before: "Njemački za vašu prvu smjenu kao ",
    after: "",
    jobs: { nurse: "medicinska sestra", electrician: "električar", "automotive-technician": "automehaničar" },
    lead: "Prije početka posla testirajte svoj nivo i naučite riječi koje se koriste na vašem radnom mjestu.",
    primary: () => "Započnite test",
    secondary: "Opći test njemačkog",
    facts: ["Besplatno", "Bez registracije", "Oko 5 minuta"],
    todayTitle: "Današnjih 5 minuta njemačkog",
    todayText: "Svaki dan nove riječi i pitanja. Održite svoj niz.",
  },
  hi: {
    before: "",
    after: " के रूप में अपनी पहली शिफ़्ट के लिए जर्मन",
    jobs: { nurse: "नर्स", electrician: "इलेक्ट्रीशियन", "automotive-technician": "मैकेनिक" },
    lead: "काम शुरू करने से पहले अपना लेवल टेस्ट करें और अपने कार्यस्थल के शब्द सीखें।",
    primary: () => "टेस्ट शुरू करें",
    secondary: "सामान्य जर्मन टेस्ट",
    facts: ["मुफ़्त", "साइन-अप नहीं", "लगभग 5 मिनट"],
    todayTitle: "आज की 5 मिनट की जर्मन",
    todayText: "हर दिन नए शब्द और सवाल। अपनी स्ट्रीक बनाए रखें।",
  },
};
