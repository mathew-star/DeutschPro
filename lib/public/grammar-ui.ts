import type { SiteLang } from "@/lib/public/site-langs";

/** Labels around the lesson and quiz, per language. */
export const GRAMMAR_UI: Record<
  SiteLang,
  {
    tip: string;
    checkYourself: string;
    markedStraightAway: string;
    notQuite: string;
    yourResult: string;
    correct: string;
    tryAgain: string;
    answered: (answered: number, total: number) => string;
    score: [perfect: string, veryGood: string, goodStart: string, hard: string];
  }
> = {
  en: {
    tip: "Tip: ",
    checkYourself: "Check yourself",
    markedStraightAway: "Each answer is marked straight away",
    notQuite: "Not quite. ",
    yourResult: "Your result",
    correct: "correct",
    tryAgain: "Try again",
    answered: (a, t) => `${a} of ${t} answered`,
    score: [
      "Perfect. You've got this rule.",
      "Very good. Read the explanation for the one you missed.",
      "Good start. Read the tables above again, then try once more.",
      "This one is hard at first. Read the explanation again and try once more.",
    ],
  },
  ml: {
    tip: "ടിപ്പ്: ",
    checkYourself: "സ്വയം പരിശോധിക്കൂ",
    markedStraightAway: "ഓരോ ഉത്തരവും ഉടനെ ശരിയാണോ എന്ന് കാണിക്കും",
    notQuite: "ശരിയല്ല. ",
    yourResult: "നിങ്ങളുടെ result",
    correct: "ശരി",
    tryAgain: "വീണ്ടും ശ്രമിക്കൂ",
    answered: (a, t) => `${t}-ൽ ${a} എണ്ണത്തിന് ഉത്തരം നൽകി`,
    score: [
      "Perfect! ഈ നിയമം നിങ്ങൾക്ക് മനസ്സിലായി.",
      "വളരെ നല്ലത്. തെറ്റിയതിന്റെ വിശദീകരണം വായിക്കൂ.",
      "നല്ല തുടക്കം. മുകളിലെ tables ഒന്നുകൂടി വായിച്ച് വീണ്ടും ശ്രമിക്കൂ.",
      "തുടക്കത്തിൽ ഇത് പ്രയാസമാണ്. വിശദീകരണം വീണ്ടും വായിച്ച് ഒന്നുകൂടി ശ്രമിക്കൂ.",
    ],
  },
  tr: {
    tip: "İpucu: ",
    checkYourself: "Kendini test et",
    markedStraightAway: "Her cevap hemen değerlendirilir",
    notQuite: "Tam değil. ",
    yourResult: "Sonucun",
    correct: "doğru",
    tryAgain: "Tekrar dene",
    answered: (a, t) => `${t} sorudan ${a} tanesi cevaplandı`,
    score: [
      "Mükemmel. Bu kuralı öğrendin.",
      "Çok iyi. Yanlış yaptığın sorunun açıklamasını oku.",
      "İyi bir başlangıç. Yukarıdaki tabloları tekrar oku ve bir kez daha dene.",
      "Bu konu başta zordur. Açıklamayı tekrar oku ve bir kez daha dene.",
    ],
  },
  bs: {
    tip: "Savjet: ",
    checkYourself: "Provjerite se",
    markedStraightAway: "Svaki odgovor se odmah provjerava",
    notQuite: "Nije tačno. ",
    yourResult: "Vaš rezultat",
    correct: "tačno",
    tryAgain: "Pokušajte ponovo",
    answered: (a, t) => `Odgovoreno ${a} od ${t}`,
    score: [
      "Savršeno. Savladali ste ovo pravilo.",
      "Vrlo dobro. Pročitajte objašnjenje za pitanje koje ste promašili.",
      "Dobar početak. Ponovo pročitajte tabele iznad i pokušajte još jednom.",
      "Ovo je na početku teško. Ponovo pročitajte objašnjenje i pokušajte još jednom.",
    ],
  },
  hi: {
    tip: "टिप: ",
    checkYourself: "ख़ुद को परखें",
    markedStraightAway: "हर जवाब तुरंत जाँचा जाता है",
    notQuite: "पूरी तरह सही नहीं। ",
    yourResult: "आपका नतीजा",
    correct: "सही",
    tryAgain: "फिर से कोशिश करें",
    answered: (a, t) => `${t} में से ${a} के जवाब दिए`,
    score: [
      "परफ़ेक्ट। यह नियम आपको आ गया।",
      "बहुत अच्छा। जो छूट गया, उसकी व्याख्या पढ़ें।",
      "अच्छी शुरुआत। ऊपर की टेबल फिर से पढ़ें, फिर एक बार और कोशिश करें।",
      "शुरू में यह मुश्किल है। व्याख्या फिर से पढ़ें और एक बार और कोशिश करें।",
    ],
  },
};
