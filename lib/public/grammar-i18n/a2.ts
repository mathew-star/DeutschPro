import type { GrammarTranslation } from "@/lib/public/grammar-translate";

/** A2 topics in Malayalam, Turkish and Bosnian/Croatian/Serbian. German parts stay German. */
export const A2_I18N: Record<"ml" | "tr" | "bs", Record<string, GrammarTranslation>> = {
  ml: {
    "praeteritum-basics": {
      sections: [
        {
          heading: "war, hatte",
          body: [
            "സംസാരത്തിൽ മിക്ക verbs-നും Perfekt ആണ് ഉപയോഗിക്കുന്നത്. പക്ഷേ **sein**, **haben** എന്നിവ മിക്കവാറും എപ്പോഴും Präteritum-ൽ ആണ്.",
          ],
          examples: ["ഇന്നലെ എനിക്ക് സുഖമില്ലായിരുന്നു.", "ഞങ്ങൾക്ക് ഒരുപാട് ജോലി ഉണ്ടായിരുന്നു."],
        },
        {
          heading: "Modal verbs: -te endings, umlaut ഇല്ല",
          body: [
            "Modal verbs-ന് umlaut പോകും, **-te** ചേരും: können → **konnte**, müssen → **musste**, dürfen → **durfte**, wollen → **wollte**, sollen → **sollte**, mögen → **mochte**.",
            "ich-നും er/sie/es-നും ഒരേ രൂപം: ich musste, er musste.",
          ],
          examples: [
            "എനിക്ക് വരാൻ പറ്റിയില്ല.",
            "അവൾക്ക് ഒരുപാട് നേരം കാത്തിരിക്കേണ്ടി വന്നു.",
            "ഞങ്ങൾക്ക് നേരത്തെ പോകാൻ അനുവാദം കിട്ടി.",
          ],
          tip: "സംസാരത്തിൽ: Ich bin gestern gekommen (Perfekt), പക്ഷേ Ich war gestern da (Präteritum).",
        },
      ],
      explanations: [
        "Präteritum-ൽ haben: ich hatte.",
        "sein, du-form: du warst.",
        "Präteritum-ൽ müssen-ന് umlaut പോകും: er musste.",
        "können → konnten (ഭൂതകാലം). könnten എന്നത് Konjunktiv II ആണ്.",
        "sein, plural: sie waren.",
      ],
    },
    "reflexive-verbs": {
      sections: [
        {
          heading: "Reflexive pronoun",
          body: [
            "ഈ pronoun subject-നെ തന്നെ സൂചിപ്പിക്കുന്നു. Akkusativ pronoun-ൻ്റെ അതേ രൂപം, പക്ഷേ er, sie, es, Sie എന്നിവയ്ക്ക് **sich**.",
          ],
        },
        {
          heading: "സാധാരണ reflexive verbs",
          body: [
            "ഇവ **sich** സഹിതം പഠിക്കൂ: sich anziehen (വസ്ത്രം ധരിക്കുക), sich beeilen (തിരക്കുകൂട്ടുക), sich erinnern an (ഓർക്കുക), sich freuen auf/über (കാത്തിരിക്കുക / സന്തോഷിക്കുക), sich fühlen (തോന്നുക), sich melden (ബന്ധപ്പെടുക), sich vorstellen (സ്വയം പരിചയപ്പെടുത്തുക).",
          ],
          examples: [
            "ഇന്ന് നിങ്ങൾക്ക് എങ്ങനെയുണ്ട്?",
            "ഞാൻ എന്നെ ചുരുക്കി പരിചയപ്പെടുത്താം.",
            "വേദനയുണ്ടെങ്കിൽ ദയവായി അറിയിക്കൂ.",
          ],
          tip: "വാക്യത്തിൽ മറ്റൊരു object കൂടി ഉണ്ടെങ്കിൽ Dativ pronoun ഉപയോഗിക്കുക: Ich wasche mir die Hände.",
        },
      ],
      explanations: [
        "ich → mich.",
        "er (der Patient) → sich.",
        "wir-ൻ്റെ reflexive pronoun uns ആണ്.",
        "ഔപചാരിക Sie → sich.",
        "മറ്റൊരു object (die Hände) ഉള്ളതുകൊണ്ട് Dativ: mir.",
      ],
    },
    "weil-dass-wenn": {
      sections: [
        {
          heading: "Verb അവസാനം",
          body: [
            "**weil** (കാരണം), **dass** (എന്ന്), **wenn** (എങ്കിൽ/എപ്പോൾ), **ob** (ആണോ എന്ന്), **als** (ഭൂതകാലത്തിൽ എപ്പോൾ) പോലുള്ള വാക്കിൽ subordinate clause തുടങ്ങും. **Conjugate ചെയ്ത verb അവസാനം** പോകും, അതിന് മുമ്പ് ഒരു comma ഉണ്ടാകും.",
          ],
          examples: [
            "ബസ് വൈകിയതുകൊണ്ട് ഞാൻ വൈകിയേ വരൂ.",
            "ഇന്ന് അവൾക്ക് ഓഫ് ആണെന്ന് ഞാൻ കരുതുന്നു.",
            "എന്തെങ്കിലും ചോദ്യമുണ്ടെങ്കിൽ എന്നെ വിളിക്കൂ.",
            "അവന് സമയമുണ്ടോ എന്ന് എനിക്കറിയില്ല.",
          ],
        },
        {
          heading: "Separable verbs, modal verbs",
          body: [
            "Separable verb അവസാനം വീണ്ടും ഒന്നിക്കും: …, weil ich früh **aufstehe**.",
            "Modal അല്ലെങ്കിൽ Perfekt ഉണ്ടെങ്കിൽ conjugate ചെയ്ത verb ഏറ്റവും അവസാനത്തെ വാക്കാകും: …, weil ich arbeiten **muss**. …, weil ich krank gewesen **bin**.",
            "Subordinate clause ആദ്യം വന്നാൽ main clause verb-ൽ തുടങ്ങും: **Wenn** es regnet, **nehme** ich den Bus.",
          ],
          tip: "weil, denn രണ്ടിനും 'കാരണം' എന്നാണ് അർത്ഥം, പക്ഷേ denn-ന് ശേഷം word order സാധാരണ പോലെ: …, denn ich bin krank.",
        },
      ],
      explanations: [
        "weil-ന് ശേഷം verb അവസാനം: weil ich krank bin.",
        "dass conjugate ചെയ്ത verb-നെ അവസാനത്തേക്ക് അയക്കും: dass du morgen kommst.",
        "Subordinate clause ആണ് ഒന്നാം സ്ഥാനം, അതുകൊണ്ട് verb ഉടനെ വരും: rufe ich dich an.",
        "Subordinate clause-ലെ അതെ/അല്ല ചോദ്യത്തിന് ob (ആണോ എന്ന്) ഉപയോഗിക്കുക.",
        "Modal verb conjugate ചെയ്ത് അവസാനം വരും: arbeiten muss.",
      ],
    },
    comparison: {
      sections: [
        {
          heading: "Comparative, superlative",
          body: [
            "Comparative: **-er** ചേർത്ത് **als** (-നേക്കാൾ) ഉപയോഗിക്കുക. Superlative: **am** + adjective + **-sten**.",
            "പല ചെറിയ adjectives-നും umlaut വരും: alt → **ä**lter, groß → gr**ö**ßer, jung → j**ü**nger, warm → w**ä**rmer.",
            "തുല്യമായവയ്ക്ക് **so … wie**: Sie ist so alt wie ich.",
          ],
        },
        {
          heading: "ജോലിസ്ഥലത്ത്",
          body: ["-t, -d, -z, -s എന്നിവയിൽ അവസാനിക്കുന്ന adjectives-ന് **-esten**: am ältesten, am kürzesten."],
          examples: [
            "ഏർലി ഷിഫ്റ്റ് ലേറ്റ് ഷിഫ്റ്റിനേക്കാൾ ക്ഷീണിപ്പിക്കുന്നതാണ്.",
            "ടീമിൽ ജോലി ചെയ്യാനാണ് എനിക്കിഷ്ടം.",
            "ഈ ഉപകരണമാണ് ഏറ്റവും സുരക്ഷിതം.",
          ],
          tip: "ഒരിക്കലും mehr schnell എന്ന് പറയരുത്. ജർമ്മനിൽ എപ്പോഴും -er ചേർക്കും: schneller, interessanter.",
        },
      ],
      explanations: [
        "groß → größer (umlaut സഹിതം).",
        "gern → lieber → am liebsten.",
        "gut → besser → am besten.",
        "തുല്യം: so … wie.",
        "viel → mehr → am meisten.",
      ],
    },
    "adjective-endings": {
      sections: [
        {
          heading: "Noun-ന് ശേഷം ending ഇല്ല",
          body: [
            "Adjective sein അല്ലെങ്കിൽ werden-ന് ശേഷം വന്നാൽ **ending ഇല്ല**: Der Kollege ist **neu**.",
            "Noun-ന് മുമ്പ് വന്നാൽ ending വേണം: der **neue** Kollege.",
          ],
        },
        {
          heading: "der, die, das-ന് ശേഷം: മിക്കവാറും -e അല്ലെങ്കിൽ -en",
          body: ["Definite article-ന് ശേഷം താഴെയുള്ള അഞ്ച് രൂപങ്ങളിൽ ending **-e**, മറ്റെല്ലായിടത്തും **-en**."],
        },
        {
          heading: "ein, eine-ന് ശേഷം: adjective gender കാണിക്കും",
          body: [
            "മൂന്നിടത്ത് ein-ന് ending ഇല്ല, അതുകൊണ്ട് ആ ജോലി **adjective** ഏറ്റെടുക്കും: ein neu**er** Kollege (der), ein neu**es** Bett (das).",
          ],
          tip: "ആരെങ്കിലും gender കാണിക്കണം: article (ein) കാണിക്കുന്നില്ലെങ്കിൽ adjective കാണിക്കും (neuer, neues).",
        },
      ],
      explanations: [
        "der + Nominativ masculine: der neue Dienstplan.",
        "Akkusativ masculine: einen neuen Kollegen.",
        "ein + neuter: adjective -es കൊണ്ട് gender കാണിക്കും: ein modernes Gerät.",
        "dem (Dativ)-ന് ശേഷം ending -en.",
        "sein-ന് ശേഷം adjective-ന് ending ഇല്ല.",
      ],
    },
  },

  tr: {
    "praeteritum-basics": {
      sections: [
        {
          heading: "war ve hatte",
          body: [
            "Konuşmada çoğu fiil için Perfekt kullanılır. Ama **sein** ve **haben** neredeyse her zaman Präteritum'da kullanılır.",
          ],
          examples: ["Dün hastaydım.", "Çok işimiz vardı."],
        },
        {
          heading: "Modal fiiller: -te ekleri, umlaut yok",
          body: [
            "Modal fiiller umlautlarını kaybeder ve **-te** alır: können → **konnte**, müssen → **musste**, dürfen → **durfte**, wollen → **wollte**, sollen → **sollte**, mögen → **mochte**.",
            "ich ve er/sie/es aynı biçimdedir: ich musste, er musste.",
          ],
          examples: ["Gelemedim.", "Uzun süre beklemek zorunda kaldı.", "Daha erken çıkmamıza izin verildi."],
          tip: "Konuşmada: Ich bin gestern gekommen (Perfekt), ama Ich war gestern da (Präteritum).",
        },
      ],
      explanations: [
        "Präteritum'da haben: ich hatte.",
        "sein, du-biçimi: du warst.",
        "müssen Präteritum'da umlautını kaybeder: er musste.",
        "können → konnten (geçmiş). könnten ise Konjunktiv II'dir.",
        "sein, çoğul: sie waren.",
      ],
    },
    "reflexive-verbs": {
      sections: [
        {
          heading: "Dönüşlü zamir",
          body: [
            "Zamir özneye geri döner. Akkusativ zamiriyle aynıdır; sadece er, sie, es ve Sie için **sich** kullanılır.",
          ],
        },
        {
          heading: "Sık kullanılan dönüşlü fiiller",
          body: [
            "Bunları **sich** ile öğrenin: sich anziehen (giyinmek), sich beeilen (acele etmek), sich erinnern an (hatırlamak), sich freuen auf/über (dört gözle beklemek / sevinmek), sich fühlen (hissetmek), sich melden (haber vermek), sich vorstellen (kendini tanıtmak).",
          ],
          examples: [
            "Bugün kendinizi nasıl hissediyorsunuz?",
            "Kısaca kendimi tanıtayım.",
            "Ağrınız olursa lütfen haber verin.",
          ],
          tip: "Cümlede başka bir nesne de varsa Dativ zamirini kullanın: Ich wasche mir die Hände.",
        },
      ],
      explanations: [
        "ich → mich.",
        "er (der Patient) → sich.",
        "wir için dönüşlü zamir uns'tur.",
        "Resmî Sie → sich.",
        "Başka bir nesne (die Hände) olduğu için Dativ: mir.",
      ],
    },
    "weil-dass-wenn": {
      sections: [
        {
          heading: "Fiil sonda",
          body: [
            "Yan cümle **weil** (çünkü), **dass** (-dığı), **wenn** (eğer/-dığında), **ob** (-ıp -madığı) ya da **als** (geçmişte -dığında) gibi bir kelimeyle başlar. **Çekimli fiil sona gider** ve öncesinde virgül vardır.",
          ],
          examples: [
            "Otobüs geciktiği için daha geç geliyorum.",
            "Bugün izinli olduğunu düşünüyorum.",
            "Sorunuz olursa beni arayın.",
            "Vakti olup olmadığını bilmiyorum.",
          ],
        },
        {
          heading: "Ayrılabilen ve modal fiiller",
          body: [
            "Ayrılabilen fiil sonda yeniden birleşir: …, weil ich früh **aufstehe**.",
            "Modal fiil ya da Perfekt varsa çekimli fiil en son kelimedir: …, weil ich arbeiten **muss**. …, weil ich krank gewesen **bin**.",
            "Yan cümle başta gelirse ana cümle fiille başlar: **Wenn** es regnet, **nehme** ich den Bus.",
          ],
          tip: "weil ve denn ikisi de 'çünkü' demektir, ama denn'den sonra kelime sırası normal kalır: …, denn ich bin krank.",
        },
      ],
      explanations: [
        "weil'den sonra fiil sona gider: weil ich krank bin.",
        "dass çekimli fiili sona gönderir: dass du morgen kommst.",
        "Yan cümle 1. sıradadır, bu yüzden fiil hemen arkasından gelir: rufe ich dich an.",
        "Yan cümledeki evet/hayır sorusu için ob kullanılır.",
        "Modal fiil çekimlenir ve en sona gelir: arbeiten muss.",
      ],
    },
    comparison: {
      sections: [
        {
          heading: "Karşılaştırma ve üstünlük",
          body: [
            "Karşılaştırma: **-er** ekleyin ve **als** (-den daha) kullanın. Üstünlük: **am** + sıfat + **-sten**.",
            "Birçok kısa sıfat umlaut alır: alt → **ä**lter, groß → gr**ö**ßer, jung → j**ü**nger, warm → w**ä**rmer.",
            "Eşit şeyler için **so … wie**: Sie ist so alt wie ich.",
          ],
        },
        {
          heading: "İş yerinde",
          body: ["-t, -d, -z ya da -s ile biten sıfatlar **-esten** alır: am ältesten, am kürzesten."],
          examples: [
            "Sabah vardiyası akşam vardiyasından daha yorucu.",
            "Ekip içinde çalışmayı tercih ederim.",
            "Bu cihaz en güvenlisi.",
          ],
          tip: "Asla mehr schnell demeyin. Almanca her zaman -er ekler: schneller, interessanter.",
        },
      ],
      explanations: [
        "groß → größer (umlaut ile).",
        "gern → lieber → am liebsten.",
        "gut → besser → am besten.",
        "Eşitlik: so … wie.",
        "viel → mehr → am meisten.",
      ],
    },
    "adjective-endings": {
      sections: [
        {
          heading: "İsimden sonra ek yok",
          body: [
            "Sıfat sein ya da werden'den sonra gelirse **ek almaz**: Der Kollege ist **neu**.",
            "İsimden önce gelirse ek gerekir: der **neue** Kollege.",
          ],
        },
        {
          heading: "der, die, das'tan sonra: çoğunlukla -e ya da -en",
          body: ["Belirli artikelden sonra ek aşağıdaki beş biçimde **-e**, geri kalan her yerde **-en**'dir."],
        },
        {
          heading: "ein, eine'den sonra: cinsiyeti sıfat gösterir",
          body: [
            "ein üç yerde ek almaz, bu yüzden görevi **sıfat** üstlenir: ein neu**er** Kollege (der), ein neu**es** Bett (das).",
          ],
          tip: "Birinin cinsiyeti göstermesi gerekir: artikel (ein) göstermiyorsa sıfat gösterir (neuer, neues).",
        },
      ],
      explanations: [
        "der + eril Nominativ: der neue Dienstplan.",
        "Eril Akkusativ: einen neuen Kollegen.",
        "ein + nötr: sıfat cinsiyeti -es ile gösterir: ein modernes Gerät.",
        "dem'den (Dativ) sonra ek -en'dir.",
        "sein'dan sonra sıfat ek almaz.",
      ],
    },
  },

  bs: {
    "praeteritum-basics": {
      sections: [
        {
          heading: "war i hatte",
          body: [
            "Za većinu glagola u govoru koristite Perfekt. Ali **sein** i **haben** se skoro uvijek koriste u Präteritumu.",
          ],
          examples: ["Jučer sam bio bolestan.", "Imali smo puno posla."],
        },
        {
          heading: "Modalni glagoli: nastavak -te, bez umlauta",
          body: [
            "Modalni glagoli gube umlaut i dobijaju **-te**: können → **konnte**, müssen → **musste**, dürfen → **durfte**, wollen → **wollte**, sollen → **sollte**, mögen → **mochte**.",
            "ich i er/sie/es imaju isti oblik: ich musste, er musste.",
          ],
          examples: ["Nisam mogao doći.", "Morala je dugo čekati.", "Smjeli smo ranije otići."],
          tip: "U govoru: Ich bin gestern gekommen (Perfekt), ali Ich war gestern da (Präteritum).",
        },
      ],
      explanations: [
        "haben u Präteritumu: ich hatte.",
        "sein, du-oblik: du warst.",
        "müssen u Präteritumu gubi umlaut: er musste.",
        "können → konnten (prošlost). könnten je Konjunktiv II.",
        "sein, množina: sie waren.",
      ],
    },
    "reflexive-verbs": {
      sections: [
        {
          heading: "Povratna zamjenica",
          body: [
            "Zamjenica se odnosi nazad na subjekat. Ista je kao zamjenica u Akkusativu, osim **sich** za er, sie, es i Sie.",
          ],
        },
        {
          heading: "Česti povratni glagoli",
          body: [
            "Učite ih sa **sich**: sich anziehen (obući se), sich beeilen (požuriti), sich erinnern an (sjetiti se), sich freuen auf/über (radovati se), sich fühlen (osjećati se), sich melden (javiti se), sich vorstellen (predstaviti se).",
          ],
          examples: ["Kako se danas osjećate?", "Ukratko ću se predstaviti.", "Molim vas, javite se ako imate bolove."],
          tip: "Kad rečenica ima i objekat, koristite zamjenicu u Dativu: Ich wasche mir die Hände.",
        },
      ],
      explanations: [
        "ich → mich.",
        "er (der Patient) → sich.",
        "Povratna zamjenica za wir je uns.",
        "Formalno Sie → sich.",
        "Uz drugi objekat (die Hände) koristite Dativ: mir.",
      ],
    },
    "weil-dass-wenn": {
      sections: [
        {
          heading: "Glagol na kraju",
          body: [
            "Zavisna rečenica počinje riječju kao **weil** (jer), **dass** (da), **wenn** (ako/kad), **ob** (da li) ili **als** (kad, u prošlosti). **Konjugirani glagol ide na kraj**, a ispred nje je zarez.",
          ],
          examples: [
            "Dolazim kasnije jer autobus kasni.",
            "Mislim da je ona danas slobodna.",
            "Ako imate pitanja, nazovite me.",
            "Ne znam da li ima vremena.",
          ],
        },
        {
          heading: "Razdvojivi i modalni glagoli",
          body: [
            "Razdvojivi glagol se na kraju ponovo spaja: …, weil ich früh **aufstehe**.",
            "S modalnim glagolom ili Perfektom konjugirani glagol je posljednja riječ: …, weil ich arbeiten **muss**. …, weil ich krank gewesen **bin**.",
            "Ako zavisna rečenica dođe prva, glavna rečenica počinje glagolom: **Wenn** es regnet, **nehme** ich den Bus.",
          ],
          tip: "weil i denn oba znače 'jer', ali poslije denn red riječi ostaje normalan: …, denn ich bin krank.",
        },
      ],
      explanations: [
        "Poslije weil glagol ide na kraj: weil ich krank bin.",
        "dass šalje konjugirani glagol na kraj: dass du morgen kommst.",
        "Zavisna rečenica je na 1. mjestu, pa glagol dolazi odmah poslije nje: rufe ich dich an.",
        "Za da/ne pitanje u zavisnoj rečenici koristite ob (da li).",
        "Modalni glagol je konjugiran i ide posljednji: arbeiten muss.",
      ],
    },
    comparison: {
      sections: [
        {
          heading: "Komparativ i superlativ",
          body: [
            "Komparativ: dodajte **-er** i koristite **als** (nego). Superlativ: **am** + pridjev + **-sten**.",
            "Mnogi kratki pridjevi dobijaju umlaut: alt → **ä**lter, groß → gr**ö**ßer, jung → j**ü**nger, warm → w**ä**rmer.",
            "Za jednake stvari koristite **so … wie**: Sie ist so alt wie ich.",
          ],
        },
        {
          heading: "Na poslu",
          body: ["Pridjevi koji se završavaju na -t, -d, -z ili -s dobijaju **-esten**: am ältesten, am kürzesten."],
          examples: [
            "Jutarnja smjena je napornija od popodnevne.",
            "Radije radim u timu.",
            "Ovaj uređaj je najsigurniji.",
          ],
          tip: "Nikad ne recite mehr schnell. Njemački uvijek dodaje -er: schneller, interessanter.",
        },
      ],
      explanations: [
        "groß → größer (s umlautom).",
        "gern → lieber → am liebsten.",
        "gut → besser → am besten.",
        "Jednako: so … wie.",
        "viel → mehr → am meisten.",
      ],
    },
    "adjective-endings": {
      sections: [
        {
          heading: "Bez nastavka iza imenice",
          body: [
            "Ako pridjev dolazi poslije sein ili werden, nema **nastavak**: Der Kollege ist **neu**.",
            "Ispred imenice treba nastavak: der **neue** Kollege.",
          ],
        },
        {
          heading: "Poslije der, die, das: uglavnom -e ili -en",
          body: ["Poslije određenog člana nastavak je **-e** u pet oblika ispod, a **-en** svugdje drugdje."],
        },
        {
          heading: "Poslije ein, eine: pridjev pokazuje rod",
          body: [
            "ein na tri mjesta nema nastavak, pa taj posao preuzima **pridjev**: ein neu**er** Kollege (der), ein neu**es** Bett (das).",
          ],
          tip: "Neko mora pokazati rod: ako ga član (ein) ne pokaže, pokaže ga pridjev (neuer, neues).",
        },
      ],
      explanations: [
        "der + nominativ muškog roda: der neue Dienstplan.",
        "Akkusativ muškog roda: einen neuen Kollegen.",
        "ein + srednji rod: pridjev pokazuje rod s -es: ein modernes Gerät.",
        "Poslije dem (Dativ) nastavak je -en.",
        "Poslije sein pridjev nema nastavak.",
      ],
    },
  },
};
