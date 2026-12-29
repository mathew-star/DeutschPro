import type { Metadata } from "next";
import { SITE_URL } from "@/lib/public/site-url";
import { BASE_OPEN_GRAPH, SITE_DESCRIPTION, SITE_NAME } from "@/lib/public/seo";
import type { TranslatedLang } from "@/lib/public/grammar-titles";
import { OG_LOCALE } from "@/lib/public/grammar-seo";

/** The homepage in every language, for hreflang links and the sitemap. */
export const LANDING_ALTERNATES: Record<string, string> = {
  en: `${SITE_URL}/`,
  ml: `${SITE_URL}/ml`,
  tr: `${SITE_URL}/tr`,
  bs: `${SITE_URL}/bs`,
  hi: `${SITE_URL}/hi`,
  "x-default": `${SITE_URL}/`,
};

const LOCAL: Record<TranslatedLang, { title: string; description: string }> = {
  tr: {
    title: "Almanya'da çalışmak için ücretsiz Almanca seviye testi ve meslek kelimeleri",
    description:
      "Hemşire, elektrikçi, aşçı ve diğer meslekler için ücretsiz Almanca seviye testi, iş kelimeleri ve Türkçe açıklamalı Almanca gramer (A1–C1). Kayıt gerekmez.",
  },
  bs: {
    title: "Besplatan test njemačkog jezika za posao u Njemačkoj",
    description:
      "Besplatan test nivoa njemačkog, riječi za medicinske sestre, električare, kuhare i druga zanimanja, i njemačka gramatika od A1 do C1 s objašnjenjima na bosanskom. Bez registracije.",
  },
  ml: {
    title: "ജർമ്മനിയിൽ ജോലിക്ക് സൗജന്യ ജർമ്മൻ ലെവൽ ടെസ്റ്റും ജോലി വാക്കുകളും",
    description:
      "നഴ്സുമാർക്കും ഇലക്ട്രീഷ്യൻമാർക്കും മറ്റ് പ്രൊഫഷനുകൾക്കും സൗജന്യ ജർമ്മൻ ലെവൽ ടെസ്റ്റ്, ജോലി വാക്കുകൾ, മലയാളത്തിൽ വിശദീകരിച്ച ജർമ്മൻ ഗ്രാമർ (A1–C1). Sign-up വേണ്ട.",
  },
  hi: {
    title: "जर्मनी में नौकरी के लिए मुफ़्त जर्मन लेवल टेस्ट और काम की शब्दावली",
    description:
      "नर्सों, इलेक्ट्रीशियनों, शेफ़ और दूसरे प्रोफ़ेशन के लिए मुफ़्त जर्मन लेवल टेस्ट, काम के शब्द, पढ़ने-सुनने का अभ्यास और B1 मॉक परीक्षा। साइन-अप की ज़रूरत नहीं।",
  },
};

/** Search metadata for the homepage, in English (/) or one of the translated languages. */
export function landingMetadata(lang?: TranslatedLang): Metadata {
  if (!lang) {
    return {
      // Absolute: the homepage title leads with the brand instead of using the template.
      title: { absolute: `${SITE_NAME} — German for Skilled Workers: Tests, B1 Mock Exam & Job Vocabulary` },
      description: SITE_DESCRIPTION,
      alternates: { canonical: "/", languages: LANDING_ALTERNATES },
      openGraph: {
        ...BASE_OPEN_GRAPH,
        title: `${SITE_NAME} — Test Your German For The Job You're Moving To`,
        description:
          "German for skilled workers: a level test with AI feedback, reading and listening stories from real workplaces, and a full B1 mock exam. Free, no sign-up.",
        url: "/",
      },
    };
  }
  const { title, description } = LOCAL[lang];
  return {
    title,
    description,
    alternates: { canonical: `/${lang}`, languages: LANDING_ALTERNATES },
    openGraph: {
      ...BASE_OPEN_GRAPH,
      locale: OG_LOCALE[lang],
      title: `${title} | ${SITE_NAME}`,
      description,
      url: `/${lang}`,
    },
  };
}
