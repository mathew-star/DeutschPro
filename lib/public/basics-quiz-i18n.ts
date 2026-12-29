import type { GrammarQuestion } from "@/lib/public/grammar";
import { BASICS_QUIZ } from "@/lib/public/basics";
import type { SiteLang } from "@/lib/public/site-langs";

type Translated = { prompt: string; explanation: string; options?: string[] };

/** The basics quiz in the learner's language. Answers and German options are shared with the English quiz. */
const QUIZ: Record<Exclude<SiteLang, "en">, Translated[]> = {
  ml: [
    {
      prompt: "ജർമ്മനിൽ W എന്ന അക്ഷരം എങ്ങനെ പറയും?",
      explanation: "W ഇംഗ്ലീഷിലെ v പോലെ: “veh”. അതുകൊണ്ട് Wasser “vasser” എന്ന് കേൾക്കും.",
    },
    {
      prompt: "ഏത് വാക്കാണ് ഉംലൗട്ടിൽ തുടങ്ങുന്നത്?",
      explanation: "Ü ഒരു ഉംലൗട്ടാണ്. Übergabe (ഹാൻഡ്ഓവർ) Ü ൽ തുടങ്ങുന്നു; Uhr സാധാരണ U ൽ.",
    },
    {
      prompt: "ജർമ്മനിൽ 21 എന്താണ്?",
      explanation:
        "ജർമ്മൻകാർ ഒറ്റകൾ ആദ്യം പറയുന്നു: ein-und-zwanzig (“ഒന്നും ഇരുപതും”). “und” ന് മുമ്പ് eins, ein ആകുന്നു.",
    },
    {
      prompt: "„siebenundvierzig“ ഏത് സംഖ്യയാണ്?",
      explanation: "sieben (7) und vierzig (40) = 47. തിരിച്ച് വായിക്കൂ: ഒറ്റകൾ ആദ്യം.",
    },
    {
      prompt: "ജർമ്മനിൽ 16 എങ്ങനെ എഴുതും?",
      explanation: "16 sechzehn ആണ്: sechs ലെ “s” പോകുന്നു. 60-നും അങ്ങനെ: sechzig. 17 = siebzehn.",
    },
    { prompt: "രോഗി „Zimmer zweihundertzwölf“ ലാണ്. ഏത് മുറി?", explanation: "zweihundert (200) + zwölf (12) = 212." },
    {
      prompt: "വിട്ടുപോയ സ്ഥലത്ത് ഏത് വാക്ക്? „Ich habe ___ August Urlaub.“",
      explanation: "മാസങ്ങൾക്കും ഋതുക്കൾക്കും im: im August, im Winter. തീയതിക്ക് am: am 5. August.",
    },
    {
      prompt: "ഒരു ജർമ്മൻ ഫോമിൽ 03.05.2027 എന്നാൽ എന്ത്?",
      explanation: "ജർമ്മൻകാർ ദിവസം ആദ്യം, പിന്നെ മാസം എഴുതുന്നു: 03.05. എന്നാൽ മേയ് 3 (am dritten Mai).",
      options: ["2027 മാർച്ച് 5", "2027 മേയ് 3", "2027 മാർച്ച് 3", "2027 മേയ് 5"],
    },
    {
      prompt: "„Dezember“ ഏത് മാസമാണ്?",
      explanation: "Dezember ഡിസംബർ ആണ്. Z “ts” പോലെ: deh-TSEM-ber.",
      options: ["ഒക്ടോബർ", "നവംബർ", "ഡിസംബർ", "സെപ്റ്റംബർ"],
    },
    {
      prompt: "വിട്ടുപോയ സ്ഥലത്ത് ഏത് വാക്ക്? „___ Freitag habe ich Nachtdienst.“",
      explanation: "ദിവസങ്ങൾക്ക് am: am Freitag, am Wochenende. മാസങ്ങൾക്ക് im: im Mai.",
    },
    {
      prompt: "നിങ്ങളുടെ ഷിഫ്റ്റ് പ്ലാനിൽ „Mi“ എന്നുണ്ട്. ഏത് ദിവസം?",
      explanation: "Mi എന്നാൽ Mittwoch (ബുധൻ). Mo = Montag, Di = Dienstag, Do = Donnerstag.",
      options: ["തിങ്കൾ", "ബുധൻ", "വ്യാഴം", "ചൊവ്വ"],
    },
  ],
  tr: [
    {
      prompt: "Almancada W harfi nasıl söylenir?",
      explanation: "W, İngilizcedeki v gibi okunur: “veh”. Bu yüzden Wasser “vasser” gibi duyulur.",
    },
    {
      prompt: "Hangi kelime umlaut ile başlar?",
      explanation: "Ü bir umlauttur. Übergabe (devir teslim) Ü ile başlar; Uhr normal U ile başlar.",
    },
    {
      prompt: "Almancada 21 nedir?",
      explanation: "Almanlar önce birleri söyler: ein-und-zwanzig (“bir ve yirmi”). “und”dan önce eins, ein olur.",
    },
    {
      prompt: "„siebenundvierzig“ hangi sayıdır?",
      explanation: "sieben (7) und vierzig (40) = 47. Tersten oku: önce birler gelir.",
    },
    {
      prompt: "Almancada 16 nasıl yazılır?",
      explanation: "16 sechzehn'dir: sechs'teki “s” düşer. 60 için de aynı: sechzig. Ayrıca 17 = siebzehn.",
    },
    {
      prompt: "Hasta „Zimmer zweihundertzwölf“ odasında. Hangi oda?",
      explanation: "zweihundert (200) + zwölf (12) = 212.",
    },
    {
      prompt: "Boşluğa hangi kelime gelir? „Ich habe ___ August Urlaub.“",
      explanation: "Aylar ve mevsimlerle im kullan: im August, im Winter. Tarihle am kullan: am 5. August.",
    },
    {
      prompt: "Bir Alman formunda 03.05.2027 ne anlama gelir?",
      explanation: "Almanlar önce günü, sonra ayı yazar: 03.05. 3 Mayıs demektir (am dritten Mai).",
      options: ["5 Mart 2027", "3 Mayıs 2027", "3 Mart 2027", "5 Mayıs 2027"],
    },
    {
      prompt: "„Dezember“ hangi aydır?",
      explanation: "Dezember aralıktır. Z, “ts” gibi okunur: deh-TSEM-ber.",
      options: ["Ekim", "Kasım", "Aralık", "Eylül"],
    },
    {
      prompt: "Boşluğa hangi kelime gelir? „___ Freitag habe ich Nachtdienst.“",
      explanation: "Günlerle am kullan: am Freitag, am Wochenende. Aylarla im kullan: im Mai.",
    },
    {
      prompt: "Vardiya planında „Mi“ yazıyor. Hangi gün?",
      explanation: "Mi, Mittwoch'tur (çarşamba). Mo = Montag, Di = Dienstag, Do = Donnerstag.",
      options: ["Pazartesi", "Çarşamba", "Perşembe", "Salı"],
    },
  ],
  bs: [
    {
      prompt: "Kako se na njemačkom izgovara slovo W?",
      explanation: "W zvuči kao englesko v: “veh”. Zato Wasser zvuči kao “vasser”.",
    },
    {
      prompt: "Koja riječ počinje umlautom?",
      explanation: "Ü je umlaut. Übergabe (primopredaja) počinje sa Ü; Uhr počinje običnim U.",
    },
    {
      prompt: "Kako se kaže 21 na njemačkom?",
      explanation: "Nijemci prvo kažu jedinice: ein-und-zwanzig (“jedan i dvadeset”). Ispred “und”, eins postaje ein.",
    },
    {
      prompt: "Koji je broj „siebenundvierzig“?",
      explanation: "sieben (7) und vierzig (40) = 47. Čitajte unazad: jedinice dolaze prve.",
    },
    {
      prompt: "Kako se na njemačkom piše 16?",
      explanation: "16 je sechzehn: “s” iz sechs otpada. Isto za 60: sechzig. Također 17 = siebzehn.",
    },
    {
      prompt: "Pacijent je u „Zimmer zweihundertzwölf“. Koja soba?",
      explanation: "zweihundert (200) + zwölf (12) = 212.",
    },
    {
      prompt: "Koja riječ ide u prazninu? „Ich habe ___ August Urlaub.“",
      explanation:
        "Uz mjesece i godišnja doba koristite im: im August, im Winter. Uz datum koristite am: am 5. August.",
    },
    {
      prompt: "Šta znači 03.05.2027 na njemačkom obrascu?",
      explanation: "Nijemci prvo pišu dan, pa mjesec: 03.05. je 3. maj (am dritten Mai).",
      options: ["5. mart 2027.", "3. maj 2027.", "3. mart 2027.", "5. maj 2027."],
    },
    {
      prompt: "Koji je mjesec „Dezember“?",
      explanation: "Dezember je decembar. Z zvuči kao “c”: deh-CEM-ber.",
      options: ["Oktobar", "Novembar", "Decembar", "Septembar"],
    },
    {
      prompt: "Koja riječ ide u prazninu? „___ Freitag habe ich Nachtdienst.“",
      explanation: "Uz dane koristite am: am Freitag, am Wochenende. Uz mjesece koristite im: im Mai.",
    },
    {
      prompt: "Na planu smjena piše „Mi“. Koji je to dan?",
      explanation: "Mi je Mittwoch (srijeda). Mo = Montag, Di = Dienstag, Do = Donnerstag.",
      options: ["Ponedjeljak", "Srijeda", "Četvrtak", "Utorak"],
    },
  ],
  hi: [
    {
      prompt: "जर्मन में W अक्षर कैसे बोलते हैं?",
      explanation: "W अंग्रेज़ी v जैसा लगता है: “veh” (फ़े)। इसलिए Wasser “वासर” जैसा सुनाई देता है।",
    },
    {
      prompt: "कौन-सा शब्द उमलाउट से शुरू होता है?",
      explanation: "Ü एक उमलाउट है। Übergabe (हैंडओवर) Ü से शुरू होता है; Uhr सामान्य U से।",
    },
    {
      prompt: "जर्मन में 21 क्या है?",
      explanation:
        "जर्मन में इकाई पहले बोली जाती है: ein-und-zwanzig (“एक और बीस”)। “und” से पहले eins बदलकर ein हो जाता है।",
    },
    {
      prompt: "„siebenundvierzig“ कौन-सी संख्या है?",
      explanation: "sieben (7) und vierzig (40) = 47। उल्टा पढ़ें: इकाई पहले आती है।",
    },
    {
      prompt: "जर्मन में 16 कैसे लिखते हैं?",
      explanation: "16 sechzehn है: sechs का “s” हट जाता है। 60 में भी: sechzig। और 17 = siebzehn।",
    },
    {
      prompt: "मरीज़ „Zimmer zweihundertzwölf“ में है। कौन-सा कमरा?",
      explanation: "zweihundert (200) + zwölf (12) = 212।",
    },
    {
      prompt: "खाली जगह में कौन-सा शब्द आएगा? „Ich habe ___ August Urlaub.“",
      explanation: "महीनों और मौसमों के साथ im: im August, im Winter। तारीख़ के साथ am: am 5. August।",
    },
    {
      prompt: "जर्मन फ़ॉर्म पर 03.05.2027 का क्या मतलब है?",
      explanation: "जर्मन लोग पहले दिन, फिर महीना लिखते हैं: 03.05. मतलब 3 मई (am dritten Mai)।",
      options: ["5 मार्च 2027", "3 मई 2027", "3 मार्च 2027", "5 मई 2027"],
    },
    {
      prompt: "„Dezember“ कौन-सा महीना है?",
      explanation: "Dezember मतलब दिसंबर। Z की आवाज़ “ts” जैसी है: deh-TSEM-ber।",
      options: ["अक्टूबर", "नवंबर", "दिसंबर", "सितंबर"],
    },
    {
      prompt: "खाली जगह में कौन-सा शब्द आएगा? „___ Freitag habe ich Nachtdienst.“",
      explanation: "दिनों के साथ am: am Freitag, am Wochenende। महीनों के साथ im: im Mai।",
    },
    {
      prompt: "आपके शिफ़्ट प्लान में „Mi“ लिखा है। कौन-सा दिन है?",
      explanation: "Mi मतलब Mittwoch (बुधवार)। Mo = Montag, Di = Dienstag, Do = Donnerstag।",
      options: ["सोमवार", "बुधवार", "गुरुवार", "मंगलवार"],
    },
  ],
};

export function basicsQuiz(lang: SiteLang): GrammarQuestion[] {
  if (lang === "en") return BASICS_QUIZ;
  return BASICS_QUIZ.map((q, i) => ({ ...q, ...QUIZ[lang][i], options: QUIZ[lang][i].options ?? q.options }));
}

export const BASICS_QUIZ_TRANSLATIONS = QUIZ;
