import type { GrammarTranslation } from "@/lib/public/grammar-translate";

/** C1 topics in Malayalam, Turkish and Bosnian/Croatian/Serbian. German parts stay German. */
export const C1_I18N: Record<"ml" | "tr" | "bs", Record<string, GrammarTranslation>> = {
  ml: {
    "nominal-style": {
      sections: [
        {
          heading: "Verbal style, nominal style",
          body: [
            "സംസാരത്തിൽ **verbs-ഉം clauses-ഉം** ആണ്. ഔദ്യോഗിക കത്തുകൾ, മാർഗ്ഗനിർദ്ദേശങ്ങൾ, റിപ്പോർട്ടുകൾ എന്നിവയിൽ **nouns-ഉം prepositions-ഉം**.",
            "C1-ൽ രണ്ട് ദിശയിലേക്കും മാറാൻ കഴിയണം: nominal style മനസ്സിലാക്കുക, ഔപചാരിക എഴുത്തിൽ അത് ഉപയോഗിക്കുക.",
          ],
        },
        {
          heading: "Clauses-ന് പകരം വരുന്ന prepositions",
          body: [
            "wenn → **bei**, nachdem → **nach**, bevor → **vor**, weil → **wegen / aufgrund**, obwohl → **trotz**, damit / um zu → **zur / zum**, während → **während**.",
          ],
          examples: ["എന്തെങ്കിലും സംശയമുണ്ടെങ്കിൽ വാർഡ് മാനേജറെ ബന്ധപ്പെടുക.", "അണുബാധ ഒഴിവാക്കാൻ ഗ്ലൗസ് ധരിക്കണം."],
          tip: "ഭാരമുള്ള ഒരു വാക്യം വായിക്കാൻ ഓരോ noun-നെയും വീണ്ടും verb ആക്കൂ: Abgabe → abgeben, Sicherung → sichern.",
        },
      ],
      explanations: [
        "nachdem → nach; entlassen → die Entlassung; object → genitive.",
        "weil → aufgrund / wegen + genitive.",
        "wenn → bei.",
        "zur + noun എന്നത് um … zu / damit (ഉദ്ദേശ്യം) ന് പകരമാണ്: പ്രക്രിയകൾ മെച്ചപ്പെടുത്താൻ…",
        "trotz ↔ obwohl.",
      ],
    },
    "passive-alternatives": {
      sections: [
        {
          heading: "മൂന്ന് പകരങ്ങൾ",
          body: ["നിർദ്ദേശങ്ങളിലും മാർഗ്ഗനിർദ്ദേശങ്ങളിലും ഔദ്യോഗിക കത്തുകളിലും ഇവ കാണും."],
        },
        {
          heading: "sein + zu: നിർബന്ധമോ സാധ്യതയോ?",
          body: [
            "**sein + zu** നിയമങ്ങളിലും നിർദ്ദേശങ്ങളിലും സാധാരണ **ചെയ്യണം** എന്നും മറ്റ് സന്ദർഭങ്ങളിൽ **ചെയ്യാം** എന്നും അർത്ഥമാക്കുന്നു. സന്ദർഭം തീരുമാനിക്കും.",
          ],
          examples: [
            "അപേക്ഷ വെള്ളിയാഴ്ചയ്ക്കകം സമർപ്പിക്കണം.",
            "വേദന നന്നായി ചികിത്സിക്കാൻ കഴിയും.",
            "ഈ തകരാർ എളുപ്പത്തിൽ പരിഹരിക്കാം.",
          ],
          tip: "നിർദ്ദേശങ്ങളിൽ ist zu … = നിങ്ങൾ ചെയ്യണം. ഒരു നിയമമായി വായിക്കൂ.",
        },
      ],
      explanations: [
        "sich lassen + infinitive = ചെയ്യാൻ കഴിയും: വാതിൽ തുറക്കാൻ പറ്റുന്നില്ല.",
        "നിയമങ്ങളിൽ sein + zu എന്നാൽ ചെയ്യണം: നിയമങ്ങൾ പാലിക്കണം.",
        "-bar = ചെയ്യാൻ കഴിയുന്നത്: reparierbar.",
        "sich lassen = kann … werden.",
        "zu ഉള്ള separable verb: abzugeben.",
      ],
    },
    "extended-attributes": {
      sections: [
        {
          heading: "ഇവ എങ്ങനെ ഉണ്ടാക്കുന്നു",
          body: [
            "Article … [അധിക വിവരം] … ending ഉള്ള participle … **noun**. Article-ഉം noun-ഉം തമ്മിൽ വലിയ അകലം ഉണ്ടാകാം.",
            "ഈ ക്രമത്തിൽ വായിക്കൂ: 1) article + noun, 2) participle, 3) ബാക്കി.",
          ],
          examples: [
            "ക്ലിനിക് പുതുതായി നടപ്പിലാക്കിയ നിയമങ്ങൾ",
            "മൂന്ന് ദിവസമായി വേദനയെക്കുറിച്ച് പരാതിപ്പെടുന്ന രോഗി",
            "പരിഹരിക്കാൻ വളരെ ബുദ്ധിമുട്ടുള്ള ഒരു ജോലി",
          ],
        },
        {
          heading: "Relative clause ആക്കി തുറക്കുക",
          body: ["zu + Partizip I (zu beachtend) എന്നാൽ sein + zu പോലെ, ചെയ്യണം / ചെയ്യാം."],
          tip: "സ്വന്തം എഴുത്തിൽ ഒരു ചെറിയ attribute കുഴപ്പമില്ല. അതിൽ കൂടുതലായാൽ relative clause ആണ് വ്യക്തം.",
        },
      ],
      explanations: [
        "Partizip II, passive: ഡോക്ടർ നിർദ്ദേശിച്ച മരുന്നുകൾ.",
        "zu + Partizip I = ഇനിയും ചെയ്യേണ്ടത്: ഇനിയും ചെയ്യാനുള്ള ജോലികൾ.",
        "der … Techniker; im zweiten Stock arbeitende ആണ് attribute.",
        "Partizip I = തുടരുന്നത്, active: der seit Jahren wächst.",
        "Passive, കഴിഞ്ഞത്: ending ഉള്ള Partizip II: entnommenen.",
      ],
    },
    funktionsverbgefuege: {
      sections: [
        {
          heading: "സാധാരണ phrases",
          body: ["അർത്ഥം **noun**-ലാണ്; verb ഏതാണ്ട് ശൂന്യമാണ്. സ്ഥിരമായ പ്രയോഗങ്ങളായി പഠിക്കൂ."],
        },
        {
          heading: "സന്ദർഭത്തിൽ",
          body: ["ഔദ്യോഗിക കത്തുകൾ, കരാറുകൾ, മീറ്റിംഗുകൾ, C1 എഴുത്ത് ടാസ്കുകൾ എന്നിവയിൽ ഇവ സാധാരണമാണ്."],
          examples: [
            "ക്ലിനിക് നിങ്ങൾക്ക് ഒരു ഫ്ലാറ്റ് നൽകുന്നു.",
            "ഈ ജോലി എനിക്ക് ഒരു ഓപ്ഷനല്ല.",
            "പുതിയ നിയമം ജനുവരി 1-ന് പ്രാബല്യത്തിൽ വരും.",
          ],
          tip: "ഔപചാരിക ഇമെയിലുകളിലും ഉപന്യാസങ്ങളിലും ഇവ ഉപയോഗിക്കൂ. സംസാരത്തിൽ സാധാരണ verb ആണ് കൂടുതൽ സ്വാഭാവികം.",
        },
      ],
      explanations: [
        "eine Entscheidung treffen.",
        "zur Verfügung stellen = നൽകുക.",
        "in Frage kommen = ഒരു ഓപ്ഷൻ ആകുക; nicht → ചിന്തിക്കാൻ പോലും പറ്റില്ല.",
        "zur Sprache bringen = ഒരു വിഷയം ഉന്നയിക്കുക.",
        "in Anspruch nehmen = ഉപയോഗപ്പെടുത്തുക, nutzen.",
      ],
    },
    cohesion: {
      sections: [
        {
          heading: "നിങ്ങളുടെ വാദം ക്രമീകരിക്കുക",
          body: ["ഇവയിൽ മിക്കതും ഒന്നാം സ്ഥാനം എടുക്കും, അതുകൊണ്ട് verb ഉടനെ വരും: Darüber hinaus **ist** …"],
        },
        {
          heading: "ആവർത്തിക്കുന്നതിന് പകരം പിന്നോട്ട് സൂചിപ്പിക്കുക",
          body: [
            "പറഞ്ഞതിലേക്ക് തിരിച്ച് സൂചിപ്പിക്കാൻ pronouns, **dies / diese**, da-വാക്കുകൾ എന്നിവ ഉപയോഗിക്കുക. Nouns മാറ്റി ഉപയോഗിക്കുക: der Patient → der 80-Jährige → er.",
          ],
          examples: [
            "പല ക്ലിനിക്കുകളും ജീവനക്കാരെ തിരയുന്നു. ഇത് നീണ്ട കാത്തിരിപ്പിന് കാരണമാകുന്നു.",
            "ഡിജിറ്റലൈസേഷൻ സമയം ലാഭിക്കുന്നു. മറുവശത്ത് ചെലവ് കൂടുന്നു.",
            "ചുരുക്കത്തിൽ പറഞ്ഞാൽ…",
          ],
          tip: "ടെക്സ്റ്റ് നാല് ഘട്ടങ്ങളായി പ്ലാൻ ചെയ്യൂ: ആമുഖം, അനുകൂല വാദം, പ്രതികൂല വാദം, ഉപസംഹാരം. ഓരോ ഘട്ടത്തിനും ഒരു connector.",
        },
      ],
      explanations: [
        "Darüber hinaus = കൂടാതെ.",
        "Connector ഒന്നാം സ്ഥാനം എടുക്കും, അതുകൊണ്ട് verb അടുത്തത്.",
        "Zusammenfassend lässt sich sagen = ചുരുക്കത്തിൽ.",
        "dadurch = ഇതിൻ്റെ ഫലമായി.",
        "dies ഇപ്പോൾ പറഞ്ഞതിലേക്ക് തിരിച്ച് സൂചിപ്പിക്കുന്നു.",
      ],
    },
  },

  tr: {
    "nominal-style": {
      sections: [
        {
          heading: "Fiilli üslup ve isimli üslup",
          body: [
            "Konuşmada **fiiller ve yan cümleler** kullanılır. Resmî yazılar, yönergeler ve raporlar **isimler ve edatlar** kullanır.",
            "C1'de iki yönde de geçiş yapabilmelisiniz: isimli üslubu anlamak ve resmî yazıda kullanmak.",
          ],
        },
        {
          heading: "Yan cümlelerin yerini alan edatlar",
          body: [
            "wenn → **bei**, nachdem → **nach**, bevor → **vor**, weil → **wegen / aufgrund**, obwohl → **trotz**, damit / um zu → **zur / zum**, während → **während**.",
          ],
          examples: [
            "Sorularınız olursa servis sorumlusuna başvurun.",
            "Enfeksiyonları önlemek için eldiven takılmalıdır.",
          ],
          tip: "Ağır bir cümleyi okumak için her ismi tekrar fiile çevirin: Abgabe → abgeben, Sicherung → sichern.",
        },
      ],
      explanations: [
        "nachdem → nach; entlassen → die Entlassung; nesne → Genitiv.",
        "weil → aufgrund / wegen + Genitiv.",
        "wenn → bei.",
        "zur + isim, um … zu / damit (amaç) yerine geçer: süreçleri iyileştirmek için…",
        "trotz ↔ obwohl.",
      ],
    },
    "passive-alternatives": {
      sections: [
        {
          heading: "Üç alternatif",
          body: ["Bunları talimatlarda, yönergelerde ve resmî yazılarda görürsünüz."],
        },
        {
          heading: "sein + zu: zorunluluk mu, olasılık mı?",
          body: [
            "**sein + zu** kurallarda ve talimatlarda genellikle **-malı**, diğer bağlamlarda **-ebilir** anlamına gelir. Bağlam karar verir.",
          ],
          examples: [
            "Başvuru cuma gününe kadar verilmelidir.",
            "Ağrı iyi tedavi edilebilir.",
            "Hata kolayca giderilebilir.",
          ],
          tip: "Talimatlarda ist zu … = yapmalısınız. Bunu bir kural olarak okuyun.",
        },
      ],
      explanations: [
        "sich lassen + mastar = yapılabilir: Kapı açılamıyor.",
        "Kurallarda sein + zu 'malı' demektir: Kurallara uyulmalıdır.",
        "-bar = yapılabilir: reparierbar.",
        "sich lassen = kann … werden.",
        "zu ile ayrılabilen fiil: abzugeben.",
      ],
    },
    "extended-attributes": {
      sections: [
        {
          heading: "Nasıl kurulur",
          body: [
            "Artikel … [ek bilgi] … ekli ortaç … **isim**. Artikel ile isim birbirinden uzak olabilir.",
            "Şu sırayla okuyun: 1) artikel + isim, 2) ortaç, 3) geri kalanı.",
          ],
          examples: [
            "kliniğin yeni getirdiği kurallar",
            "üç gündür ağrıdan şikâyet eden hasta",
            "çözülmesi çok zor bir görev",
          ],
        },
        {
          heading: "İlgi cümlesine açmak",
          body: ["zu + Partizip I (zu beachtend), sein + zu gibi 'yapılmalı / yapılabilir' anlamına gelir."],
          tip: "Kendi yazınızda kısa bir niteleme yeterlidir. Daha uzunu için ilgi cümlesi daha anlaşılırdır.",
        },
      ],
      explanations: [
        "Partizip II, edilgen: doktorun yazdığı ilaçlar.",
        "zu + Partizip I = hâlâ yapılması gereken: yapılacak işler.",
        "der … Techniker; im zweiten Stock arbeitende nitelemedir.",
        "Partizip I = devam eden, etken: der seit Jahren wächst.",
        "Edilgen, bitmiş: ekli Partizip II: entnommenen.",
      ],
    },
    funktionsverbgefuege: {
      sections: [
        {
          heading: "Sık ifadeler",
          body: ["Anlam **isimdedir**; fiil neredeyse boştur. Kalıp ifadeler olarak öğrenin."],
        },
        {
          heading: "Bağlam içinde",
          body: ["Resmî yazılarda, sözleşmelerde, toplantılarda ve C1 yazma görevlerinde sık görülür."],
          examples: [
            "Klinik size bir daire sağlıyor.",
            "Bu iş benim için söz konusu değil.",
            "Yeni düzenleme 1 Ocak'ta yürürlüğe giriyor.",
          ],
          tip: "Resmî e-postalarda ve kompozisyonlarda kullanın. Konuşmada basit fiil genellikle daha doğal duyulur.",
        },
      ],
      explanations: [
        "eine Entscheidung treffen.",
        "zur Verfügung stellen = sağlamak.",
        "in Frage kommen = seçenek olmak; nicht → söz konusu bile değil.",
        "zur Sprache bringen = bir konuyu gündeme getirmek.",
        "in Anspruch nehmen = yararlanmak, nutzen.",
      ],
    },
    cohesion: {
      sections: [
        {
          heading: "Savınızı düzenleyin",
          body: ["Bunların çoğu 1. sırayı alır, bu yüzden fiil hemen arkasından gelir: Darüber hinaus **ist** …"],
        },
        {
          heading: "Tekrarlamak yerine geri gönderme yapın",
          body: [
            "Söylediğinize geri göndermek için zamirleri, **dies / diese**'yi ve da-kelimelerini kullanın. İsimleri çeşitlendirin: der Patient → der 80-Jährige → er.",
          ],
          examples: [
            "Birçok klinik personel arıyor. Bu da uzun bekleme sürelerine yol açıyor.",
            "Dijitalleşme zaman kazandırıyor. Buna karşılık maliyetler artıyor.",
            "Özetle şunu söylemek mümkün: …",
          ],
          tip: "Metninizi dört adımda planlayın: giriş, lehte görüş, aleyhte görüş, sonuç. Her adıma bir bağlaç verin.",
        },
      ],
      explanations: [
        "Darüber hinaus = ayrıca.",
        "Bağlaç 1. sırayı alır, bu yüzden sıradaki fiildir.",
        "Zusammenfassend lässt sich sagen = özetle.",
        "dadurch = bunun sonucunda.",
        "dies az önce söyleneni gösterir.",
      ],
    },
  },

  bs: {
    "nominal-style": {
      sections: [
        {
          heading: "Glagolski i imenski stil",
          body: [
            "Govor koristi **glagole i rečenice**. Službena pisma, smjernice i izvještaji koriste **imenice i prijedloge**.",
            "Na nivou C1 trebate moći prelaziti u oba smjera: razumjeti imenski stil i koristiti ga u formalnom pisanju.",
          ],
        },
        {
          heading: "Prijedlozi koji zamjenjuju rečenice",
          body: [
            "wenn → **bei**, nachdem → **nach**, bevor → **vor**, weil → **wegen / aufgrund**, obwohl → **trotz**, damit / um zu → **zur / zum**, während → **während**.",
          ],
          examples: [
            "Za dodatna pitanja obratite se voditelju odjela.",
            "Radi sprječavanja infekcija treba nositi rukavice.",
          ],
          tip: "Da pročitate tešku rečenicu, svaku imenicu vratite u glagol: Abgabe → abgeben, Sicherung → sichern.",
        },
      ],
      explanations: [
        "nachdem → nach; entlassen → die Entlassung; objekat → genitiv.",
        "weil → aufgrund / wegen + genitiv.",
        "wenn → bei.",
        "zur + imenica zamjenjuje um … zu / damit (svrha): da bi se poboljšali procesi…",
        "trotz ↔ obwohl.",
      ],
    },
    "passive-alternatives": {
      sections: [
        {
          heading: "Tri zamjene",
          body: ["Susrest ćete ih u uputama, smjernicama i službenim pismima."],
        },
        {
          heading: "sein + zu: mora ili može?",
          body: [
            "**sein + zu** u pravilima i uputama obično znači **mora**, a u drugim kontekstima **može**. Kontekst odlučuje.",
          ],
          examples: [
            "Zahtjev se mora predati do petka.",
            "Bol se može dobro liječiti.",
            "Greška se može lako otkloniti.",
          ],
          tip: "U uputama ist zu … = morate. Čitajte to kao pravilo.",
        },
      ],
      explanations: [
        "sich lassen + infinitiv = može se uraditi: Vrata se ne mogu otvoriti.",
        "U pravilima sein + zu znači mora: Pravila se moraju poštovati.",
        "-bar = može se uraditi: reparierbar.",
        "sich lassen = kann … werden.",
        "Razdvojiv glagol sa zu: abzugeben.",
      ],
    },
    "extended-attributes": {
      sections: [
        {
          heading: "Kako su građene",
          body: [
            "Član … [dodatna informacija] … particip s nastavkom … **imenica**. Član i imenica mogu biti daleko jedno od drugog.",
            "Čitajte ovim redom: 1) član + imenica, 2) particip, 3) ostalo.",
          ],
          examples: [
            "pravila koja je klinika nedavno uvela",
            "pacijent koji se već tri dana žali na bolove",
            "zadatak koji se vrlo teško rješava",
          ],
        },
        {
          heading: "Raspakivanje u odnosnu rečenicu",
          body: ["zu + Partizip I (zu beachtend) znači 'mora / može se uraditi', kao sein + zu."],
          tip: "U vlastitom pisanju jedan kratki atribut je u redu. Za sve duže odnosna rečenica je jasnija.",
        },
      ],
      explanations: [
        "Partizip II, pasiv: lijekovi koje je propisao doktor.",
        "zu + Partizip I = tek treba uraditi: zadaci koje još treba obaviti.",
        "der … Techniker; im zweiten Stock arbeitende je atribut.",
        "Partizip I = traje, aktiv: der seit Jahren wächst.",
        "Pasiv, završeno: Partizip II s nastavkom: entnommenen.",
      ],
    },
    funktionsverbgefuege: {
      sections: [
        {
          heading: "Česti izrazi",
          body: ["Značenje je u **imenici**; glagol je skoro prazan. Učite ih kao stalne izraze."],
        },
        {
          heading: "U kontekstu",
          body: ["Tipični su za službena pisma, ugovore, sastanke i zadatke pisanja na nivou C1."],
          examples: [
            "Klinika vam stavlja stan na raspolaganje.",
            "Ovo radno mjesto za mene ne dolazi u obzir.",
            "Novi propis stupa na snagu 1. januara.",
          ],
          tip: "Koristite ih u formalnim mejlovima i esejima. U govoru običan glagol obično zvuči prirodnije.",
        },
      ],
      explanations: [
        "eine Entscheidung treffen.",
        "zur Verfügung stellen = staviti na raspolaganje.",
        "in Frage kommen = dolaziti u obzir; nicht → ne dolazi u obzir.",
        "zur Sprache bringen = pokrenuti temu.",
        "in Anspruch nehmen = koristiti, nutzen.",
      ],
    },
    cohesion: {
      sections: [
        {
          heading: "Strukturirajte svoj argument",
          body: ["Većina ovih riječi zauzima 1. mjesto, pa glagol dolazi odmah poslije: Darüber hinaus **ist** …"],
        },
        {
          heading: "Uputite nazad umjesto ponavljanja",
          body: [
            "Koristite zamjenice, **dies / diese** i da-riječi da uputite na ono što ste rekli. Mijenjajte imenice: der Patient → der 80-Jährige → er.",
          ],
          examples: [
            "Mnoge klinike traže osoblje. To dovodi do dugog čekanja.",
            "Digitalizacija štedi vrijeme. S druge strane, troškovi rastu.",
            "Ukratko se može reći da…",
          ],
          tip: "Planirajte tekst u četiri koraka: uvod, argumenti za, argumenti protiv, zaključak. Svakom koraku dajte jedan veznik.",
        },
      ],
      explanations: [
        "Darüber hinaus = osim toga.",
        "Veznik zauzima 1. mjesto, pa slijedi glagol.",
        "Zusammenfassend lässt sich sagen = ukratko.",
        "dadurch = zbog toga.",
        "dies upućuje na ono što je upravo rečeno.",
      ],
    },
  },
};
