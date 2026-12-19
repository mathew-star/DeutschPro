import type { SiteLang } from "@/lib/public/site-langs";

export type TranslatedLang = Exclude<SiteLang, "en">;

/**
 * Grammar topic titles in each language, for the translated pages' headings and
 * search result titles. German terms stay German, as learners search for them.
 */
export const GRAMMAR_TITLES: Record<string, Record<TranslatedLang, string>> = {
  "der-die-das": {
    ml: "der, die, das: ആർട്ടിക്കിളുകൾ",
    tr: "der, die, das: Almanca artikeller",
    bs: "der, die, das: članovi u njemačkom",
  },
  "word-order": {
    ml: "വാക്യത്തിലെ വാക്കുകളുടെ ക്രമം",
    tr: "Almanca cümlede kelime sırası",
    bs: "Red riječi u njemačkoj rečenici",
  },
  "modal-verbs": {
    ml: "Modal verbs: können, müssen, dürfen",
    tr: "Modal fiiller: können, müssen, dürfen",
    bs: "Modalni glagoli: können, müssen, dürfen",
  },
  akkusativ: { ml: "Akkusativ", tr: "Akkusativ (-i hâli)", bs: "Akkusativ (akuzativ)" },
  "present-tense": {
    ml: "Present tense, sein, haben",
    tr: "Şimdiki zaman, sein ve haben",
    bs: "Prezent, sein i haben",
  },
  negation: { ml: "നിഷേധം: nicht, kein", tr: "Olumsuzluk: nicht ve kein", bs: "Negacija: nicht i kein" },
  "separable-verbs": { ml: "Separable verbs", tr: "Ayrılabilen fiiller", bs: "Razdvojivi glagoli" },
  possessives: {
    ml: "Possessive articles: mein, dein, sein",
    tr: "İyelik artikelleri: mein, dein, sein",
    bs: "Posvojni članovi: mein, dein, sein",
  },
  imperative: { ml: "Imperative: നിർദ്ദേശങ്ങൾ നൽകൽ", tr: "Emir kipi: talimat vermek", bs: "Imperativ: davanje uputa" },
  dativ: { ml: "Dativ", tr: "Dativ (-e hâli)", bs: "Dativ" },
  perfekt: {
    ml: "Perfekt: സംസാരത്തിലെ ഭൂതകാലം",
    tr: "Perfekt: konuşmada geçmiş zaman",
    bs: "Perfekt: prošlo vrijeme u govoru",
  },
  "two-way-prepositions": {
    ml: "Two-way prepositions: Akkusativ-ഓ Dativ-ഓ?",
    tr: "İki yönlü edatlar: Akkusativ mi, Dativ mi?",
    bs: "Dvosmjerni prijedlozi: Akkusativ ili Dativ?",
  },
  "praeteritum-basics": {
    ml: "sein, haben, modal verbs: Präteritum",
    tr: "sein, haben ve modal fiillerin Präteritum'u",
    bs: "Präteritum glagola sein, haben i modalnih glagola",
  },
  "reflexive-verbs": { ml: "Reflexive verbs: sich", tr: "Dönüşlü fiiller: sich", bs: "Povratni glagoli: sich" },
  "weil-dass-wenn": {
    ml: "weil, dass, wenn: verb അവസാനം",
    tr: "weil, dass, wenn: fiil sonda",
    bs: "weil, dass, wenn: glagol na kraju",
  },
  comparison: {
    ml: "താരതമ്യം: größer, am größten",
    tr: "Karşılaştırma: größer, am größten",
    bs: "Poređenje: größer, am größten",
  },
  "adjective-endings": {
    ml: "Adjective endings (അടിസ്ഥാനം)",
    tr: "Sıfat ekleri (temel)",
    bs: "Nastavci pridjeva (osnove)",
  },
  praeteritum: {
    ml: "എല്ലാ verbs-ൻ്റെയും Präteritum",
    tr: "Tüm fiillerin Präteritum'u",
    bs: "Präteritum svih glagola",
  },
  "konjunktiv-ii": {
    ml: "Konjunktiv II: würde, hätte, wäre, könnte",
    tr: "Konjunktiv II: würde, hätte, wäre, könnte",
    bs: "Konjunktiv II: würde, hätte, wäre, könnte",
  },
  "relative-clauses": {
    ml: "Relative clauses",
    tr: "İlgi cümleleri (Relativsätze)",
    bs: "Odnosne rečenice (Relativsätze)",
  },
  passive: {
    ml: "Present passive: wird gemacht",
    tr: "Şimdiki zamanda edilgen: wird gemacht",
    bs: "Pasiv u prezentu: wird gemacht",
  },
  "infinitive-zu": { ml: "zu ഉള്ള infinitive, um … zu", tr: "zu ile mastar, um … zu", bs: "Infinitiv sa zu, um … zu" },
  connectors: {
    ml: "Connectors: obwohl, deshalb, trotzdem",
    tr: "Bağlaçlar: obwohl, deshalb, trotzdem",
    bs: "Veznici: obwohl, deshalb, trotzdem",
  },
  "verbs-prepositions": { ml: "Prepositions ഉള്ള verbs", tr: "Edatlı fiiller", bs: "Glagoli s prijedlozima" },
  genitive: { ml: "Genitiv: des, der, wegen", tr: "Genitiv: des, der, wegen", bs: "Genitiv: des, der, wegen" },
  futur: { ml: "ഭാവികാലം: werden + infinitive", tr: "Gelecek zaman: werden + mastar", bs: "Futur: werden + infinitiv" },
  "passive-all": {
    ml: "എല്ലാ tenses-ലെയും passive, modal verbs-നൊപ്പം",
    tr: "Tüm zamanlarda ve modal fiillerle edilgen",
    bs: "Pasiv u svim vremenima i s modalnim glagolima",
  },
  plusquamperfekt: {
    ml: "Plusquamperfekt: hatte gemacht",
    tr: "Plusquamperfekt: hatte gemacht",
    bs: "Pluskvamperfekt: hatte gemacht",
  },
  "konjunktiv-ii-past": {
    ml: "ഭൂതകാല Konjunktiv II: hätte gemacht",
    tr: "Geçmiş zamanda Konjunktiv II: hätte gemacht",
    bs: "Konjunktiv II u prošlosti: hätte gemacht",
  },
  "konjunktiv-i": {
    ml: "Konjunktiv I: reported speech",
    tr: "Konjunktiv I: dolaylı anlatım",
    bs: "Konjunktiv I: neupravni govor",
  },
  participles: { ml: "Adjectives ആയി participles", tr: "Sıfat olarak ortaçlar", bs: "Participi kao pridjevi" },
  "two-part-connectors": { ml: "രണ്ട് ഭാഗമുള്ള connectors", tr: "İki parçalı bağlaçlar", bs: "Dvodijelni veznici" },
  nominalisation: { ml: "Verbs-ൽ നിന്ന് nouns", tr: "Fiillerden isimler", bs: "Imenice od glagola" },
  "modal-particles": {
    ml: "Modal particles: doch, mal, ja, eben",
    tr: "Kip edatçıkları: doch, mal, ja, eben",
    bs: "Modalne čestice: doch, mal, ja, eben",
  },
  "nominal-style": {
    ml: "Nominal style: ഔപചാരിക എഴുത്ത് ജർമ്മൻ",
    tr: "İsimli üslup: resmî yazılı Almanca",
    bs: "Imenski stil: formalni pisani njemački",
  },
  "passive-alternatives": {
    ml: "Passive-ന് പകരം: sich lassen, sein + zu",
    tr: "Edilgen alternatifleri: sich lassen, sein + zu",
    bs: "Zamjene za pasiv: sich lassen, sein + zu",
  },
  "extended-attributes": { ml: "നീണ്ട participle phrases", tr: "Uzun ortaç öbekleri", bs: "Duge participske fraze" },
  funktionsverbgefuege: {
    ml: "Noun-verb phrases (Funktionsverbgefüge)",
    tr: "İsim-fiil kalıpları (Funktionsverbgefüge)",
    bs: "Imeničko-glagolski izrazi (Funktionsverbgefüge)",
  },
  cohesion: {
    ml: "ടെക്സ്റ്റിൽ ആശയങ്ങൾ ബന്ധിപ്പിക്കൽ",
    tr: "Metinde fikirleri bağlamak",
    bs: "Povezivanje ideja u tekstu",
  },
};

/** Words around a translated grammar page, per language. */
export const GRAMMAR_PAGE_TEXT: Record<
  TranslatedLang,
  {
    grammar: string;
    allTopics: string;
    parts: (n: number) => string;
    questions: (n: number) => string;
    nextTopic: string;
    testTitle: string;
    testText: string;
    /** Under the title on the page. */
    lead: string;
    /** Search result title and description. */
    seoTitle: (title: string, level: string) => string;
    seoDescription: (title: string, level: string) => string;
    /** Heading of the topic list on the translated homepage. */
    listTitle: string;
    listLead: string;
  }
> = {
  ml: {
    grammar: "ജർമ്മൻ ഗ്രാമർ",
    allTopics: "എല്ലാ ഗ്രാമർ പാഠങ്ങളും",
    parts: (n) => `${n} ചെറിയ ഭാഗങ്ങൾ`,
    questions: (n) => `${n} ചോദ്യങ്ങൾ`,
    nextTopic: "അടുത്ത പാഠം",
    testTitle: "നിങ്ങളുടെ ജോലിക്കുള്ള ജർമ്മൻ ടെസ്റ്റ് ചെയ്യൂ",
    testText: "ഏകദേശം 5 മിനിറ്റിൽ സൗജന്യ ലെവൽ ടെസ്റ്റ്, ഗ്രാമർ ചോദ്യങ്ങൾ സഹിതം.",
    lead: "മലയാളത്തിൽ ലളിതമായ വിശദീകരണം, ജോലിസ്ഥലത്തെ ഉദാഹരണങ്ങൾ, 5 ചോദ്യങ്ങൾ.",
    seoTitle: (t, l) => `${t}: ജർമ്മൻ ഗ്രാമർ മലയാളത്തിൽ (${l})`,
    seoDescription: (t, l) =>
      `${t} (${l}): ജർമ്മൻ ഗ്രാമർ മലയാളത്തിൽ ലളിതമായി, ജോലിസ്ഥലത്തെ ഉദാഹരണങ്ങളും 5 ചോദ്യങ്ങളുള്ള പരിശീലനവും. സൗജന്യം, sign-up വേണ്ട.`,
    listTitle: "ജർമ്മൻ ഗ്രാമർ മലയാളത്തിൽ, A1 മുതൽ C1 വരെ",
    listLead: "ഓരോ പാഠത്തിലും മലയാളത്തിൽ വിശദീകരണവും ജോലിസ്ഥലത്തെ ഉദാഹരണങ്ങളും ഒരു ചെറിയ ക്വിസും.",
  },
  tr: {
    grammar: "Almanca gramer",
    allTopics: "Tüm gramer konuları",
    parts: (n) => `${n} kısa bölüm`,
    questions: (n) => `${n} soru`,
    nextTopic: "Sonraki konu",
    testTitle: "Mesleğin için Almancanı test et",
    testText: "Yaklaşık 5 dakikalık ücretsiz seviye testi, gramer soruları dahil.",
    lead: "Türkçe sade açıklama, iş yerinden örnekler ve 5 soruluk alıştırma.",
    seoTitle: (t, l) => `${t} – Almanca gramer Türkçe açıklama (${l})`,
    seoDescription: (t, l) =>
      `${t} (${l}): Almanca gramer konusu Türkçe açıklamalı, iş yerinden örnekler ve 5 soruluk alıştırma. Ücretsiz, kayıt gerekmez.`,
    listTitle: "Türkçe açıklamalı Almanca gramer, A1'den C1'e",
    listLead: "Her konuda Türkçe açıklama, iş yerinden örnekler ve kısa bir test.",
  },
  bs: {
    grammar: "Njemačka gramatika",
    allTopics: "Sve teme gramatike",
    parts: (n) => (n >= 2 && n <= 4 ? `${n} kratka dijela` : `${n} kratkih dijelova`),
    questions: (n) => `${n} pitanja`,
    nextTopic: "Sljedeća tema",
    testTitle: "Testirajte svoj njemački za posao",
    testText: "Besplatan test nivoa za oko 5 minuta, s pitanjima iz gramatike.",
    lead: "Jednostavno objašnjenje na bosanskom, primjeri s posla i vježba s 5 pitanja.",
    seoTitle: (t, l) => `${t} – njemačka gramatika na bosanskom (${l})`,
    seoDescription: (t, l) =>
      `${t} (${l}): njemačka gramatika objašnjena na bosanskom/hrvatskom/srpskom, s primjerima s posla i vježbom od 5 pitanja. Besplatno, bez registracije.`,
    listTitle: "Njemačka gramatika na bosanskom, od A1 do C1",
    listLead: "Svaka tema ima objašnjenje na bosanskom, primjere s posla i kratki kviz.",
  },
};

/** Address of a topic's page in another language. */
export function grammarTopicLangPath(slug: string, lang: TranslatedLang): string {
  return `/grammar/${slug}/${lang}`;
}
