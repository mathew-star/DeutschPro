import type { CefrLevel } from "@/lib/admin/types";
import type { SiteLang } from "@/lib/public/site-langs";
import { CEFR_ORDER, cefrIndex, difficultyForLevel } from "@/lib/public/test-config";

/**
 * Text of the test pages (hub, setup, runner, result) in every site language. `{name}` style placeholders
 * are filled by `testText`. The questions themselves stay German.
 */
type Entry = { en: string } & Record<Exclude<SiteLang, "en">, string>;

export const TEST_TEXT = {
  // Test hub (/test)
  "hub.eyebrow": {
    en: "German level tests",
    ml: "ജർമ്മൻ ലെവൽ ടെസ്റ്റുകൾ",
    tr: "Almanca seviye testleri",
    bs: "Testovi nivoa njemačkog",
  },
  "hub.title": {
    en: "Find your level. Free, in minutes.",
    ml: "നിങ്ങളുടെ ലെവൽ അറിയൂ. സൗജന്യമായി, മിനിറ്റുകൾക്കുള്ളിൽ.",
    tr: "Seviyeni bul. Ücretsiz, dakikalar içinde.",
    bs: "Saznajte svoj nivo. Besplatno, za nekoliko minuta.",
  },
  "hub.lead": {
    en: "Pick a general proficiency test or one built around your trade. Set the number of questions and a timer, then get a CEFR estimate and a personalised AI insight at the end. No sign-up.",
    ml: "ഒരു പൊതു ജർമ്മൻ ടെസ്റ്റോ നിങ്ങളുടെ ജോലിക്കായുള്ള ടെസ്റ്റോ തിരഞ്ഞെടുക്കൂ. ചോദ്യങ്ങളുടെ എണ്ണവും ടൈമറും സെറ്റ് ചെയ്യൂ, അവസാനം CEFR ലെവലും AI ഫീഡ്ബാക്കും കിട്ടും. Sign-up വേണ്ട.",
    tr: "Genel bir seviye testi ya da mesleğine göre hazırlanmış bir test seç. Soru sayısını ve süreyi ayarla, sonunda CEFR seviye tahmini ve sana özel bir yapay zekâ değerlendirmesi al. Kayıt gerekmez.",
    bs: "Odaberite opći test ili test prilagođen vašem zanimanju. Podesite broj pitanja i tajmer, a na kraju dobijte procjenu CEFR nivoa i ličnu AI analizu. Bez registracije.",
  },
  "hub.recommended": {
    en: "Recommended starting point",
    ml: "തുടങ്ങാൻ ഏറ്റവും നല്ലത്",
    tr: "Önerilen başlangıç",
    bs: "Preporučeni početak",
  },
  "hub.general": {
    en: "General German proficiency test",
    ml: "പൊതു ജർമ്മൻ ലെവൽ ടെസ്റ്റ്",
    tr: "Genel Almanca seviye testi",
    bs: "Opći test znanja njemačkog",
  },
  "hub.generalText": {
    en: "Grammar, vocabulary, reading and comprehension across all CEFR levels.",
    ml: "എല്ലാ CEFR ലെവലുകളിലും ഗ്രാമർ, വാക്കുകൾ, വായന, മനസ്സിലാക്കൽ.",
    tr: "Tüm CEFR seviyelerinde gramer, kelime, okuma ve anlama.",
    bs: "Gramatika, riječi, čitanje i razumijevanje na svim CEFR nivoima.",
  },
  "hub.configure": {
    en: "Configure test",
    ml: "ടെസ്റ്റ് സെറ്റ് ചെയ്യൂ",
    tr: "Testi ayarla",
    bs: "Podesite test",
  },
  "hub.byProfession": {
    en: "Test by profession",
    ml: "പ്രൊഫഷൻ അനുസരിച്ച് ടെസ്റ്റ്",
    tr: "Mesleğe göre test",
    bs: "Test po zanimanju",
  },
  "hub.emptyTitle": {
    en: "Profession tests are on the way",
    ml: "പ്രൊഫഷൻ ടെസ്റ്റുകൾ ഉടൻ വരുന്നു",
    tr: "Meslek testleri yolda",
    bs: "Testovi za zanimanja stižu uskoro",
  },
  "hub.emptyText": {
    en: "In the meantime, take the general German test to find your level.",
    ml: "അതുവരെ, നിങ്ങളുടെ ലെവൽ അറിയാൻ പൊതു ജർമ്മൻ ടെസ്റ്റ് ചെയ്യൂ.",
    tr: "Bu arada seviyeni bulmak için genel Almanca testini çöz.",
    bs: "U međuvremenu uradite opći test njemačkog da saznate svoj nivo.",
  },
  "hub.startGeneral": {
    en: "Start general test",
    ml: "പൊതു ടെസ്റ്റ് തുടങ്ങൂ",
    tr: "Genel testi başlat",
    bs: "Započnite opći test",
  },
  "hub.profTest": {
    en: "Profession test",
    ml: "പ്രൊഫഷൻ ടെസ്റ്റ്",
    tr: "Meslek testi",
    bs: "Test za zanimanje",
  },
  "hub.start": {
    en: "Start",
    ml: "തുടങ്ങൂ",
    tr: "Başla",
    bs: "Počni",
  },
  // Setup pages (/test/general, /test/[slug])
  "setup.allTests": {
    en: "All tests",
    ml: "എല്ലാ ടെസ്റ്റുകളും",
    tr: "Tüm testler",
    bs: "Svi testovi",
  },
  "setup.profEyebrow": {
    en: "{name} German test",
    ml: "{name} ജർമ്മൻ ടെസ്റ്റ്",
    tr: "{name} Almanca testi",
    bs: "Test njemačkog: {name}",
  },
  "setup.generalEyebrow": {
    en: "General German test",
    ml: "പൊതു ജർമ്മൻ ടെസ്റ്റ്",
    tr: "Genel Almanca testi",
    bs: "Opći test njemačkog",
  },
  "setup.title": {
    en: "Set up your test",
    ml: "നിങ്ങളുടെ ടെസ്റ്റ് സെറ്റ് ചെയ്യൂ",
    tr: "Testini ayarla",
    bs: "Podesite svoj test",
  },
  "setup.profLead": {
    en: "Questions from real {name} work situations. Choose a level and question count, then get a CEFR estimate and feedback.",
    ml: "യഥാർത്ഥ ജോലി സാഹചര്യങ്ങളിൽ നിന്നുള്ള ചോദ്യങ്ങൾ ({name}). ലെവലും ചോദ്യങ്ങളുടെ എണ്ണവും തിരഞ്ഞെടുക്കൂ, അവസാനം CEFR ലെവലും ഫീഡ്ബാക്കും കിട്ടും.",
    tr: "Gerçek iş durumlarından sorular ({name}). Bir seviye ve soru sayısı seç, sonunda CEFR seviye tahmini ve geri bildirim al.",
    bs: "Pitanja iz stvarnih radnih situacija ({name}). Odaberite nivo i broj pitanja, a zatim dobijte procjenu CEFR nivoa i povratnu informaciju.",
  },
  "setup.topicLead": {
    en: "Questions on {name} from real situations in Germany. Choose a level and question count, then get a CEFR estimate and feedback.",
    ml: "ജർമ്മനിയിലെ യഥാർത്ഥ സാഹചര്യങ്ങളിൽ നിന്നുള്ള ചോദ്യങ്ങൾ ({name}). ലെവലും ചോദ്യങ്ങളുടെ എണ്ണവും തിരഞ്ഞെടുക്കൂ, അവസാനം CEFR ലെവലും ഫീഡ്ബാക്കും കിട്ടും.",
    tr: "Almanya'daki gerçek durumlardan sorular ({name}). Bir seviye ve soru sayısı seç, sonunda CEFR seviye tahmini ve geri bildirim al.",
    bs: "Pitanja iz stvarnih situacija u Njemačkoj ({name}). Odaberite nivo i broj pitanja, a zatim dobijte procjenu CEFR nivoa i povratnu informaciju.",
  },
  "setup.generalLead": {
    en: "Choose a level and question count. Adjust the timer or skill focus if you need to. Get a CEFR estimate and feedback at the end.",
    ml: "ലെവലും ചോദ്യങ്ങളുടെ എണ്ണവും തിരഞ്ഞെടുക്കൂ. വേണമെങ്കിൽ ടൈമറും സ്കിൽ ഫോക്കസും മാറ്റാം. അവസാനം CEFR ലെവലും ഫീഡ്ബാക്കും കിട്ടും.",
    tr: "Bir seviye ve soru sayısı seç. Gerekirse süreyi veya beceri odağını değiştir. Sonunda CEFR seviye tahmini ve geri bildirim al.",
    bs: "Odaberite nivo i broj pitanja. Po potrebi podesite tajmer ili fokus vještine. Na kraju dobijte procjenu CEFR nivoa i povratnu informaciju.",
  },
  "setup.bank": {
    en: "{n} questions in the bank",
    ml: "ബാങ്കിൽ {n} ചോദ്യങ്ങൾ",
    tr: "Bankada {n} soru",
    bs: "{n} pitanja u bazi",
  },
  "setup.noSignup": {
    en: "No sign-up",
    ml: "Sign-up വേണ്ട",
    tr: "Kayıt gerekmez",
    bs: "Bez registracije",
  },
  "setup.wordsFirst": {
    en: "Want the words first?",
    ml: "ആദ്യം വാക്കുകൾ പഠിക്കണോ?",
    tr: "Önce kelimeleri mi öğrenmek istersin?",
    bs: "Želite prvo naučiti riječi?",
  },
  "setup.studyVocab": {
    en: "Study {name} vocabulary",
    ml: "{name} വാക്കുകൾ പഠിക്കൂ",
    tr: "{name} kelimelerini çalış",
    bs: "Učite riječi: {name}",
  },
  // Setup card
  "card.settings": {
    en: "Test settings",
    ml: "ടെസ്റ്റ് സെറ്റിംഗ്സ്",
    tr: "Test ayarları",
    bs: "Postavke testa",
  },
  "card.chooseLevel": {
    en: "Choose your level",
    ml: "നിങ്ങളുടെ ലെവൽ തിരഞ്ഞെടുക്കൂ",
    tr: "Seviyeni seç",
    bs: "Odaberite svoj nivo",
  },
  "card.findLevel": {
    en: "Find my level",
    ml: "എന്റെ ലെവൽ കണ്ടെത്തൂ",
    tr: "Seviyemi bul",
    bs: "Pronađi moj nivo",
  },
  "diff.beginner": {
    en: "Beginner",
    ml: "തുടക്കക്കാർ",
    tr: "Başlangıç",
    bs: "Početni",
  },
  "diff.beginner.desc": {
    en: "A1 – A2 · everyday basics",
    ml: "A1 – A2 · ദൈനംദിന അടിസ്ഥാനം",
    tr: "A1 – A2 · günlük temeller",
    bs: "A1 – A2 · svakodnevne osnove",
  },
  "diff.intermediate": {
    en: "Intermediate",
    ml: "ഇന്റർമീഡിയറ്റ്",
    tr: "Orta",
    bs: "Srednji",
  },
  "diff.intermediate.desc": {
    en: "B1 – B2 · workplace fluency",
    ml: "B1 – B2 · ജോലിസ്ഥലത്ത് ഒഴുക്കോടെ",
    tr: "B1 – B2 · iş yerinde akıcılık",
    bs: "B1 – B2 · tečnost na poslu",
  },
  "diff.advanced": {
    en: "Advanced",
    ml: "അഡ്വാൻസ്ഡ്",
    tr: "İleri",
    bs: "Napredni",
  },
  "diff.advanced.desc": {
    en: "C1 – C2 · near-native nuance",
    ml: "C1 – C2 · നേറ്റീവിനോട് അടുത്ത നിലവാരം",
    tr: "C1 – C2 · anadile yakın incelik",
    bs: "C1 – C2 · gotovo kao izvorni govornik",
  },
  "diff.mixed": {
    en: "Mixed",
    ml: "മിക്സഡ്",
    tr: "Karışık",
    bs: "Mješovito",
  },
  "diff.mixed.desc": {
    en: "A1 – C2 · place my level",
    ml: "A1 – C2 · എന്റെ ലെവൽ കണ്ടെത്തൂ",
    tr: "A1 – C2 · seviyemi belirle",
    bs: "A1 – C2 · odredi moj nivo",
  },
  "card.count": {
    en: "Number of questions",
    ml: "ചോദ്യങ്ങളുടെ എണ്ണം",
    tr: "Soru sayısı",
    bs: "Broj pitanja",
  },
  "card.fewer": {
    en: "This level has {n} questions. Your test will use all of them.",
    ml: "ഈ ലെവലിൽ {n} ചോദ്യങ്ങളേ ഉള്ളൂ. ടെസ്റ്റിൽ എല്ലാം ഉപയോഗിക്കും.",
    tr: "Bu seviyede {n} soru var. Testinde hepsi kullanılacak.",
    bs: "Ovaj nivo ima {n} pitanja. Test će koristiti sva.",
  },
  "card.advanced": {
    en: "Timer & skill focus",
    ml: "ടൈമറും സ്കിൽ ഫോക്കസും",
    tr: "Süre ve beceri odağı",
    bs: "Tajmer i fokus vještine",
  },
  "timer.none": {
    en: "No timer",
    ml: "ടൈമർ വേണ്ട",
    tr: "Süre yok",
    bs: "Bez tajmera",
  },
  "timer.total": {
    en: "Whole test",
    ml: "മുഴുവൻ ടെസ്റ്റിന്",
    tr: "Tüm test",
    bs: "Cijeli test",
  },
  "timer.perQuestion": {
    en: "Per question",
    ml: "ഓരോ ചോദ്യത്തിനും",
    tr: "Soru başına",
    bs: "Po pitanju",
  },
  "card.minutes": {
    en: "{n} minutes",
    ml: "{n} മിനിറ്റ്",
    tr: "{n} dakika",
    bs: "{n} minuta",
  },
  "card.seconds": {
    en: "{n} seconds",
    ml: "{n} സെക്കൻഡ്",
    tr: "{n} saniye",
    bs: "{n} sekundi",
  },
  "card.perQ": {
    en: "{n}s per question",
    ml: "ഓരോ ചോദ്യത്തിനും {n} സെക്കൻഡ്",
    tr: "Soru başına {n} sn",
    bs: "{n} s po pitanju",
  },
  "card.timer": {
    en: "Timer",
    ml: "ടൈമർ",
    tr: "Süre",
    bs: "Tajmer",
  },
  "card.duration": {
    en: "Test duration",
    ml: "ടെസ്റ്റ് സമയം",
    tr: "Test süresi",
    bs: "Trajanje testa",
  },
  "card.perQuestionTime": {
    en: "Time per question",
    ml: "ഓരോ ചോദ്യത്തിനുമുള്ള സമയം",
    tr: "Soru başına süre",
    bs: "Vrijeme po pitanju",
  },
  "card.focus": {
    en: "Skill focus",
    ml: "സ്കിൽ ഫോക്കസ്",
    tr: "Beceri odağı",
    bs: "Fokus vještine",
  },
  "skill.all": {
    en: "All skills",
    ml: "എല്ലാ സ്കില്ലുകളും",
    tr: "Tüm beceriler",
    bs: "Sve vještine",
  },
  "skill.grammar": {
    en: "Grammar",
    ml: "ഗ്രാമർ",
    tr: "Gramer",
    bs: "Gramatika",
  },
  "skill.vocabulary": {
    en: "Vocabulary",
    ml: "വാക്കുകൾ",
    tr: "Kelime",
    bs: "Riječi",
  },
  "skill.reading": {
    en: "Reading",
    ml: "വായന",
    tr: "Okuma",
    bs: "Čitanje",
  },
  "skill.comprehension": {
    en: "Comprehension",
    ml: "മനസ്സിലാക്കൽ",
    tr: "Anlama",
    bs: "Razumijevanje",
  },
  "card.unavailable": {
    en: "Questions are unavailable right now. Try another level or ",
    ml: "ഇപ്പോൾ ചോദ്യങ്ങൾ ലഭ്യമല്ല. മറ്റൊരു ലെവൽ നോക്കൂ, അല്ലെങ്കിൽ ",
    tr: "Şu anda soru yok. Başka bir seviye dene ya da ",
    bs: "Pitanja trenutno nisu dostupna. Probajte drugi nivo ili ",
  },
  "card.reload": {
    en: "reload the page",
    ml: "പേജ് റീലോഡ് ചെയ്യൂ",
    tr: "sayfayı yenile",
    bs: "ponovo učitajte stranicu",
  },
  "card.preparing": {
    en: "Preparing your test…",
    ml: "ടെസ്റ്റ് തയ്യാറാക്കുന്നു…",
    tr: "Testin hazırlanıyor…",
    bs: "Pripremamo vaš test…",
  },
  "card.start": {
    en: "Start test",
    ml: "ടെസ്റ്റ് തുടങ്ങൂ",
    tr: "Teste başla",
    bs: "Započni test",
  },
  "card.questions": {
    en: "{n} questions",
    ml: "{n} ചോദ്യങ്ങൾ",
    tr: "{n} soru",
    bs: "{n} pitanja",
  },
  "card.takeTime": {
    en: "Take your time",
    ml: "സമയമെടുത്ത് ചെയ്യൂ",
    tr: "Acele etme",
    bs: "Bez žurbe",
  },
  "card.limit": {
    en: "{n}-minute limit",
    ml: "{n} മിനിറ്റ് പരിധി",
    tr: "{n} dakika sınırı",
    bs: "Ograničenje {n} minuta",
  },
  "card.free": {
    en: "Free",
    ml: "സൗജന്യം",
    tr: "Ücretsiz",
    bs: "Besplatno",
  },
  "card.noAccount": {
    en: "No account needed",
    ml: "അക്കൗണ്ട് വേണ്ട",
    tr: "Hesap gerekmez",
    bs: "Račun nije potreban",
  },
  "card.errStart": {
    en: "Could not start the test. Please try again.",
    ml: "ടെസ്റ്റ് തുടങ്ങാൻ കഴിഞ്ഞില്ല. വീണ്ടും ശ്രമിക്കൂ.",
    tr: "Test başlatılamadı. Lütfen tekrar dene.",
    bs: "Test nije moguće pokrenuti. Pokušajte ponovo.",
  },
  "card.errPrepare": {
    en: "Could not prepare your session. Please try again.",
    ml: "സെഷൻ തയ്യാറാക്കാൻ കഴിഞ്ഞില്ല. വീണ്ടും ശ്രമിക്കൂ.",
    tr: "Oturumun hazırlanamadı. Lütfen tekrar dene.",
    bs: "Sesiju nije moguće pripremiti. Pokušajte ponovo.",
  },
  "card.errNetwork": {
    en: "Check your connection and try again. Your settings are saved here.",
    ml: "ഇന്റർനെറ്റ് കണക്ഷൻ നോക്കിയിട്ട് വീണ്ടും ശ്രമിക്കൂ. നിങ്ങളുടെ സെറ്റിംഗ്സ് ഇവിടെ സേവ് ആണ്.",
    tr: "Bağlantını kontrol edip tekrar dene. Ayarların burada kayıtlı.",
    bs: "Provjerite vezu i pokušajte ponovo. Vaše postavke su sačuvane ovdje.",
  },
  // Test runner
  "run.loading": {
    en: "Loading session…",
    ml: "സെഷൻ ലോഡ് ചെയ്യുന്നു…",
    tr: "Oturum yükleniyor…",
    bs: "Učitavanje sesije…",
  },
  "run.title": {
    en: "German level test",
    ml: "ജർമ്മൻ ലെവൽ ടെസ്റ്റ്",
    tr: "Almanca seviye testi",
    bs: "Test nivoa njemačkog",
  },
  "run.exit": {
    en: "Exit test",
    ml: "ടെസ്റ്റ് നിർത്തൂ",
    tr: "Testten çık",
    bs: "Izađi iz testa",
  },
  "run.leaveTitle": {
    en: "Leave this test?",
    ml: "ഈ ടെസ്റ്റ് വിടണോ?",
    tr: "Bu testten çıkılsın mı?",
    bs: "Napustiti ovaj test?",
  },
  "run.leaveText": {
    en: "Your answers are saved on this device. Keep this page’s link to return to your session. If you set a whole-test timer, it keeps running while you’re away.",
    ml: "നിങ്ങളുടെ ഉത്തരങ്ങൾ ഈ ഉപകരണത്തിൽ സേവ് ആണ്. തിരിച്ചുവരാൻ ഈ പേജിന്റെ ലിങ്ക് സൂക്ഷിക്കൂ. മുഴുവൻ ടെസ്റ്റിനുള്ള ടൈമർ വെച്ചിട്ടുണ്ടെങ്കിൽ, നിങ്ങൾ പോയാലും അത് ഓടിക്കൊണ്ടിരിക്കും.",
    tr: "Cevapların bu cihazda kayıtlı. Oturumuna dönmek için bu sayfanın linkini sakla. Tüm test için süre ayarladıysan, sen yokken de işlemeye devam eder.",
    bs: "Vaši odgovori su sačuvani na ovom uređaju. Sačuvajte link ove stranice da se vratite. Ako ste postavili tajmer za cijeli test, on nastavlja teći dok vas nema.",
  },
  "run.keep": {
    en: "Keep learning",
    ml: "തുടരൂ",
    tr: "Devam et",
    bs: "Nastavi",
  },
  "run.leave": {
    en: "Leave test",
    ml: "ടെസ്റ്റ് വിടൂ",
    tr: "Testten çık",
    bs: "Napusti test",
  },
  "run.active": {
    en: "Active examination",
    ml: "ടെസ്റ്റ് നടക്കുന്നു",
    tr: "Devam eden sınav",
    bs: "Test u toku",
  },
  "run.general": {
    en: "General German",
    ml: "പൊതു ജർമ്മൻ",
    tr: "Genel Almanca",
    bs: "Opći njemački",
  },
  "run.progress": {
    en: "Progress",
    ml: "പുരോഗതി",
    tr: "İlerleme",
    bs: "Napredak",
  },
  "run.timeRemaining": {
    en: "Time remaining",
    ml: "ബാക്കി സമയം",
    tr: "Kalan süre",
    bs: "Preostalo vrijeme",
  },
  "run.thisQuestion": {
    en: "This question",
    ml: "ഈ ചോദ്യം",
    tr: "Bu soru",
    bs: "Ovo pitanje",
  },
  "run.submitError": {
    en: "Could not submit your test. Check your connection and try again. Your answers are still saved.",
    ml: "ടെസ്റ്റ് സബ്മിറ്റ് ചെയ്യാൻ കഴിഞ്ഞില്ല. കണക്ഷൻ നോക്കിയിട്ട് വീണ്ടും ശ്രമിക്കൂ. നിങ്ങളുടെ ഉത്തരങ്ങൾ സേവ് ആണ്.",
    tr: "Test gönderilemedi. Bağlantını kontrol edip tekrar dene. Cevapların hâlâ kayıtlı.",
    bs: "Test nije moguće poslati. Provjerite vezu i pokušajte ponovo. Vaši odgovori su i dalje sačuvani.",
  },
  "run.back": {
    en: "Back",
    ml: "പിന്നോട്ട്",
    tr: "Geri",
    bs: "Nazad",
  },
  "run.next": {
    en: "Next",
    ml: "അടുത്തത്",
    tr: "İleri",
    bs: "Dalje",
  },
  "run.retry": {
    en: "Retry submission",
    ml: "വീണ്ടും സബ്മിറ്റ് ചെയ്യൂ",
    tr: "Tekrar gönder",
    bs: "Pošalji ponovo",
  },
  "run.submitBlank": {
    en: "Submit ({n} blank)",
    ml: "സബ്മിറ്റ് ചെയ്യൂ ({n} ഉത്തരമില്ല)",
    tr: "Gönder ({n} boş)",
    bs: "Pošalji ({n} bez odgovora)",
  },
  "run.finish": {
    en: "Finish & submit",
    ml: "പൂർത്തിയാക്കി സബ്മിറ്റ് ചെയ്യൂ",
    tr: "Bitir ve gönder",
    bs: "Završi i pošalji",
  },
  "run.keys": {
    en: "Keys 1–4 select · Enter next · ",
    ml: "1–4 കീകൾ തിരഞ്ഞെടുക്കാൻ · Enter അടുത്തതിന് · ",
    tr: "1–4 tuşları seçer · Enter ileri · ",
    bs: "Tipke 1–4 biraju · Enter dalje · ",
  },
  "run.answered": {
    en: "{n} of {total} answered",
    ml: "{total}-ൽ {n} എണ്ണത്തിന് ഉത്തരം നൽകി",
    tr: "{total} sorudan {n} tanesi cevaplandı",
    bs: "Odgovoreno {n} od {total}",
  },
  "q.key": {
    en: "key {n}",
    ml: "കീ {n}",
    tr: "tuş {n}",
    bs: "tipka {n}",
  },
  "q.clear": {
    en: "Changed your mind? Tap your answer again to clear it.",
    ml: "മനസ്സ് മാറിയോ? ഉത്തരം മായ്ക്കാൻ അതിൽ വീണ്ടും തൊടൂ.",
    tr: "Fikrini mi değiştirdin? Silmek için cevabına tekrar dokun.",
    bs: "Predomislili ste se? Dodirnite odgovor ponovo da ga obrišete.",
  },
  "timer.allocated": {
    en: "{n} allocated",
    ml: "അനുവദിച്ചത് {n}",
    tr: "Ayrılan süre: {n}",
    bs: "Dodijeljeno: {n}",
  },
  "timer.left": {
    en: "{n}% left",
    ml: "{n}% ബാക്കി",
    tr: "%{n} kaldı",
    bs: "Preostalo {n}%",
  },
  "overlay.form": {
    en: "Form DP-02 · Analysing protocol",
    ml: "ഫോം DP-02 · വിശകലനം",
    tr: "Form DP-02 · Analiz",
    bs: "Obrazac DP-02 · Analiza",
  },
  "overlay.title": {
    en: "Reading your answers…",
    ml: "നിങ്ങളുടെ ഉത്തരങ്ങൾ വായിക്കുന്നു…",
    tr: "Cevapların okunuyor…",
    bs: "Čitamo vaše odgovore…",
  },
  "overlay.text": {
    en: "Mapping your CEFR level, skill gaps, and writing a personalised coach note. This takes a few seconds.",
    ml: "നിങ്ങളുടെ CEFR ലെവലും കുറവുകളും കണ്ടെത്തി, നിങ്ങൾക്കായി ഒരു കോച്ച് നോട്ട് എഴുതുന്നു. കുറച്ച് സെക്കൻഡ് മതി.",
    tr: "CEFR seviyen ve eksiklerin belirleniyor, sana özel bir koç notu yazılıyor. Birkaç saniye sürer.",
    bs: "Određujemo vaš CEFR nivo i slabe tačke i pišemo ličnu napomenu. Ovo traje nekoliko sekundi.",
  },
  // Result page (/test/result/[token])
  "res.title": {
    en: "Your results are in.",
    ml: "നിങ്ങളുടെ റിസൾട്ട് തയ്യാർ.",
    tr: "Sonuçların hazır.",
    bs: "Vaši rezultati su tu.",
  },
  "res.lead": {
    en: "CEFR estimate, skill breakdown, and a written coach note based on the answers you gave, not generic textbook advice.",
    ml: "CEFR ലെവൽ, ഓരോ സ്കില്ലിലെയും സ്കോർ, നിങ്ങളുടെ ഉത്തരങ്ങൾ നോക്കി എഴുതിയ ഒരു കോച്ച് നോട്ട്. പൊതുവായ ടെക്സ്റ്റ്ബുക്ക് ഉപദേശമല്ല.",
    tr: "CEFR seviye tahmini, beceri dağılımı ve verdiğin cevaplara göre yazılmış bir koç notu. Genel ders kitabı tavsiyesi değil.",
    bs: "Procjena CEFR nivoa, rezultat po vještinama i napomena napisana prema vašim odgovorima, a ne opći savjeti iz udžbenika.",
  },
  "res.protocol": {
    en: "Inspection protocol",
    ml: "പരിശോധനാ റിപ്പോർട്ട്",
    tr: "Değerlendirme raporu",
    bs: "Izvještaj o provjeri",
  },
  "res.no": {
    en: "No. {n}",
    ml: "നമ്പർ {n}",
    tr: "No. {n}",
    bs: "Br. {n}",
  },
  "res.estimated": {
    en: "Estimated level",
    ml: "കണക്കാക്കിയ ലെവൽ",
    tr: "Tahmini seviye",
    bs: "Procijenjeni nivo",
  },
  "res.correct": {
    en: "{n} of {total} correct",
    ml: "{total}-ൽ {n} ശരി",
    tr: "{total} sorudan {n} doğru",
    bs: "Tačno {n} od {total}",
  },
  "res.ticks": {
    en: "{n}/{total} ticks",
    ml: "{total}-ൽ {n}",
    tr: "{total} çizgiden {n}",
    bs: "{n}/{total} crtica",
  },
  "cefr.A1": {
    en: "basic everyday phrases",
    ml: "ദൈനംദിന അടിസ്ഥാന വാചകങ്ങൾ",
    tr: "günlük temel ifadeler",
    bs: "osnovne svakodnevne fraze",
  },
  "cefr.A2": {
    en: "simple routine exchanges",
    ml: "ലളിതമായ സാധാരണ സംഭാഷണങ്ങൾ",
    tr: "basit günlük konuşmalar",
    bs: "jednostavni rutinski razgovori",
  },
  "cefr.B1": {
    en: "independent at work",
    ml: "ജോലിസ്ഥലത്ത് സ്വന്തമായി കൈകാര്യം ചെയ്യാം",
    tr: "iş yerinde bağımsız",
    bs: "samostalni na poslu",
  },
  "cefr.B2": {
    en: "fluent in most situations",
    ml: "മിക്ക സാഹചര്യങ്ങളിലും ഒഴുക്കോടെ",
    tr: "çoğu durumda akıcı",
    bs: "tečni u većini situacija",
  },
  "cefr.C1": {
    en: "confident and nuanced",
    ml: "ആത്മവിശ്വാസത്തോടെ, സൂക്ഷ്മമായി",
    tr: "kendinden emin ve incelikli",
    bs: "sigurni i precizni",
  },
  "cefr.C2": {
    en: "near-native command",
    ml: "ഏതാണ്ട് മാതൃഭാഷ പോലെ",
    tr: "anadile yakın hâkimiyet",
    bs: "gotovo kao izvorni govornik",
  },
  "bound.atLeast": {
    en: "or higher",
    ml: "അല്ലെങ്കിൽ അതിനു മുകളിൽ",
    tr: "veya üstü",
    bs: "ili više",
  },
  "bound.atMost": {
    en: "or lower",
    ml: "അല്ലെങ്കിൽ അതിനു താഴെ",
    tr: "veya altı",
    bs: "ili niže",
  },
  "bound.atLeastHint": {
    en: "You passed the hardest questions in this test. Take the {next} test to see how far you get.",
    ml: "ഈ ടെസ്റ്റിലെ ഏറ്റവും കടുപ്പമുള്ള ചോദ്യങ്ങളും നിങ്ങൾ ശരിയാക്കി. എത്രത്തോളം പോകാമെന്ന് അറിയാൻ {next} ടെസ്റ്റ് എഴുതൂ.",
    tr: "Bu testin en zor sorularını geçtin. Ne kadar ilerleyebileceğini görmek için {next} testini çöz.",
    bs: "Prošli ste najteža pitanja u ovom testu. Uradite test „{next}” da vidite koliko daleko možete.",
  },
  "bound.atMostHint": {
    en: "This test started above {level}. Take the {below} test to pin down your level.",
    ml: "ഈ ടെസ്റ്റ് {level}-ന് മുകളിൽ നിന്നാണ് തുടങ്ങിയത്. ലെവൽ കൃത്യമായി അറിയാൻ {below} ടെസ്റ്റ് എഴുതൂ.",
    tr: "Bu test {level} seviyesinin üstünden başladı. Seviyeni netleştirmek için {below} testini çöz.",
    bs: "Ovaj test je počeo iznad nivoa {level}. Uradite test „{below}” da tačno odredite svoj nivo.",
  },
  "act.retake": {
    en: "Take another test",
    ml: "മറ്റൊരു ടെസ്റ്റ് എഴുതൂ",
    tr: "Başka bir test çöz",
    bs: "Uradite još jedan test",
  },
  "act.vocab": {
    en: "Study vocabulary",
    ml: "വാക്കുകൾ പഠിക്കൂ",
    tr: "Kelime çalış",
    bs: "Učite riječi",
  },
  "act.home": {
    en: "Home",
    ml: "ഹോം",
    tr: "Ana sayfa",
    bs: "Početna",
  },
  "res.optional": {
    en: "(optional)",
    ml: "(നിർബന്ധമില്ല)",
    tr: "(isteğe bağlı)",
    bs: "(nije obavezno)",
  },
  "fb.question": {
    en: "Was this level accurate?",
    ml: "ഈ ലെവൽ ശരിയാണോ?",
    tr: "Bu seviye doğru mu?",
    bs: "Je li ovaj nivo tačan?",
  },
  "fb.rate": {
    en: "Rate your level estimate",
    ml: "ലെവൽ വിലയിരുത്തൂ",
    tr: "Seviye tahminini değerlendir",
    bs: "Ocijenite procjenu nivoa",
  },
  "fb.accurate": {
    en: "About right",
    ml: "ഏകദേശം ശരി",
    tr: "Aşağı yukarı doğru",
    bs: "Otprilike tačno",
  },
  "fb.tooHigh": {
    en: "Too high",
    ml: "കൂടുതലാണ്",
    tr: "Çok yüksek",
    bs: "Previsoko",
  },
  "fb.tooLow": {
    en: "Too low",
    ml: "കുറവാണ്",
    tr: "Çok düşük",
    bs: "Prenisko",
  },
  "fb.more": {
    en: "Thanks! Anything to add?",
    ml: "നന്ദി! കൂടുതൽ എന്തെങ്കിലും പറയാനുണ്ടോ?",
    tr: "Teşekkürler! Eklemek istediğin bir şey var mı?",
    bs: "Hvala! Želite li nešto dodati?",
  },
  "fb.commentLabel": {
    en: "Comment about your result",
    ml: "റിസൾട്ടിനെക്കുറിച്ചുള്ള അഭിപ്രായം",
    tr: "Sonucun hakkında yorum",
    bs: "Komentar o rezultatu",
  },
  "fb.placeholder": {
    en: "e.g. I have a B1 certificate, or a question seemed wrong",
    ml: "ഉദാ: എനിക്ക് B1 സർട്ടിഫിക്കറ്റ് ഉണ്ട്, അല്ലെങ്കിൽ ഒരു ചോദ്യം തെറ്റാണെന്ന് തോന്നി",
    tr: "örn. B1 sertifikam var ya da bir soru yanlış görünüyordu",
    bs: "npr. imam B1 certifikat ili mi se jedno pitanje činilo pogrešnim",
  },
  "fb.send": {
    en: "Send",
    ml: "അയക്കൂ",
    tr: "Gönder",
    bs: "Pošalji",
  },
  "fb.done": {
    en: "Done",
    ml: "കഴിഞ്ഞു",
    tr: "Tamam",
    bs: "Gotovo",
  },
  "fb.counter": {
    en: "{n}/500 · anonymous",
    ml: "{n}/500 · പേരില്ലാതെ",
    tr: "{n}/500 · anonim",
    bs: "{n}/500 · anonimno",
  },
  "fb.thanks": {
    en: "Thanks! Your feedback helps us make the level estimate more accurate.",
    ml: "നന്ദി! ലെവൽ കൂടുതൽ കൃത്യമാക്കാൻ നിങ്ങളുടെ അഭിപ്രായം സഹായിക്കും.",
    tr: "Teşekkürler! Geri bildirimin seviye tahminini daha doğru yapmamıza yardımcı olur.",
    bs: "Hvala! Vaše mišljenje nam pomaže da procjena nivoa bude tačnija.",
  },
  "fb.error": {
    en: "Could not send your feedback. Please try again.",
    ml: "അഭിപ്രായം അയക്കാനായില്ല. വീണ്ടും ശ്രമിക്കൂ.",
    tr: "Geri bildirimin gönderilemedi. Lütfen tekrar dene.",
    bs: "Mišljenje nije poslano. Pokušajte ponovo.",
  },
  "ai.label": {
    en: "Written analysis · AI coach",
    ml: "എഴുതിയ വിശകലനം · AI കോച്ച്",
    tr: "Yazılı analiz · Yapay zekâ koçu",
    bs: "Pisana analiza · AI trener",
  },
  "ai.english": {
    en: "The coach note is written in English.",
    ml: "കോച്ച് നോട്ട് ഇംഗ്ലീഷിലാണ്.",
    tr: "Koç notu İngilizce yazılmıştır.",
    bs: "Napomena trenera je napisana na engleskom.",
  },
  "share.button": {
    en: "Share my result",
    ml: "റിസൾട്ട് ഷെയർ ചെയ്യൂ",
    tr: "Sonucumu paylaş",
    bs: "Podijeli rezultat",
  },
  "share.copied": {
    en: "Link copied",
    ml: "ലിങ്ക് കോപ്പി ചെയ്തു",
    tr: "Bağlantı kopyalandı",
    bs: "Link kopiran",
  },
  "share.title": {
    en: "My WortSchicht result",
    ml: "എന്റെ WortSchicht റിസൾട്ട്",
    tr: "WortSchicht sonucum",
    bs: "Moj WortSchicht rezultat",
  },
  "share.prompt": {
    en: "Copy this link to share your result:",
    ml: "റിസൾട്ട് ഷെയർ ചെയ്യാൻ ഈ ലിങ്ക് കോപ്പി ചെയ്യൂ:",
    tr: "Sonucunu paylaşmak için bu bağlantıyı kopyala:",
    bs: "Kopirajte ovaj link da podijelite rezultat:",
  },
  "share.textGeneral": {
    en: "I reached level {level} ({pct}%) in the general German test on WortSchicht. Free, no sign-up. Test your German:",
    ml: "WortSchicht-ലെ പൊതു ജർമ്മൻ ടെസ്റ്റിൽ എനിക്ക് {level} ലെവൽ ({pct}%) കിട്ടി. സൗജന്യം, സൈൻ അപ്പ് വേണ്ട. നിങ്ങളുടെ ജർമ്മൻ ടെസ്റ്റ് ചെയ്യൂ:",
    tr: "WortSchicht’teki genel Almanca testinde {level} seviyesine ulaştım (%{pct}). Ücretsiz, kayıt yok. Almancanı test et:",
    bs: "Na općem testu njemačkog na WortSchichtu dostigao/la sam nivo {level} ({pct}%). Besplatno, bez registracije. Testirajte svoj njemački:",
  },
  "share.textProf": {
    en: "I reached level {level} ({pct}%) in the {name} German test on WortSchicht. Free, no sign-up. Test your German:",
    ml: "WortSchicht-ലെ {name} ജർമ്മൻ ടെസ്റ്റിൽ എനിക്ക് {level} ലെവൽ ({pct}%) കിട്ടി. സൗജന്യം, സൈൻ അപ്പ് വേണ്ട. നിങ്ങളുടെ ജർമ്മൻ ടെസ്റ്റ് ചെയ്യൂ:",
    tr: "WortSchicht’teki {name} Almanca testinde {level} seviyesine ulaştım (%{pct}). Ücretsiz, kayıt yok. Almancanı test et:",
    bs: "Na testu njemačkog za zanimanje {name} na WortSchichtu dostigao/la sam nivo {level} ({pct}%). Besplatno, bez registracije. Testirajte svoj njemački:",
  },
  "pdf.button": {
    en: "Download PDF",
    ml: "PDF ഡൗൺലോഡ് ചെയ്യൂ",
    tr: "PDF indir",
    bs: "Preuzmi PDF",
  },
  "pdf.name": {
    en: "Your name on the PDF",
    ml: "PDF-ൽ നിങ്ങളുടെ പേര്",
    tr: "PDF’teki adın",
    bs: "Vaše ime na PDF-u",
  },
  "pdf.note": {
    en: "Your name is only printed on the file. It isn’t saved. The PDF is a practice level estimate, not an official language certificate.",
    ml: "പേര് ഫയലിൽ പ്രിന്റ് ചെയ്യുക മാത്രമേ ചെയ്യൂ, എവിടെയും സേവ് ചെയ്യില്ല. ഈ PDF ഒരു പ്രാക്ടീസ് ലെവൽ മാത്രമാണ്, ഔദ്യോഗിക ഭാഷാ സർട്ടിഫിക്കറ്റ് അല്ല.",
    tr: "Adın yalnızca dosyaya yazdırılır, kaydedilmez. Bu PDF bir alıştırma seviye tahminidir, resmî bir dil sertifikası değildir.",
    bs: "Vaše ime se samo ispisuje na fajlu i ne čuva se. PDF je procjena nivoa za vježbu, a ne službeni jezički certifikat.",
  },
  "pdf.english": {
    en: "The PDF itself is in English.",
    ml: "PDF ഫയൽ ഇംഗ്ലീഷിലാണ്.",
    tr: "PDF dosyası İngilizcedir.",
    bs: "Sam PDF je na engleskom.",
  },
  "pdf.cancel": {
    en: "Cancel",
    ml: "റദ്ദാക്കൂ",
    tr: "İptal",
    bs: "Odustani",
  },
  "rev.eyebrow": {
    en: "Appendix · Answer log",
    ml: "അനുബന്ധം · ഉത്തരങ്ങൾ",
    tr: "Ek · Cevap kaydı",
    bs: "Prilog · Zapisnik odgovora",
  },
  "rev.title": {
    en: "Review every answer",
    ml: "എല്ലാ ഉത്തരങ്ങളും നോക്കൂ",
    tr: "Tüm cevapları incele",
    bs: "Pregledajte sve odgovore",
  },
  "rev.filter": {
    en: "Filter answers",
    ml: "ഉത്തരങ്ങൾ ഫിൽട്ടർ ചെയ്യൂ",
    tr: "Cevapları filtrele",
    bs: "Filtriraj odgovore",
  },
  "rev.all": {
    en: "All ({n})",
    ml: "എല്ലാം ({n})",
    tr: "Tümü ({n})",
    bs: "Svi ({n})",
  },
  "rev.incorrect": {
    en: "Incorrect ({n})",
    ml: "തെറ്റിയവ ({n})",
    tr: "Yanlış ({n})",
    bs: "Netačni ({n})",
  },
  "rev.skipped": {
    en: "Skipped ({n})",
    ml: "വിട്ടുപോയവ ({n})",
    tr: "Atlanan ({n})",
    bs: "Preskočeni ({n})",
  },
  "rev.noSkippedTitle": {
    en: "No skipped questions",
    ml: "വിട്ടുപോയ ചോദ്യങ്ങളില്ല",
    tr: "Atlanan soru yok",
    bs: "Nema preskočenih pitanja",
  },
  "rev.noSkippedText": {
    en: "You answered every question.",
    ml: "എല്ലാ ചോദ്യങ്ങൾക്കും നിങ്ങൾ ഉത്തരം നൽകി.",
    tr: "Her soruyu cevapladın.",
    bs: "Odgovorili ste na svako pitanje.",
  },
  "rev.perfectTitle": {
    en: "Perfect run — nothing to review",
    ml: "എല്ലാം ശരി — നോക്കാൻ ഒന്നുമില്ല",
    tr: "Kusursuz — incelenecek bir şey yok",
    bs: "Savršeno — nema šta pregledati",
  },
  "rev.perfectText": {
    en: "Every answer was correct. Take a harder difficulty next time.",
    ml: "എല്ലാ ഉത്തരങ്ങളും ശരിയായിരുന്നു. അടുത്ത തവണ കൂടുതൽ കടുപ്പമുള്ള ലെവൽ എടുക്കൂ.",
    tr: "Tüm cevaplar doğruydu. Bir dahaki sefere daha zor bir seviye seç.",
    bs: "Svi odgovori su bili tačni. Sljedeći put izaberite teži nivo.",
  },
  "rev.notAnswered": {
    en: "· Not answered",
    ml: "· ഉത്തരം നൽകിയില്ല",
    tr: "· Cevaplanmadı",
    bs: "· Bez odgovora",
  },
  "rev.correct": {
    en: "Correct",
    ml: "ശരി",
    tr: "Doğru",
    bs: "Tačno",
  },
  "rev.yours": {
    en: "Yours",
    ml: "നിങ്ങളുടേത്",
    tr: "Seninki",
    bs: "Vaš",
  },
} satisfies Record<string, Entry>;

export type TestKey = keyof typeof TEST_TEXT;

/** A test-page string in `lang`, with `{placeholders}` filled from `vars`. */
export function testText(key: TestKey, lang: SiteLang, vars: Record<string, string | number> = {}): string {
  const entry: Entry = TEST_TEXT[key];
  const text = lang === "en" ? entry.en : entry[lang];
  return text.replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match));
}

/** `levelBoundNote` in the learner's language: "or higher" / "or lower" and which test to take next. */
export function levelBoundText(
  level: CefrLevel,
  bound: "exact" | "atLeast" | "atMost" | undefined,
  lang: SiteLang,
): { suffix: string; hint: string } | null {
  if (bound === "atLeast") {
    const up = CEFR_ORDER[Math.min(cefrIndex(level) + 1, CEFR_ORDER.length - 1)];
    const next = testText(`diff.${difficultyForLevel(up)}` as TestKey, lang);
    return { suffix: testText("bound.atLeast", lang), hint: testText("bound.atLeastHint", lang, { next }) };
  }
  if (bound === "atMost") {
    const below = testText(`diff.${difficultyForLevel(level)}` as TestKey, lang);
    return { suffix: testText("bound.atMost", lang), hint: testText("bound.atMostHint", lang, { level, below }) };
  }
  return null;
}

/** The text shared with a result link, in the learner's language. */
export function shareText(
  opts: { cefr: string; scorePercent: number; professionName: string | null; levelSuffix?: string },
  lang: SiteLang,
): string {
  const level = opts.levelSuffix ? `${opts.cefr} ${opts.levelSuffix}` : opts.cefr;
  return opts.professionName
    ? testText("share.textProf", lang, { level, pct: opts.scorePercent, name: opts.professionName })
    : testText("share.textGeneral", lang, { level, pct: opts.scorePercent });
}
