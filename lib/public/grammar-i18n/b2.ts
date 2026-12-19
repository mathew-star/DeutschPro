import type { GrammarTranslation } from "@/lib/public/grammar-translate";

/** B2 topics in Malayalam, Turkish and Bosnian/Croatian/Serbian. German parts stay German. */
export const B2_I18N: Record<"ml" | "tr" | "bs", Record<string, GrammarTranslation>> = {
  ml: {
    "passive-all": {
      sections: [
        {
          heading: "Tenses",
          body: [
            "Passive എപ്പോഴും **werden + Partizip II** ആണ്. werden മാത്രം മാറും. Perfekt-ൽ werden-ൻ്റെ participle **worden** ആണ് (geworden അല്ല).",
          ],
        },
        {
          heading: "പ്രക്രിയയോ ഫലമോ?",
          body: [
            "**werden** + P II പ്രക്രിയ കാണിക്കുന്നു: Die Tür **wird** geschlossen (ആരോ അത് അടയ്ക്കുന്നു).",
            "**sein** + P II ഫലം, അവസ്ഥ കാണിക്കുന്നു: Die Tür **ist** geschlossen (ഇപ്പോൾ അടഞ്ഞിരിക്കുന്നു).",
          ],
          examples: ["മരുന്നുകൾ തണുപ്പിൽ സൂക്ഷിക്കണം.", "തെറ്റ് ഉടനെ റിപ്പോർട്ട് ചെയ്തു.", "സിസ്റ്റം ഇതിനകം ഓഫാണ്."],
          tip: "റിപ്പോർട്ടുകളിലും ഡോക്യുമെൻ്റേഷനിലും Präteritum passive ആണ് സാധാരണ: Der Verband wurde gewechselt.",
        },
      ],
      explanations: [
        "ഭൂതകാലം (gestern): wurde + Partizip II.",
        "Passive Perfekt-ൽ worden ഉപയോഗിക്കുക.",
        "Modal + Partizip II + werden.",
        "ഫലം/അവസ്ഥ: sein + Partizip II.",
        "ഭൂതകാലത്തിൽ modal verb: konnte … entlassen werden.",
      ],
    },
    plusquamperfekt: {
      sections: [
        {
          heading: "രൂപം",
          body: [
            "ഇത് Perfekt തന്നെയാണ്, പക്ഷേ **haben**, **sein** എന്നിവ Präteritum-ൽ: **hatte** അല്ലെങ്കിൽ **war** + Partizip II.",
            "Perfekt-ൽ sein എടുക്കുന്ന verbs-നൊപ്പം (ചലനം, അവസ്ഥാമാറ്റം) war ഉപയോഗിക്കുക.",
          ],
        },
        {
          heading: "nachdem-നൊപ്പം",
          body: [
            "ഇത് പലപ്പോഴും **nachdem** (ശേഷം) കൂടെ വരും: ആദ്യം നടന്നത് Plusquamperfekt-ൽ, പിന്നീട് നടന്നത് Präteritum-ലോ Perfekt-ലോ.",
          ],
          examples: [
            "Handover കഴിഞ്ഞ ശേഷം ഞാൻ വീട്ടിലേക്ക് പോയി.",
            "ഡോക്ടർ വന്നപ്പോഴേക്കും രോഗി ഉറങ്ങിക്കഴിഞ്ഞിരുന്നു.",
          ],
          tip: "സംഭവങ്ങളുടെ ക്രമം നോക്കൂ: ആദ്യം നടന്നതിന് Plusquamperfekt.",
        },
      ],
      explanations: [
        "essen haben എടുക്കും: hatte gegessen.",
        "abfahren sein എടുക്കും: war abgefahren.",
        "Plusquamperfekt (geschrieben hatte) ആദ്യം നടന്ന പ്രവൃത്തി കാണിക്കുന്നു.",
        "prüfen haben എടുക്കും: hatten geprüft.",
        "kommen sein എടുക്കും: war gekommen.",
      ],
    },
    "konjunktiv-ii-past": {
      sections: [
        {
          heading: "രൂപം",
          body: ["**hätte** അല്ലെങ്കിൽ **wäre** + Partizip II. Perfekt-ൽ sein എടുക്കുന്ന verbs-ന് wäre."],
          examples: ["അത് അറിഞ്ഞിരുന്നെങ്കിൽ ഞാൻ നേരത്തെ വന്നേനെ.", "കുറച്ചുകൂടി ഉറങ്ങാൻ എനിക്ക് ആഗ്രഹമുണ്ടായിരുന്നു."],
        },
        {
          heading: "Modal verbs-നൊപ്പം: double infinitive",
          body: [
            "Modal verb ഉണ്ടെങ്കിൽ **hätte + infinitive + modal infinitive**: hätte anrufen **sollen**, hätte helfen **können**.",
            "'ചെയ്യേണ്ടതായിരുന്നു', 'ചെയ്യാമായിരുന്നു', 'ചെയ്യേണ്ടി വരുമായിരുന്നു' എന്നൊക്കെ പറയുന്നത് ഇങ്ങനെയാണ്.",
          ],
          examples: ["നിങ്ങൾ എന്നെ നേരത്തെ അറിയിക്കേണ്ടതായിരുന്നു.", "ഞങ്ങൾക്ക് ആ പ്രശ്നം ഒഴിവാക്കാമായിരുന്നു."],
          tip: "ജോലിസ്ഥലത്തെ ഫീഡ്ബാക്കിനും വിലയിരുത്തലിനും ഉപകാരപ്രദം: Was hätten wir besser machen können?",
        },
      ],
      explanations: [
        "haben haben എടുക്കും: hätte gehabt.",
        "kommen sein എടുക്കും: wäre gekommen.",
        "Double infinitive: hättest anrufen sollen.",
        "hätte + infinitive + können = ചെയ്യാമായിരുന്നു: ഞങ്ങൾക്ക് നേരത്തെ തുടങ്ങാമായിരുന്നു.",
        "mitkommen sein എടുക്കും: wäre mitgekommen.",
      ],
    },
    "konjunktiv-i": {
      sections: [
        {
          heading: "നിങ്ങൾ കാണുന്ന രൂപങ്ങൾ",
          body: [
            "Konjunktiv I-ൽ infinitive stem + **-e**. പ്രായോഗികമായി പ്രധാനമായും **er/sie/es** രൂപമാണ് കാണുക.",
            "Konjunktiv I രൂപം സാധാരണ present പോലെയാണെങ്കിൽ (sie haben → sie haben), ജർമ്മൻ പകരം Konjunktiv II ഉപയോഗിക്കും (sie hätten).",
          ],
        },
        {
          heading: "ഭൂതകാലം",
          body: ["ഭൂതകാലത്തിന് **sei / habe + Partizip II** ഉപയോഗിക്കുക."],
          examples: ["ഇന്നലെ താൻ വീണുവെന്ന് രോഗി പറയുന്നു.", "ഡെലിവറി വൈകിയെന്ന് കമ്പനി അറിയിക്കുന്നു."],
          tip: "ഇത് മിക്കവാറും മനസ്സിലാക്കിയാൽ മതി. ദൈനംദിന സംസാരത്തിൽ ജർമ്മൻകാർ പറയുന്നത്: Er sagt, dass er krank ist.",
        },
      ],
      explanations: [
        "haben-ൻ്റെ Konjunktiv I (er): habe.",
        "sein-ൻ്റെ Konjunktiv I: sei.",
        "ഭൂതകാല reported speech: habe + Partizip II.",
        "ഇത് reported speech കാണിക്കുന്നു, ആ അവകാശവാദത്തിൽ നിന്ന് അകലം പാലിക്കുന്നു: മറ്റൊരാൾ പറഞ്ഞതാണ്.",
        "Konjunktiv I indicative പോലെ തോന്നിയാൽ Konjunktiv II: hätten.",
      ],
    },
    participles: {
      sections: [
        {
          heading: "Partizip I, Partizip II",
          body: [
            "**Partizip I** = infinitive + **d**: ഇപ്പോൾ നടക്കുന്ന കാര്യം (active). schlafen → das schlafen**d**e Kind.",
            "**Partizip II** = ചെയ്തുകഴിഞ്ഞ കാര്യം (പലപ്പോഴും passive). operieren → der operiert**e** Patient.",
            "രണ്ടിനും സാധാരണ adjective endings വരും.",
          ],
        },
        {
          heading: "നീണ്ട phrases",
          body: ["അധിക വിവരം **article-നും participle-നും ഇടയിൽ** വരും. Noun-ൽ നിന്ന് തുടങ്ങി പിന്നോട്ട് വായിക്കൂ."],
          examples: ["ഇന്നലെ ഓപ്പറേഷൻ കഴിഞ്ഞ രോഗി", "ആഴ്ചകളായി കാണാതായ രേഖകൾ", "ഇലക്ട്രീഷ്യൻ പരിശോധിച്ച ഉപകരണം"],
          tip: "മനസ്സിലാക്കാൻ ഒരു relative clause ആക്കി മാറ്റൂ: der Patient, der gestern operiert wurde.",
        },
      ],
      explanations: [
        "ഇപ്പോൾ നടക്കുന്നത്, active: Partizip I, kochende.",
        "കഴിഞ്ഞത്, passive: Partizip II, reparierten.",
        "gestern ഉള്ള Partizip II: ഇന്നലെ അഡ്മിറ്റ് ചെയ്ത രോഗി.",
        "Partizip I = തുടർന്നുകൊണ്ടിരിക്കുന്നത്, active: die schnell steigen.",
        "Adjective ending ഉള്ള Partizip I: funktionierende.",
      ],
    },
    "two-part-connectors": {
      sections: [
        {
          heading: "ജോടികൾ",
          body: [
            "ഈ ജോടികൾ വാക്കുകളെയോ മുഴുവൻ വാക്യങ്ങളെയോ ബന്ധിപ്പിക്കുന്നു. B2 എഴുത്ത്, സംസാര പരീക്ഷകളിൽ ഇവ സാധാരണമാണ്.",
          ],
        },
        {
          heading: "je … desto",
          body: [
            "**je** + comparative ഒരു subordinate clause തുടങ്ങും (verb അവസാനം). **desto / umso** + comparative-ന് ശേഷം verb വരും.",
          ],
          examples: [
            "കൂടുതൽ പരിശീലിക്കുന്തോറും ഞാൻ നന്നായി സംസാരിക്കും.",
            "എത്ര നേരത്തെ തുടങ്ങുന്നോ അത്ര വേഗം നമ്മൾ തീർക്കും.",
          ],
          tip: "weder … noch-ൽ തന്നെ 'ഇല്ല' എന്ന അർത്ഥമുണ്ട്. nicht ചേർക്കരുത്: Ich habe weder Zeit noch Lust.",
        },
      ],
      explanations: [
        "ഇതുമല്ല … അതുമല്ല = weder … noch.",
        "je … desto + comparative.",
        "nicht nur … sondern auch.",
        "ഒന്നുകിൽ … അല്ലെങ്കിൽ = entweder … oder.",
        "zwar … aber: ശരിയാണ് … പക്ഷേ.",
      ],
    },
    nominalisation: {
      sections: [
        {
          heading: "സാധാരണ രീതികൾ",
          body: [
            "**-ung**-ൽ അവസാനിക്കുന്ന nouns എപ്പോഴും feminine ആണ്. Noun ആയി ഉപയോഗിക്കുന്ന infinitives എപ്പോഴും neuter.",
          ],
        },
        {
          heading: "വാക്യത്തിൽ നിന്ന് noun phrase-ലേക്ക്",
          body: ["റിപ്പോർട്ടുകളിൽ ഒരു മുഴുവൻ clause പലപ്പോഴും noun phrase ആയി മാറും. Verb-ൻ്റെ object genitive ആകും."],
          examples: ["രക്തസമ്മർദ്ദം അളക്കൽ", "രോഗിയെ അഡ്മിറ്റ് ചെയ്ത ശേഷം…", "മഴ കാരണം…"],
          tip: "B2, C1 എഴുത്തിൽ ഒന്നോ രണ്ടോ noun phrases ടെക്സ്റ്റിനെ കൂടുതൽ ഔപചാരികമാക്കും. കൂടുതലായാൽ വായിക്കാൻ ബുദ്ധിമുട്ടാകും.",
        },
      ],
      explanations: [
        "-ung nouns feminine ആണ്: die Versorgung.",
        "Stem noun: der Anruf.",
        "prüfen → die Prüfung; object genitive ആകും: des Geräts.",
        "Noun ആയി ഉപയോഗിക്കുന്ന infinitives neuter ആണ്: das Waschen.",
        "helfen → die Hilfe.",
      ],
    },
    "modal-particles": {
      sections: [
        {
          heading: "ഏറ്റവും സാധാരണമായവ",
          body: ["Particles-ന് stress ഇല്ല, സാധാരണ verb-നും pronouns-നും ശേഷം വരും."],
        },
        {
          heading: "സൗഹൃദപരമായി സംസാരിക്കാൻ",
          body: [
            "Particles ഇല്ലെങ്കിൽ ജർമ്മൻ പരുഷമായി തോന്നാം. താരതമ്യം ചെയ്യൂ: Setzen Sie sich. → Setzen Sie sich **doch**. രണ്ടാമത്തേത് ഒരു ക്ഷണമാണ്.",
            "നിഷേധ ചോദ്യത്തിന് 'അതെ' എന്ന ഉത്തരവും **doch** ആണ്: Kommst du nicht? – **Doch!** (അതെ, ഞാൻ വരുന്നുണ്ട്!)",
          ],
          examples: ["ഒന്ന് പെട്ടെന്ന് നോക്കാമോ?", "എന്താ സംഭവിച്ചത്?", "വിഷമിക്കേണ്ട, എല്ലാം ശരിയാകും."],
          tip: "സഹപ്രവർത്തകരുമായുള്ള സംസാരത്തിൽ ഇവ ശ്രദ്ധിച്ച് അനുകരിക്കൂ. പരിഭാഷപ്പെടുത്താൻ പ്രയാസമാണ്, പക്ഷേ അനുകരിക്കാൻ എളുപ്പമാണ്.",
        },
      ],
      explanations: [
        "mal അഭ്യർത്ഥനയെ മൃദുവാക്കും.",
        "നിഷേധ ചോദ്യത്തിന് 'അതെ' എന്ന ഉത്തരം doch ആണ്.",
        "ചോദ്യങ്ങളിൽ denn താൽപ്പര്യം കാണിക്കുന്നു.",
        "schon ആശ്വസിപ്പിക്കുന്നു: നിനക്ക് പറ്റും.",
        "halt / eben: അത് അങ്ങനെയാണ്.",
      ],
    },
  },

  tr: {
    "passive-all": {
      sections: [
        {
          heading: "Zamanlar",
          body: [
            "Edilgen her zaman **werden + Partizip II**'dir. Sadece werden değişir. Perfekt'te werden'in ortacı **worden**'dir (geworden değil).",
          ],
        },
        {
          heading: "Süreç mi, sonuç mu?",
          body: [
            "**werden** + P II süreci anlatır: Die Tür **wird** geschlossen (biri kapatıyor).",
            "**sein** + P II sonucu, durumu anlatır: Die Tür **ist** geschlossen (şu an kapalı).",
          ],
          examples: [
            "İlaçlar serin yerde saklanmalıdır.",
            "Hata hemen bildirildi.",
            "Sistem zaten kapatılmış durumda.",
          ],
          tip: "Raporlarda ve kayıtlarda Präteritum edilgen standarttır: Der Verband wurde gewechselt.",
        },
      ],
      explanations: [
        "Geçmiş (gestern): wurde + Partizip II.",
        "Edilgen Perfekt'te worden kullanılır.",
        "Modal + Partizip II + werden.",
        "Sonuç/durum: sein + Partizip II.",
        "Geçmişte modal fiil: konnte … entlassen werden.",
      ],
    },
    plusquamperfekt: {
      sections: [
        {
          heading: "Biçim",
          body: [
            "Perfekt'tir, ama **haben** ve **sein** Präteritum'dadır: **hatte** ya da **war** + Partizip II.",
            "Perfekt'te sein alan fiillerle (hareket, durum değişikliği) war kullanın.",
          ],
        },
        {
          heading: "nachdem ile",
          body: [
            "Çoğunlukla **nachdem** (-dikten sonra) ile kullanılır: önceki eylem Plusquamperfekt'te, sonraki eylem Präteritum ya da Perfekt'te.",
          ],
          examples: ["Vardiya devrini yaptıktan sonra eve gittim.", "Doktor geldiğinde hasta çoktan uyumuştu."],
          tip: "Olayların sırasına bakın: önce olan Plusquamperfekt alır.",
        },
      ],
      explanations: [
        "essen haben alır: hatte gegessen.",
        "abfahren sein alır: war abgefahren.",
        "Plusquamperfekt (geschrieben hatte) önceki eylemi gösterir.",
        "prüfen haben alır: hatten geprüft.",
        "kommen sein alır: war gekommen.",
      ],
    },
    "konjunktiv-ii-past": {
      sections: [
        {
          heading: "Biçim",
          body: ["**hätte** ya da **wäre** + Partizip II. Perfekt'te sein alan fiillerle wäre kullanın."],
          examples: ["Bunu bilseydim daha erken gelirdim.", "Biraz daha uyumak isterdim."],
        },
        {
          heading: "Modal fiillerle: çift mastar",
          body: [
            "Modal fiille **hätte + mastar + modal mastar** kullanın: hätte anrufen **sollen**, hätte helfen **können**.",
            "'-meliydi', '-ebilirdi' ve '-mek zorunda kalırdı' böyle söylenir.",
          ],
          examples: ["Bana daha önce haber vermeliydiniz.", "Bu sorunu önleyebilirdik."],
          tip: "İş yerinde geri bildirim ve değerlendirme için kullanışlıdır: Was hätten wir besser machen können?",
        },
      ],
      explanations: [
        "haben, haben alır: hätte gehabt.",
        "kommen sein alır: wäre gekommen.",
        "Çift mastar: hättest anrufen sollen.",
        "hätte + mastar + können = -ebilirdi: Daha erken başlayabilirdik.",
        "mitkommen sein alır: wäre mitgekommen.",
      ],
    },
    "konjunktiv-i": {
      sections: [
        {
          heading: "Göreceğiniz biçimler",
          body: [
            "Konjunktiv I mastar kökü + **-e** ile yapılır. Pratikte çoğunlukla **er/sie/es** biçimini görürsünüz.",
            "Konjunktiv I biçimi normal şimdiki zamana benziyorsa (sie haben → sie haben), Almanca onun yerine Konjunktiv II kullanır (sie hätten).",
          ],
        },
        {
          heading: "Geçmiş",
          body: ["Geçmiş için **sei / habe + Partizip II** kullanın."],
          examples: ["Hasta dün düştüğünü belirtiyor.", "Firma teslimatın geciktiğini bildiriyor."],
          tip: "Çoğunlukla anlamanız yeterli. Günlük konuşmada Almanlar şöyle der: Er sagt, dass er krank ist.",
        },
      ],
      explanations: [
        "haben'in Konjunktiv I'i (er): habe.",
        "sein'ın Konjunktiv I'i: sei.",
        "Geçmiş dolaylı anlatım: habe + Partizip II.",
        "Dolaylı anlatımı gösterir ve iddiaya mesafe koyar: bunu başkası söyledi.",
        "Konjunktiv I bildirme kipine benziyorsa Konjunktiv II kullanılır: hätten.",
      ],
    },
    participles: {
      sections: [
        {
          heading: "Partizip I ve Partizip II",
          body: [
            "**Partizip I** = mastar + **d**: şu an olan bir şey (etken). schlafen → das schlafen**d**e Kind.",
            "**Partizip II** = yapılmış ya da bitmiş bir şey (çoğu zaman edilgen). operieren → der operiert**e** Patient.",
            "İkisi de normal sıfat eklerini alır.",
          ],
        },
        {
          heading: "Genişletilmiş ifadeler",
          body: ["Ek bilgi **artikel ile ortaç arasına** girer. İsimden başlayıp geriye doğru okuyun."],
          examples: [
            "dün ameliyat edilen hasta",
            "haftalardır eksik olan belgeler",
            "elektrikçinin kontrol ettiği cihaz",
          ],
          tip: "Anlamak için ilgi cümlesine çevirin: der Patient, der gestern operiert wurde.",
        },
      ],
      explanations: [
        "Şu an oluyor, etken: Partizip I, kochende.",
        "Bitmiş, edilgen: Partizip II, reparierten.",
        "gestern ile Partizip II: dün yatırılan hasta.",
        "Partizip I = devam eden, etken: die schnell steigen.",
        "Sıfat ekli Partizip I: funktionierende.",
      ],
    },
    "two-part-connectors": {
      sections: [
        {
          heading: "Çiftler",
          body: ["Bu çiftler kelimeleri ya da cümleleri bağlar. B2 yazma ve konuşma sınavlarında sık görülür."],
        },
        {
          heading: "je … desto",
          body: [
            "**je** + karşılaştırma yan cümle başlatır (fiil sonda). **desto / umso** + karşılaştırmadan sonra fiil gelir.",
          ],
          examples: [
            "Ne kadar çok pratik yaparsam o kadar iyi konuşurum.",
            "Ne kadar erken başlarsak o kadar çabuk biteriz.",
          ],
          tip: "weder … noch zaten olumsuzdur. nicht eklemeyin: Ich habe weder Zeit noch Lust.",
        },
      ],
      explanations: [
        "ne … ne de = weder … noch.",
        "je … desto + karşılaştırma.",
        "nicht nur … sondern auch.",
        "ya … ya da = entweder … oder.",
        "zwar … aber: gerçi … ama.",
      ],
    },
    nominalisation: {
      sections: [
        {
          heading: "Sık kalıplar",
          body: ["**-ung** ile biten isimler her zaman dişildir. İsim olarak kullanılan mastarlar her zaman nötrdür."],
        },
        {
          heading: "Cümleden isim öbeğine",
          body: ["Raporlarda bütün bir yan cümle çoğu zaman isim öbeğine dönüşür. Fiilin nesnesi Genitiv olur."],
          examples: ["tansiyonun ölçülmesi", "Hastanın yatışından sonra…", "Yağmur yüzünden…"],
          tip: "B2 ve C1 yazılarında bir iki isim öbeği metni daha resmî gösterir. Çok fazlası okumayı zorlaştırır.",
        },
      ],
      explanations: [
        "-ung isimleri dişildir: die Versorgung.",
        "Kök isim: der Anruf.",
        "prüfen → die Prüfung; nesne Genitiv olur: des Geräts.",
        "İsim olarak kullanılan mastarlar nötrdür: das Waschen.",
        "helfen → die Hilfe.",
      ],
    },
    "modal-particles": {
      sections: [
        {
          heading: "En sık kullanılanlar",
          body: ["Edatçıklar vurgusuzdur ve genellikle fiilden ve zamirlerden sonra gelir."],
        },
        {
          heading: "Samimi duyulmak için kullanın",
          body: [
            "Edatçıklar olmadan Almanca sert duyulabilir. Karşılaştırın: Setzen Sie sich. → Setzen Sie sich **doch**. İkincisi bir davettir.",
            "**doch** aynı zamanda olumsuz bir soruya verilen 'evet' cevabıdır: Kommst du nicht? – **Doch!** (Evet, geliyorum!)",
          ],
          examples: ["Kısaca bir bakabilir misiniz?", "Ne oldu peki?", "Merak etme, düzelecek."],
          tip: "İş arkadaşlarınızla konuşmalarda bunları dinleyin ve taklit edin. Çevirmesi zor, taklit etmesi kolaydır.",
        },
      ],
      explanations: [
        "mal ricayı yumuşatır.",
        "doch olumsuz soruya 'evet' cevabıdır.",
        "Sorularda denn ilgiyi gösterir.",
        "schon güven verir: başaracaksın.",
        "halt / eben: işte böyle.",
      ],
    },
  },

  bs: {
    "passive-all": {
      sections: [
        {
          heading: "Vremena",
          body: [
            "Pasiv je uvijek **werden + Partizip II**. Mijenja se samo werden. U Perfektu je particip od werden **worden** (ne geworden).",
          ],
        },
        {
          heading: "Proces ili rezultat?",
          body: [
            "**werden** + P II opisuje proces: Die Tür **wird** geschlossen (neko je zatvara).",
            "**sein** + P II opisuje rezultat, stanje: Die Tür **ist** geschlossen (sada je zatvorena).",
          ],
          examples: [
            "Lijekovi se moraju čuvati na hladnom.",
            "Greška je odmah prijavljena.",
            "Postrojenje je već isključeno.",
          ],
          tip: "U izvještajima i dokumentaciji standard je pasiv u Präteritumu: Der Verband wurde gewechselt.",
        },
      ],
      explanations: [
        "Prošlost (gestern): wurde + Partizip II.",
        "U pasivu Perfekta koristite worden.",
        "Modalni glagol + Partizip II + werden.",
        "Rezultat/stanje: sein + Partizip II.",
        "Modalni glagol u prošlosti: konnte … entlassen werden.",
      ],
    },
    plusquamperfekt: {
      sections: [
        {
          heading: "Oblik",
          body: [
            "To je Perfekt, ali s **haben** i **sein** u Präteritumu: **hatte** ili **war** + Partizip II.",
            "war koristite s istim glagolima koji u Perfektu idu sa sein (kretanje, promjena stanja).",
          ],
        },
        {
          heading: "S nachdem",
          body: [
            "Često ide uz **nachdem** (nakon što): ranija radnja u Plusquamperfektu, kasnija u Präteritumu ili Perfektu.",
          ],
          examples: [
            "Nakon što sam obavio primopredaju, otišao sam kući.",
            "Kad je doktor došao, pacijent je već bio zaspao.",
          ],
          tip: "Provjerite redoslijed događaja: ono što se desilo prvo dobija Plusquamperfekt.",
        },
      ],
      explanations: [
        "essen ide s haben: hatte gegessen.",
        "abfahren ide sa sein: war abgefahren.",
        "Plusquamperfekt (geschrieben hatte) označava raniju radnju.",
        "prüfen ide s haben: hatten geprüft.",
        "kommen ide sa sein: war gekommen.",
      ],
    },
    "konjunktiv-ii-past": {
      sections: [
        {
          heading: "Oblik",
          body: ["**hätte** ili **wäre** + Partizip II. wäre koristite s glagolima koji u Perfektu idu sa sein."],
          examples: ["Da sam to znao, došao bih ranije.", "Volio bih da sam duže spavao."],
        },
        {
          heading: "S modalnim glagolima: dvostruki infinitiv",
          body: [
            "S modalnim glagolom koristite **hätte + infinitiv + infinitiv modalnog glagola**: hätte anrufen **sollen**, hätte helfen **können**.",
            "Tako kažete 'trebao sam', 'mogao sam' i 'morao bih'.",
          ],
          examples: ["Trebali ste me ranije obavijestiti.", "Mogli smo izbjeći problem."],
          tip: "Korisno za povratne informacije i razmišljanje na poslu: Was hätten wir besser machen können?",
        },
      ],
      explanations: [
        "haben ide s haben: hätte gehabt.",
        "kommen ide sa sein: wäre gekommen.",
        "Dvostruki infinitiv: hättest anrufen sollen.",
        "hätte + infinitiv + können = mogli smo: Mogli smo početi ranije.",
        "mitkommen ide sa sein: wäre mitgekommen.",
      ],
    },
    "konjunktiv-i": {
      sections: [
        {
          heading: "Oblici koje ćete vidjeti",
          body: [
            "Konjunktiv I koristi osnovu infinitiva + **-e**. U praksi uglavnom viđate oblik za **er/sie/es**.",
            "Ako oblik Konjunktiva I izgleda kao običan prezent (sie haben → sie haben), njemački umjesto njega koristi Konjunktiv II (sie hätten).",
          ],
        },
        {
          heading: "Prošlost",
          body: ["Za prošlost koristite **sei / habe + Partizip II**."],
          examples: ["Pacijent navodi da je jučer pao.", "Firma javlja da je isporuka kasnila."],
          tip: "Uglavnom ga trebate razumjeti. U svakodnevnom govoru Nijemci kažu: Er sagt, dass er krank ist.",
        },
      ],
      explanations: [
        "Konjunktiv I od haben (er): habe.",
        "Konjunktiv I od sein: sei.",
        "Neupravni govor u prošlosti: habe + Partizip II.",
        "Označava neupravni govor i pravi distancu od tvrdnje: to je rekao neko drugi.",
        "Kad Konjunktiv I izgleda kao indikativ, koristite Konjunktiv II: hätten.",
      ],
    },
    participles: {
      sections: [
        {
          heading: "Partizip I i Partizip II",
          body: [
            "**Partizip I** = infinitiv + **d**: nešto što se dešava sada (aktiv). schlafen → das schlafen**d**e Kind.",
            "**Partizip II** = nešto urađeno ili završeno (često pasiv). operieren → der operiert**e** Patient.",
            "Oba dobijaju obične nastavke pridjeva.",
          ],
        },
        {
          heading: "Proširene fraze",
          body: [
            "Dodatna informacija ide **između člana i participa**. Čitajte tako da počnete od imenice i idete unazad.",
          ],
          examples: [
            "pacijent koji je jučer operisan",
            "dokumenti koji nedostaju sedmicama",
            "uređaj koji je pregledao električar",
          ],
          tip: "Da ga razumijete, pretvorite ga u odnosnu rečenicu: der Patient, der gestern operiert wurde.",
        },
      ],
      explanations: [
        "Dešava se sada, aktiv: Partizip I, kochende.",
        "Završeno, pasiv: Partizip II, reparierten.",
        "Partizip II s gestern: pacijent koji je primljen jučer.",
        "Partizip I = traje, aktiv: die schnell steigen.",
        "Partizip I s nastavkom pridjeva: funktionierende.",
      ],
    },
    "two-part-connectors": {
      sections: [
        {
          heading: "Parovi",
          body: ["Ovi parovi povezuju riječi ili cijele rečenice. Tipični su za B2 ispite pisanja i govora."],
        },
        {
          heading: "je … desto",
          body: [
            "**je** + komparativ počinje zavisnu rečenicu (glagol na kraju). Poslije **desto / umso** + komparativ dolazi glagol.",
          ],
          examples: ["Što više vježbam, to bolje govorim.", "Što ranije počnemo, to ćemo brže završiti."],
          tip: "weder … noch već znači 'ne'. Ne dodajite nicht: Ich habe weder Zeit noch Lust.",
        },
      ],
      explanations: [
        "ni … ni = weder … noch.",
        "je … desto + komparativ.",
        "nicht nur … sondern auch.",
        "ili … ili = entweder … oder.",
        "zwar … aber: doduše … ali.",
      ],
    },
    nominalisation: {
      sections: [
        {
          heading: "Česti obrasci",
          body: [
            "Imenice na **-ung** su uvijek ženskog roda. Infinitivi upotrijebljeni kao imenice su uvijek srednjeg roda.",
          ],
        },
        {
          heading: "Od rečenice do imeničke fraze",
          body: ["U izvještajima cijela rečenica često postaje imenička fraza. Objekat glagola postaje genitiv."],
          examples: ["mjerenje krvnog pritiska", "Nakon prijema pacijenta…", "Zbog kiše…"],
          tip: "U pisanju na B2 i C1 jedna ili dvije imeničke fraze čine tekst formalnijim. Previše njih otežava čitanje.",
        },
      ],
      explanations: [
        "Imenice na -ung su ženskog roda: die Versorgung.",
        "Imenica od osnove: der Anruf.",
        "prüfen → die Prüfung; objekat postaje genitiv: des Geräts.",
        "Infinitivi kao imenice su srednjeg roda: das Waschen.",
        "helfen → die Hilfe.",
      ],
    },
    "modal-particles": {
      sections: [
        {
          heading: "Najčešće",
          body: ["Čestice su nenaglašene i obično stoje iza glagola i zamjenica."],
        },
        {
          heading: "Koristite ih da zvučite ljubazno",
          body: [
            "Bez čestica njemački može zvučati grubo. Uporedite: Setzen Sie sich. → Setzen Sie sich **doch**. Drugo je poziv.",
            "**doch** je i odgovor 'da' na negativno pitanje: Kommst du nicht? – **Doch!** (Da, dolazim!)",
          ],
          examples: ["Možete li na brzinu pogledati?", "Pa šta se desilo?", "Ne brini, biće dobro."],
          tip: "Slušajte ih u razgovorima s kolegama i oponašajte ih. Teško ih je prevesti, ali lako oponašati.",
        },
      ],
      explanations: [
        "mal ublažava molbu.",
        "doch je odgovor 'da' na negativno pitanje.",
        "denn u pitanjima pokazuje zanimanje.",
        "schon umiruje: uspjet ćeš.",
        "halt / eben: tako je kako je.",
      ],
    },
  },
};
