import type { SiteLang } from "@/lib/public/site-langs";

/**
 * Homepage section text in every site language. `{n}` is replaced with a number.
 * The server renders English; `<T>` swaps in the learner's language after load.
 */
type Entry = { en: string } & Partial<Record<Exclude<SiteLang, "en">, string>>;

export const HOME_TEXT = {
  // Pillars
  "pillars.title": {
    en: "Learn, test and get ready to work in Germany.",
    ml: "ജർമ്മനിയിൽ ജോലിക്ക് തയ്യാറാകാൻ: പഠിക്കൂ, ടെസ്റ്റ് ചെയ്യൂ.",
    tr: "Öğren, kendini test et ve Almanya'da çalışmaya hazırlan.",
    bs: "Učite, testirajte se i pripremite se za posao u Njemačkoj.",
  },
  "pillars.tests.title": {
    en: "German tests",
    ml: "ജർമ്മൻ ടെസ്റ്റുകൾ",
    tr: "Almanca testleri",
    bs: "Testovi njemačkog",
  },
  "pillars.tests.body": {
    en: "General and profession tests, A1 to C2.",
    ml: "General, പ്രൊഫഷൻ ടെസ്റ്റുകൾ, A1 മുതൽ C2 വരെ.",
    tr: "Genel ve mesleğe özel testler, A1'den C2'ye.",
    bs: "Opći testovi i testovi za zanimanja, od A1 do C2.",
  },
  "pillars.vocab.title": { en: "Vocabulary", ml: "വാക്കുകൾ", tr: "Kelimeler", bs: "Riječi" },
  "pillars.vocab.body": {
    en: "Work words with audio and example sentences.",
    ml: "ജോലിസ്ഥലത്തെ വാക്കുകൾ, ഓഡിയോയും ഉദാഹരണ വാക്യങ്ങളും സഹിതം.",
    tr: "Sesli okunuşu ve örnek cümleleriyle iş kelimeleri.",
    bs: "Riječi s posla, sa zvukom i primjerima rečenica.",
  },
  "pillars.practice.title": {
    en: "Practice German",
    ml: "ജർമ്മൻ പരിശീലിക്കൂ",
    tr: "Almanca pratik",
    bs: "Vježbajte njemački",
  },
  "pillars.practice.body": {
    en: "Chat through real situations at work.",
    ml: "ജോലിസ്ഥലത്തെ യഥാർത്ഥ സാഹചര്യങ്ങളിൽ ചാറ്റ് ചെയ്ത് പഠിക്കൂ.",
    tr: "İşteki gerçek durumları sohbetle çalış.",
    bs: "Kroz razgovor prođite stvarne situacije s posla.",
  },
  "pillars.blog.title": {
    en: "Community blog",
    ml: "കമ്മ്യൂണിറ്റി ബ്ലോഗ്",
    tr: "Topluluk blogu",
    bs: "Blog zajednice",
  },
  "pillars.blog.body": {
    en: "Stories and tips from people in Germany.",
    ml: "ജർമ്മനിയിലുള്ളവരുടെ അനുഭവങ്ങളും ടിപ്പുകളും.",
    tr: "Almanya'daki insanlardan hikâyeler ve ipuçları.",
    bs: "Priče i savjeti ljudi koji žive u Njemačkoj.",
  },

  // Professions
  "prof.title": {
    en: "{n} professions. A test and a word list for each.",
    ml: "{n} പ്രൊഫഷനുകൾ. ഓരോന്നിനും ഒരു ടെസ്റ്റും വാക്കുകളുടെ ലിസ്റ്റും.",
    tr: "{n} meslek. Her biri için bir test ve bir kelime listesi.",
    bs: "{n} zanimanja. Za svako test i lista riječi.",
  },
  "prof.titleEmpty": {
    en: "Your trade. Your German.",
    ml: "നിങ്ങളുടെ ജോലി. നിങ്ങളുടെ ജർമ്മൻ.",
    tr: "Senin mesleğin. Senin Almancan.",
    bs: "Vaše zanimanje. Vaš njemački.",
  },
  "prof.lead": {
    en: "Pick yours to start its test, or open its word list. Questions use the words of an actual shift.",
    ml: "നിങ്ങളുടെ പ്രൊഫഷൻ തിരഞ്ഞെടുത്ത് ടെസ്റ്റ് തുടങ്ങൂ, അല്ലെങ്കിൽ വാക്കുകളുടെ ലിസ്റ്റ് തുറക്കൂ. ചോദ്യങ്ങളിൽ യഥാർത്ഥ ഷിഫ്റ്റിലെ വാക്കുകളാണ്.",
    tr: "Mesleğini seç, testine başla ya da kelime listesini aç. Sorular gerçek bir vardiyanın kelimelerini kullanır.",
    bs: "Odaberite svoje zanimanje i započnite test ili otvorite listu riječi. Pitanja koriste riječi iz prave smjene.",
  },

  // How it works
  "how.title": {
    en: "Your CEFR level, in one sitting.",
    ml: "ഒറ്റ ഇരിപ്പിൽ നിങ്ങളുടെ CEFR ലെവൽ.",
    tr: "CEFR seviyen, tek oturumda.",
    bs: "Vaš CEFR nivo, u jednom pokušaju.",
  },
  "how.lead": {
    en: "Generic “improve your grammar” feedback is useless. You get what is blocking you, in the context of your trade.",
    ml: "“ഗ്രാമർ മെച്ചപ്പെടുത്തൂ” പോലുള്ള പൊതുവായ ഫീഡ്ബാക്ക് കൊണ്ട് കാര്യമില്ല. നിങ്ങളെ പിന്നോട്ട് വലിക്കുന്നത് എന്താണെന്ന്, നിങ്ങളുടെ ജോലിയുടെ സന്ദർഭത്തിൽ തന്നെ കാണാം.",
    tr: "“Gramerini geliştir” gibi genel geri bildirimler işe yaramaz. Seni neyin durdurduğunu, kendi mesleğinin bağlamında görürsün.",
    bs: "Opći savjet “popravite gramatiku” ne pomaže. Dobijete ono što vas koči, u kontekstu vašeg zanimanja.",
  },

  // Vocabulary
  "vocab.title": {
    en: "Words from the shift. Tap to flip.",
    ml: "ഷിഫ്റ്റിലെ വാക്കുകൾ. മറിക്കാൻ ടാപ്പ് ചെയ്യൂ.",
    tr: "Vardiyadan kelimeler. Çevirmek için dokun.",
    bs: "Riječi iz smjene. Dodirnite da okrenete karticu.",
  },
  "vocab.lead": {
    en: "Every word list is free, with pronunciation and a sentence from real work.",
    ml: "എല്ലാ വാക്കുകളുടെ ലിസ്റ്റുകളും സൗജന്യമാണ്, ഉച്ചാരണവും യഥാർത്ഥ ജോലിയിലെ ഒരു വാക്യവും സഹിതം.",
    tr: "Tüm kelime listeleri ücretsiz; okunuşu ve gerçek işten bir cümleyle.",
    bs: "Sve liste riječi su besplatne, s izgovorom i rečenicom s pravog posla.",
  },
  "vocab.link": {
    en: "Open the vocabulary library",
    ml: "വാക്കുകളുടെ ലൈബ്രറി തുറക്കൂ",
    tr: "Kelime kütüphanesini aç",
    bs: "Otvorite biblioteku riječi",
  },

  // Practice
  "practice.title": {
    en: "Practise like it's your first week.",
    ml: "ആദ്യ ആഴ്ചയിലെന്ന പോലെ പരിശീലിക്കൂ.",
    tr: "İlk haftanmış gibi pratik yap.",
    bs: "Vježbajte kao da vam je prva sedmica.",
  },
  "practice.lead": {
    en: "Stories from {n} work, and a full B1 mock exam. Free, no sign-up.",
    ml: "ജോലിസ്ഥലങ്ങളിൽ നിന്നുള്ള കഥകളും ഒരു മുഴുവൻ B1 മോക്ക് പരീക്ഷയും. സൗജന്യം, sign-up വേണ്ട.",
    tr: "İş yerlerinden hikâyeler ve eksiksiz bir B1 deneme sınavı. Ücretsiz, kayıt gerekmez.",
    bs: "Priče s radnih mjesta i cijeli probni ispit B1. Besplatno, bez registracije.",
  },
  "practice.reading.title": { en: "Reading", ml: "വായന", tr: "Okuma", bs: "Čitanje" },
  "practice.reading.body": {
    en: "Short stories from German workplaces: a ward handover, a repair at a customer's home, a busy Saturday in the kitchen. Answer five questions, then check the English.",
    ml: "ജർമ്മൻ ജോലിസ്ഥലങ്ങളിലെ ചെറിയ കഥകൾ: വാർഡിലെ handover, ഒരു കസ്റ്റമറുടെ വീട്ടിലെ റിപ്പയർ, അടുക്കളയിലെ തിരക്കുള്ള ശനിയാഴ്ച. അഞ്ച് ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകി ഇംഗ്ലീഷ് പരിഭാഷ നോക്കൂ.",
    tr: "Alman iş yerlerinden kısa hikâyeler: serviste vardiya devri, bir müşterinin evinde onarım, mutfakta yoğun bir cumartesi. Beş soruyu cevapla, sonra İngilizcesine bak.",
    bs: "Kratke priče s njemačkih radnih mjesta: primopredaja na odjelu, popravka kod mušterije, gužva u kuhinji subotom. Odgovorite na pet pitanja, pa provjerite engleski prijevod.",
  },
  "practice.reading.cta": { en: "Start reading", ml: "വായന തുടങ്ങൂ", tr: "Okumaya başla", bs: "Počnite čitati" },
  "practice.listening.title": { en: "Listening", ml: "കേൾക്കൽ", tr: "Dinleme", bs: "Slušanje" },
  "practice.listening.body": {
    en: "New stories made for the ear: a voicemail about your shift, a customer on the phone, the briefing before service. The text stays hidden; slow it down if you need to, then see what you heard.",
    ml: "കേൾക്കാനായി തയ്യാറാക്കിയ പുതിയ കഥകൾ: ഷിഫ്റ്റിനെക്കുറിച്ചുള്ള voicemail, ഫോണിലെ കസ്റ്റമർ, സർവീസിന് മുമ്പുള്ള briefing. ടെക്സ്റ്റ് മറച്ചിരിക്കും; വേണമെങ്കിൽ വേഗത കുറയ്ക്കാം, പിന്നെ കേട്ടത് നോക്കാം.",
    tr: "Dinlemek için hazırlanmış yeni hikâyeler: vardiyanla ilgili bir sesli mesaj, telefondaki bir müşteri, servisten önceki toplantı. Metin gizli kalır; gerekirse yavaşlat, sonra ne duyduğuna bak.",
    bs: "Nove priče za slušanje: govorna poruka o vašoj smjeni, mušterija na telefonu, dogovor prije smjene. Tekst ostaje skriven; usporite ako treba, pa pogledajte šta ste čuli.",
  },
  "practice.listening.cta": {
    en: "Start listening",
    ml: "കേൾക്കാൻ തുടങ്ങൂ",
    tr: "Dinlemeye başla",
    bs: "Počnite slušati",
  },
  "practice.stories": {
    en: "{n} stories · A2–B1",
    ml: "{n} കഥകൾ · A2–B1",
    tr: "{n} hikâye · A2–B1",
    bs: "{n} priča · A2–B1",
  },
  "practice.exam.title": { en: "B1 mock exam", ml: "B1 മോക്ക് പരീക്ഷ", tr: "B1 deneme sınavı", bs: "Probni ispit B1" },
  "practice.exam.body": {
    en: "A full practice exam in the style of the real B1: reading, listening, language elements and writing, timed like the real thing. Your writing is marked by AI.",
    ml: "യഥാർത്ഥ B1 പരീക്ഷയുടെ രീതിയിലുള്ള ഒരു മുഴുവൻ പരിശീലന പരീക്ഷ: വായന, കേൾക്കൽ, ഭാഷാ ഘടകങ്ങൾ, എഴുത്ത്, യഥാർത്ഥ പരീക്ഷയുടെ അതേ സമയത്തിൽ. നിങ്ങളുടെ എഴുത്ത് AI മാർക്ക് ചെയ്യും.",
    tr: "Gerçek B1 tarzında eksiksiz bir deneme sınavı: okuma, dinleme, dil yapıları ve yazma, gerçeği gibi süreli. Yazdıklarını yapay zekâ puanlar.",
    bs: "Cijeli probni ispit po uzoru na pravi B1: čitanje, slušanje, jezički elementi i pisanje, s vremenom kao na pravom ispitu. Vaše pisanje ocjenjuje AI.",
  },
  "practice.exam.meta": {
    en: "4 parts · writing marked by AI",
    ml: "4 ഭാഗങ്ങൾ · എഴുത്ത് AI മാർക്ക് ചെയ്യും",
    tr: "4 bölüm · yazma yapay zekâ ile puanlanır",
    bs: "4 dijela · pisanje ocjenjuje AI",
  },
  "practice.exam.cta": {
    en: "Start the mock exam",
    ml: "മോക്ക് പരീക്ഷ തുടങ്ങൂ",
    tr: "Deneme sınavına başla",
    bs: "Započnite probni ispit",
  },
  "practice.roadmap.label": {
    en: "Roadmap A1–C1",
    ml: "റോഡ്മാപ്പ് A1–C1",
    tr: "Yol haritası A1–C1",
    bs: "Plan učenja A1–C1",
  },
  "practice.roadmap.note": {
    en: "What to learn at each level, in order, with a checklist",
    ml: "ഓരോ ലെവലിലും എന്ത് പഠിക്കണം, ക്രമത്തിൽ, ഒരു ചെക്ക്‌ലിസ്റ്റ് സഹിതം",
    tr: "Her seviyede neyi, hangi sırayla öğreneceğin; kontrol listesiyle",
    bs: "Šta učiti na svakom nivou, redom, s listom za provjeru",
  },
  "practice.basics.label": {
    en: "Alphabet & numbers",
    ml: "അക്ഷരമാലയും അക്കങ്ങളും",
    tr: "Alfabe ve sayılar",
    bs: "Abeceda i brojevi",
  },
  "practice.basics.note": {
    en: "New to German? Start here: Ä Ö Ü ß and numbers with audio",
    ml: "ജർമ്മൻ പുതിയതാണോ? ഇവിടെ തുടങ്ങൂ: Ä Ö Ü ß, അക്കങ്ങൾ ഓഡിയോ സഹിതം",
    tr: "Almancada yeni misin? Buradan başla: Ä Ö Ü ß ve sesli sayılar",
    bs: "Tek počinjete s njemačkim? Počnite ovdje: Ä Ö Ü ß i brojevi sa zvukom",
  },
  "practice.challenge.label": {
    en: "Say-it challenge",
    ml: "Say-it ചലഞ്ച്",
    tr: "Söyle-bakalım meydan okuması",
    bs: "Izgovori-izazov",
  },
  "practice.challenge.note": {
    en: "A new long German word every day. Say it and get your score",
    ml: "എല്ലാ ദിവസവും ഒരു പുതിയ നീണ്ട ജർമ്മൻ വാക്ക്. പറഞ്ഞ് നിങ്ങളുടെ സ്കോർ നേടൂ",
    tr: "Her gün yeni ve uzun bir Almanca kelime. Söyle ve puanını al",
    bs: "Svaki dan nova duga njemačka riječ. Izgovorite je i dobijte rezultat",
  },
  new: { en: "New", ml: "പുതിയത്", tr: "Yeni", bs: "Novo" },

  // Stories
  "stories.title": {
    en: "Written by people who did it.",
    ml: "അത് ചെയ്തവർ തന്നെ എഴുതിയത്.",
    tr: "Bunu yaşamış insanlar yazdı.",
    bs: "Napisali ljudi koji su to prošli.",
  },
  "stories.titleEmpty": {
    en: "Tell the next person what you wish you'd known.",
    ml: "നിങ്ങൾക്ക് അന്ന് അറിയാമായിരുന്നെങ്കിൽ എന്ന് തോന്നിയത് അടുത്തയാളോട് പറയൂ.",
    tr: "Keşke bilseydim dediğin şeyi bir sonraki kişiye anlat.",
    bs: "Recite sljedećoj osobi ono što biste voljeli da ste znali.",
  },
  "stories.lead": {
    en: "Stories from people who moved to Germany for work, checked by an editor before they go up.",
    ml: "ജോലിക്കായി ജർമ്മനിയിലേക്ക് പോയവരുടെ കഥകൾ, പ്രസിദ്ധീകരിക്കുന്നതിന് മുമ്പ് ഒരു എഡിറ്റർ പരിശോധിച്ചത്.",
    tr: "Çalışmak için Almanya'ya taşınan insanların hikâyeleri; yayından önce bir editör tarafından kontrol edilir.",
    bs: "Priče ljudi koji su se zbog posla preselili u Njemačku, koje urednik provjeri prije objave.",
  },
  "stories.all": { en: "All stories", ml: "എല്ലാ കഥകളും", tr: "Tüm hikâyeler", bs: "Sve priče" },
  "stories.leadEmpty": {
    en: "Moved to Germany for work? Your first weeks, the paperwork, the German nobody taught you. A few paragraphs help more than any textbook.",
    ml: "ജോലിക്കായി ജർമ്മനിയിലേക്ക് വന്നതാണോ? നിങ്ങളുടെ ആദ്യ ആഴ്ചകൾ, പേപ്പർവർക്ക്, ആരും പഠിപ്പിക്കാത്ത ജർമ്മൻ. കുറച്ച് ഖണ്ഡികകൾ ഏത് ടെക്സ്റ്റ്ബുക്കിനേക്കാളും സഹായിക്കും.",
    tr: "Çalışmak için Almanya'ya mı geldin? İlk haftaların, evrak işleri, kimsenin öğretmediği Almanca. Birkaç paragraf her ders kitabından daha çok yardımcı olur.",
    bs: "Došli ste u Njemačku zbog posla? Prve sedmice, papirologija, njemački koji vas niko nije naučio. Nekoliko pasusa pomaže više od svakog udžbenika.",
  },
  "stories.minRead": { en: "{n} min read", ml: "{n} മിനിറ്റ് വായന", tr: "{n} dk okuma", bs: "{n} min čitanja" },

  // About
  "about.title": {
    en: "Built by two people, free for everyone.",
    ml: "രണ്ടുപേർ ചേർന്ന് നിർമ്മിച്ചത്, എല്ലാവർക്കും സൗജന്യം.",
    tr: "İki kişi tarafından yapıldı, herkes için ücretsiz.",
    bs: "Napravile su ga dvije osobe, besplatno za sve.",
  },
  "about.lead": {
    en: "WortSchicht is free German practice for people who came to Germany to work.",
    ml: "ജോലിക്കായി ജർമ്മനിയിലേക്ക് വന്നവർക്കുള്ള സൗജന്യ ജർമ്മൻ പരിശീലനമാണ് WortSchicht.",
    tr: "WortSchicht, Almanya'ya çalışmaya gelenler için ücretsiz Almanca pratiğidir.",
    bs: "WortSchicht je besplatna vježba njemačkog za ljude koji su došli u Njemačku raditi.",
  },
  "about.link": { en: "Read our story", ml: "ഞങ്ങളുടെ കഥ വായിക്കൂ", tr: "Hikâyemizi oku", bs: "Pročitajte našu priču" },

  // Closing call to action
  "close.title": {
    en: "Your CEFR level, in the next five minutes.",
    ml: "അടുത്ത അഞ്ച് മിനിറ്റിൽ നിങ്ങളുടെ CEFR ലെവൽ.",
    tr: "CEFR seviyen, önümüzdeki beş dakikada.",
    bs: "Vaš CEFR nivo, u narednih pet minuta.",
  },
  "close.lead": {
    en: "Free, anonymous and no account. Your result gets its own link to keep or share.",
    ml: "സൗജന്യം, പേര് വേണ്ട, അക്കൗണ്ട് വേണ്ട. നിങ്ങളുടെ റിസൾട്ടിന് സൂക്ഷിക്കാനോ ഷെയർ ചെയ്യാനോ സ്വന്തം ലിങ്ക് കിട്ടും.",
    tr: "Ücretsiz, anonim ve hesap gerekmez. Sonucunun saklayabileceğin ya da paylaşabileceğin kendi linki olur.",
    bs: "Besplatno, anonimno i bez računa. Vaš rezultat dobije svoj link koji možete sačuvati ili podijeliti.",
  },
  "close.test": {
    en: "Test my German level",
    ml: "എൻ്റെ ജർമ്മൻ ലെവൽ ടെസ്റ്റ് ചെയ്യൂ",
    tr: "Almanca seviyemi test et",
    bs: "Testiraj moj nivo njemačkog",
  },
  "close.vocab": {
    en: "Browse the vocabulary",
    ml: "വാക്കുകൾ കാണൂ",
    tr: "Kelimelere göz at",
    bs: "Pregledajte riječi",
  },
  "close.figure": {
    en: "German words, sorted by trade",
    ml: "ജർമ്മൻ വാക്കുകൾ, ജോലി അനുസരിച്ച് തരംതിരിച്ചത്",
    tr: "Mesleğe göre sıralanmış Almanca kelime",
    bs: "njemačkih riječi, razvrstanih po zanimanju",
  },
  "close.across": {
    en: "Across {n} professions and everyday German.",
    ml: "{n} പ്രൊഫഷനുകളിലും ദൈനംദിന ജർമ്മനിലുമായി.",
    tr: "{n} meslekte ve günlük Almancada.",
    bs: "U {n} zanimanja i svakodnevnom njemačkom.",
  },
  "close.everyday": {
    en: "Everyday German.",
    ml: "ദൈനംദിന ജർമ്മൻ.",
    tr: "Günlük Almanca.",
    bs: "Svakodnevni njemački.",
  },
  "close.counted": {
    en: "Counted live from the library.",
    ml: "ലൈബ്രറിയിൽ നിന്ന് തത്സമയം എണ്ണിയത്.",
    tr: "Kütüphaneden canlı sayıldı.",
    bs: "Prebrojano uživo iz biblioteke.",
  },

  // Sticky phone button
  "sticky.test": {
    en: "Start free test",
    ml: "ഫ്രീ ടെസ്റ്റ് തുടങ്ങൂ",
    tr: "Ücretsiz teste başla",
    bs: "Započnite besplatni test",
  },

  // Footer
  "footer.tagline": {
    en: "German for your working life. Tests, job vocabulary and stories from people who made the move.",
    ml: "നിങ്ങളുടെ ജോലി ജീവിതത്തിനുള്ള ജർമ്മൻ. ടെസ്റ്റുകൾ, ജോലിയിലെ വാക്കുകൾ, ജർമ്മനിയിലേക്ക് പോയവരുടെ കഥകൾ.",
    tr: "Çalışma hayatın için Almanca. Testler, iş kelimeleri ve bu yolu yürümüş insanlardan hikâyeler.",
    bs: "Njemački za vaš radni život. Testovi, riječi s posla i priče ljudi koji su se preselili.",
  },
  "footer.free": {
    en: "Free tests. No sign-up for tests or vocabulary.",
    ml: "സൗജന്യ ടെസ്റ്റുകൾ. ടെസ്റ്റിനോ വാക്കുകൾക്കോ sign-up വേണ്ട.",
    tr: "Ücretsiz testler. Testler ve kelimeler için kayıt gerekmez.",
    bs: "Besplatni testovi. Bez registracije za testove i riječi.",
  },
  "footer.contact": { en: "Contact us", ml: "ഞങ്ങളെ ബന്ധപ്പെടൂ", tr: "Bize ulaş", bs: "Kontaktirajte nas" },
} satisfies Record<string, Entry>;

export type HomeKey = keyof typeof HOME_TEXT;

export function homeText(key: HomeKey, lang: SiteLang, n?: number | string): string {
  const entry: Entry = HOME_TEXT[key];
  const text = (lang !== "en" && entry[lang]) || entry.en;
  return n === undefined ? text : text.replace("{n}", String(n));
}
