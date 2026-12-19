import type { GrammarTranslation } from "@/lib/public/grammar-translate";

/** B1 topics in Malayalam, Turkish and Bosnian/Croatian/Serbian. German parts stay German. */
export const B1_I18N: Record<"ml" | "tr" | "bs", Record<string, GrammarTranslation>> = {
  ml: {
    praeteritum: {
      sections: [
        {
          heading: "Regular verbs: stem + -te",
          body: [
            "Regular verbs-ൽ stem-ന് **-te**-ഉം ആളിൻ്റെ ending-ഉം ചേർക്കും. ich-ഉം er/sie/es-ഉം ഒരുപോലെയാണ്.",
            "-t അല്ലെങ്കിൽ -d-ൽ അവസാനിക്കുന്ന stem-ന് ഒരു e കൂടി: arbeit**ete**, red**ete**.",
          ],
        },
        {
          heading: "Irregular verbs-ൻ്റെ vowel മാറും",
          body: [
            "Irregular verbs-ൻ്റെ stem മാറും, **-te ചേർക്കില്ല**. ich-നും er/sie/es-നും **ending ഇല്ല**: ich ging, er ging; wir gingen.",
          ],
          examples: ["2 മണിക്ക് ഡോക്ടർ വന്ന് മുറിവ് നോക്കി."],
          tip: "Präteritum മിക്കവാറും വായിക്കുമ്പോൾ തിരിച്ചറിഞ്ഞാൽ മതി. സംസാരത്തിൽ മിക്ക verbs-നും Perfekt മതി.",
        },
      ],
      explanations: [
        "schlafen irregular ആണ്: er schlief.",
        "e കൂടി ചേർന്ന regular verb, wir-form: wir arbeiteten.",
        "geben → gab (irregular, sie/അവൾക്ക് ending ഇല്ല).",
        "wissen → wusste (mixed verb: vowel മാറ്റം + -te).",
        "kommen → kam, plural: sie kamen.",
      ],
    },
    "konjunktiv-ii": {
      sections: [
        {
          heading: "വേണ്ട രൂപങ്ങൾ",
          body: [
            "മിക്ക verbs-നും **würde + infinitive** ഉപയോഗിക്കുക: Ich würde gern helfen.",
            "sein, haben, modal verbs എന്നിവയ്ക്ക് അവയുടെ സ്വന്തം രൂപങ്ങൾ.",
          ],
        },
        {
          heading: "എപ്പോൾ ഉപയോഗിക്കണം",
          body: [
            "**മര്യാദയുള്ള അഭ്യർത്ഥനകൾ**, **ആഗ്രഹങ്ങൾ**, **ഉപദേശം**, **യാഥാർത്ഥ്യമല്ലാത്ത സാഹചര്യങ്ങൾ** (സത്യമല്ലാത്ത കാര്യങ്ങൾ).",
          ],
          examples: [
            "ദയവായി എന്നെ ഒന്ന് സഹായിക്കാമോ?",
            "എനിക്ക് ഒരു അപ്പോയിൻ്റ്മെൻ്റ് വേണമായിരുന്നു.",
            "നിങ്ങൾ കൂടുതൽ വെള്ളം കുടിക്കണം.",
            "എനിക്ക് കൂടുതൽ സമയം ഉണ്ടായിരുന്നെങ്കിൽ ഞാൻ ഒരു കോഴ്സ് ചെയ്തേനെ.",
            "വാർഡ് മാനേജർ ആകാൻ എനിക്ക് ആഗ്രഹമുണ്ട്.",
          ],
          tip: "ഫോണിലും ജോലിസ്ഥലത്തും Können Sie…? എന്നതിനേക്കാൾ Könnten Sie…?, Würden Sie…? എന്നിവ കൂടുതൽ മര്യാദയുള്ളതായി തോന്നും.",
        },
      ],
      explanations: [
        "മര്യാദയുള്ള അഭ്യർത്ഥന: Könnten Sie…?",
        "haben ഉള്ള യാഥാർത്ഥ്യമല്ലാത്ത സാഹചര്യം: hätte.",
        "മര്യാദയുള്ള ആഗ്രഹം: Ich hätte gern…",
        "ഉപദേശം: würde + infinitive.",
        "Konjunktiv II-ൽ sein: wäre.",
      ],
    },
    "relative-clauses": {
      sections: [
        {
          heading: "Gender noun-ൽ നിന്ന്, case clause-ൽ നിന്ന്",
          body: [
            "Relative pronoun-ന് **gender-ഉം number-ഉം** അത് വിവരിക്കുന്ന noun-ൽ നിന്നും, **case** relative clause-ലെ അതിൻ്റെ റോളിൽ നിന്നും കിട്ടും. Verb അവസാനം പോകും.",
          ],
        },
        {
          heading: "ഉദാഹരണങ്ങൾ",
          body: ["Preposition ഉണ്ടെങ്കിൽ അത് ആദ്യം വരും: die Kollegin, **mit der** ich arbeite."],
          examples: [
            "റൂം 3-ൽ കിടക്കുന്ന രോഗിക്ക് പനിയുണ്ട്.",
            "ഇന്നലെ ഞാൻ റിപ്പയർ ചെയ്ത ഉപകരണമാണിത്.",
            "നീ തിരയുന്ന സഹപ്രവർത്തകൻ ബ്രേക്കിലാണ്.",
            "ഞാൻ ഭക്ഷണം കൊണ്ടുകൊടുക്കുന്ന രോഗിക്ക് 90 വയസ്സായി.",
            "ഞങ്ങൾ സഹായിക്കുന്ന കുട്ടികൾ…",
          ],
          tip: "ചോദിക്കൂ: സ്വന്തം clause-ൽ pronoun എന്ത് ചെയ്യുന്നു? Subject → Nominativ. Object → Akkusativ. helfen, danken, mit… ന് ശേഷം → Dativ.",
        },
      ],
      explanations: [
        "Feminine, clause-ൻ്റെ subject: die.",
        "Masculine, suchen-ൻ്റെ object (Akkusativ): den.",
        "mit Dativ എടുക്കും; masculine: mit dem.",
        "helfen Dativ എടുക്കും; plural Dativ: denen.",
        "Neuter, subject: das.",
      ],
    },
    passive: {
      sections: [
        {
          heading: "werden + Partizip II",
          body: [
            "Present passive = **werden** (conjugate ചെയ്തത്) + അവസാനം **Partizip II**. Active വാക്യത്തിലെ object, subject ആയി മാറും.",
            "ആരാണ് ചെയ്യുന്നതെന്ന് പറയാൻ **von** + Dativ ഉപയോഗിക്കുക. പലപ്പോഴും അത് ഒഴിവാക്കും.",
          ],
        },
        {
          heading: "എവിടെ കാണും",
          body: ["നിർദ്ദേശങ്ങൾ, നടപടിക്രമങ്ങൾ, ബോർഡുകൾ എന്നിവയിൽ passive സാധാരണമാണ്."],
          examples: ["ഇവിടെ പുകവലി പാടില്ല.", "രോഗികളെ 7 മണിക്ക് ഉണർത്തും.", "ജോലിക്ക് മുമ്പ് കേബിൾ ഓഫ് ചെയ്യും."],
          tip: "werden-ന് മൂന്ന് ജോലികളുണ്ട്: ആകുക (Ich werde Pflegefachkraft), ഭാവി (Ich werde kommen), passive (Es wird gemacht).",
        },
      ],
      explanations: [
        "Singular subject: wird + Partizip II.",
        "Passive-ന് അവസാനം Partizip II വേണം: gemacht.",
        "Present, singular: wird geprüft.",
        "Plural subject: werden.",
        "ചെയ്യുന്ന ആൾ: von + Dativ (von der Ärztin).",
      ],
    },
    "infinitive-zu": {
      sections: [
        {
          heading: "zu + infinitive അവസാനം",
          body: [
            "**versuchen, vergessen, anfangen, aufhören, vorhaben** പോലുള്ള verbs-നും **Es ist wichtig / Ich habe keine Lust / Ich habe Zeit** പോലുള്ള പ്രയോഗങ്ങൾക്കും ശേഷം രണ്ടാമത്തെ verb **zu** സഹിതം അവസാനം പോകും.",
            "Separable verbs-ൽ zu നടുവിൽ വരും: an**zu**rufen, auf**zu**räumen.",
            "Modal verbs-ന് ഒരിക്കലും zu വരില്ല: Ich muss arbeiten.",
          ],
          examples: [
            "സമയത്തിന് വരാൻ ഞാൻ ശ്രമിക്കുന്നു.",
            "ഗുളിക കഴിക്കാൻ മറക്കരുത്.",
            "കൈകൾ അണുവിമുക്തമാക്കേണ്ടത് പ്രധാനമാണ്.",
            "ഡോക്ടറെ വിളിക്കാൻ ഞാൻ ഉദ്ദേശിക്കുന്നു.",
          ],
        },
        {
          heading: "um … zu: …ന് വേണ്ടി",
          body: [
            "**um … zu** എന്തിനാണ് ഒരു കാര്യം ചെയ്യുന്നതെന്ന് പറയുന്നു. രണ്ട് ഭാഗത്തിനും **ഒരേ subject** ആണെങ്കിൽ ഇത് ഉപയോഗിക്കുക. അല്ലെങ്കിൽ **damit**.",
          ],
          examples: [
            "ജർമ്മനിയിൽ ജോലി ചെയ്യാനാണ് ഞാൻ ജർമ്മൻ പഠിക്കുന്നത്.",
            "രോഗിക്ക് മനസ്സിലാകാൻ ഞാൻ പതുക്കെ വിശദീകരിക്കുന്നു.",
          ],
          tip: "Ich gehe zur Apotheke, um Medikamente zu holen. ഇങ്ങനെയല്ല: …, für Medikamente holen.",
        },
      ],
      explanations: [
        "Separable verb: zu നടുവിൽ: anzurufen.",
        "Modal verbs-ന് ഒരിക്കലും zu വരില്ല.",
        "ഒരേ subject, ഉദ്ദേശ്യം: um … zu.",
        "വ്യത്യസ്ത subjects (ich / alle): damit.",
        "Es ist verboten-ന് ശേഷം zu + infinitive.",
      ],
    },
    connectors: {
      sections: [
        {
          heading: "Verb അവസാനം: obwohl, damit, nachdem, bevor",
          body: [
            "weil പോലെ ഇവ subordinate clause തുടങ്ങും: verb അവസാനം പോകും.",
            "**obwohl** = ആണെങ്കിലും, **damit** = …ന് വേണ്ടി, **bevor** = മുമ്പ്, **nachdem** = ശേഷം, **während** = …ന്നതിനിടയിൽ.",
          ],
          examples: ["ക്ഷീണമുണ്ടെങ്കിലും ഞാൻ ജോലിക്ക് പോകുന്നു.", "പോകുന്നതിന് മുമ്പ് ദയവായി ഇവിടെ ഒപ്പിടൂ."],
        },
        {
          heading: "Verb രണ്ടാം സ്ഥാനത്ത്: deshalb, trotzdem, dann, sonst",
          body: [
            "ഇവ adverbs ആണ്. ഇവ **ഒന്നാം സ്ഥാനം** എടുക്കും, അതുകൊണ്ട് **verb ഉടനെ** വരും, പിന്നെ subject.",
            "**deshalb / deswegen** = അതുകൊണ്ട്, **trotzdem** = എന്നിട്ടും, **sonst** = അല്ലെങ്കിൽ.",
          ],
          examples: [
            "എനിക്ക് സുഖമില്ല, അതുകൊണ്ട് ഞാൻ വീട്ടിലിരിക്കുന്നു.",
            "എനിക്ക് ക്ഷീണമുണ്ട്. എന്നിട്ടും ഞാൻ ജോലിക്ക് പോകുന്നു.",
            "വേഗം വാ, അല്ലെങ്കിൽ നമുക്ക് ബസ് കിട്ടില്ല.",
          ],
          tip: "weil → കാരണം, verb അവസാനം. deshalb → ഫലം, verb ഉടനെ. ഒരേ ആശയം, വ്യത്യസ്ത word order.",
        },
      ],
      explanations: [
        "obwohl verb-നെ അവസാനത്തേക്ക് അയക്കും.",
        "deshalb ഒന്നാം സ്ഥാനം എടുക്കും, അതുകൊണ്ട് verb അടുത്തത്: kam ich.",
        "trotzdem = എന്നിട്ടും, പിന്നാലെ verb: Trotzdem gehen wir…",
        "bevor = മുമ്പ്; verb അവസാനം: bevor Sie … berühren.",
        "sonst = അല്ലെങ്കിൽ; verb ഉടനെ: sonst wirst du nass.",
      ],
    },
    "verbs-prepositions": {
      sections: [
        {
          heading: "സ്ഥിരമായ ജോടികൾ",
          body: ["Preposition സ്ഥിരമാണ്, അത് case തീരുമാനിക്കും. Verb + preposition + case ഒരുമിച്ച് പഠിക്കൂ."],
        },
        {
          heading: "da-, wo- വാക്കുകൾ",
          body: [
            "വസ്തുക്കൾക്ക്, preposition + അത് എന്നതിന് പകരം **da + preposition**; ചോദ്യങ്ങൾക്ക് **wo + preposition**. Vowel-ന് മുമ്പ് ഒരു **r** ചേർക്കുക: dar**auf**, wor**auf**.",
            "ആളുകൾക്ക് preposition നിലനിർത്തി pronoun ഉപയോഗിക്കുക: Auf **wen** wartest du? Ich warte auf **ihn**.",
          ],
          examples: ["നിങ്ങൾ എന്തിനാണ് കാത്തിരിക്കുന്നത്? – ഞാൻ അതിനായി കാത്തിരിക്കുകയാണ്.", "ഞാൻ അത് നോക്കിക്കോളാം."],
          tip: "Ich kümmere mich darum ജോലിസ്ഥലത്തെ ഏറ്റവും ഉപകാരപ്രദമായ വാക്യങ്ങളിൽ ഒന്നാണ്: ഞാൻ അത് നോക്കിക്കോളാം.",
        },
      ],
      explanations: [
        "warten auf + Akkusativ.",
        "sich kümmern um + Akkusativ.",
        "Angst haben vor + Dativ.",
        "denken an → ചോദ്യവാക്ക് woran.",
        "വസ്തുവിന്: da(r) + preposition: darauf.",
      ],
    },
    genitive: {
      sections: [
        {
          heading: "രൂപങ്ങൾ",
          body: [
            "Masculine, neuter nouns-ന് **-s** അല്ലെങ്കിൽ **-es** ചേരും: des Arzt**es**, des Kind**es**, des Plan**s**. ചില masculine nouns-ന് പകരം -n ചേരും: des Patient**en**, des Kolleg**en**.",
          ],
        },
        {
          heading: "ഉടമസ്ഥതയും prepositions-ഉം",
          body: [
            "സംസാരത്തിൽ ജർമ്മൻകാർ പലപ്പോഴും **von + Dativ** ഉപയോഗിക്കും: die Akte **vom** Patienten. എഴുത്തിൽ genitive ഉപയോഗിക്കുക.",
            "Genitive എടുക്കുന്ന prepositions: **wegen** (കാരണം), **während** (സമയത്ത്), **trotz** (ഉണ്ടായിട്ടും), **innerhalb / außerhalb** (ഉള്ളിൽ / പുറത്ത്).",
          ],
          examples: [
            "രോഗിയുടെ ഫയൽ ഓഫീസിലുണ്ട്.",
            "സമരം കാരണം ബസ് ഓടുന്നില്ല.",
            "ഷിഫ്റ്റിനിടയിൽ ഫോൺ വിളിക്കാൻ പാടില്ല.",
          ],
          tip: "പേരുകൾക്ക് apostrophe ഇല്ലാതെ -s മാത്രം ചേർക്കുക: Annas Dienstplan, Peters Auto.",
        },
      ],
      explanations: [
        "Feminine genitive: der Chefin.",
        "wegen = കാരണം.",
        "Nominativ ഒഴികെ എല്ലാ case-ലും Patient-ന് -en ചേരും: des Patienten.",
        "während = സമയത്ത്.",
        "പേരുകൾക്ക് apostrophe ഇല്ലാതെ -s: Annas Termin.",
      ],
    },
    futur: {
      sections: [
        {
          heading: "സമയം പറയുന്ന വാക്കിനൊപ്പം present tense",
          body: [
            "സമയം പറയുന്ന പ്രയോഗം ഉണ്ടെങ്കിൽ സാധാരണ present tense മതി: Ich **arbeite morgen**. Nächste Woche **fange** ich **an**.",
          ],
        },
        {
          heading: "werden + infinitive",
          body: [
            "വാഗ്ദാനങ്ങൾ, പ്രവചനങ്ങൾ, സമയം വ്യക്തമല്ലാത്തപ്പോൾ എന്നിവയ്ക്ക് **werden** (conjugate ചെയ്തത്) + **അവസാനം infinitive** ഉപയോഗിക്കുക.",
          ],
          examples: ["ഡോക്ടർ ഉടനെ വരും.", "ഞാൻ അത് നോക്കിക്കോളാം."],
          tip: "Ich will = എനിക്ക് വേണം (ഇംഗ്ലീഷിലെ I will അല്ല). I will = Ich werde.",
        },
      ],
      explanations: [
        "ഭാവി / വാഗ്ദാനം: ich werde.",
        "werden-ൻ്റെ du-form: du wirst.",
        "werden + അവസാനം infinitive: anrufen.",
        "wollen = വേണം എന്ന് ആഗ്രഹിക്കുക. ഭാവിക്ക് werden ആണ്.",
        "സമയം പറയുന്ന വാക്ക് ഉണ്ടെങ്കിൽ present tense മതി: Morgen habe ich Spätdienst.",
      ],
    },
  },

  tr: {
    praeteritum: {
      sections: [
        {
          heading: "Düzenli fiiller: kök + -te",
          body: [
            "Düzenli fiiller köke **-te** ve kişi ekini alır. ich ve er/sie/es aynı görünür.",
            "-t ya da -d ile biten kökler fazladan bir e alır: arbeit**ete**, red**ete**.",
          ],
        },
        {
          heading: "Düzensiz fiillerin ünlüsü değişir",
          body: [
            "Düzensiz fiillerin kökü değişir ve **-te almaz**. ich ve er/sie/es **ek almaz**: ich ging, er ging; wir gingen.",
          ],
          examples: ["Saat 14'te doktor geldi ve yaraya baktı."],
          tip: "Präteritum'u çoğunlukla okurken tanımanız yeterli. Konuşmada çoğu fiil için Perfekt yeterlidir.",
        },
      ],
      explanations: [
        "schlafen düzensizdir: er schlief.",
        "Fazladan e alan düzenli fiil, wir-biçimi: wir arbeiteten.",
        "geben → gab (düzensiz, sie/o için ek yok).",
        "wissen → wusste (karma fiil: ünlü değişimi + -te).",
        "kommen → kam, çoğul: sie kamen.",
      ],
    },
    "konjunktiv-ii": {
      sections: [
        {
          heading: "Gereken biçimler",
          body: [
            "Çoğu fiil için **würde + mastar** kullanın: Ich würde gern helfen.",
            "sein, haben ve modal fiiller için kendi biçimlerini kullanın.",
          ],
        },
        {
          heading: "Ne zaman kullanılır",
          body: ["**Kibar ricalar**, **dilekler**, **tavsiyeler** ve **gerçek dışı koşullar** (doğru olmayan şeyler)."],
          examples: [
            "Bana yardım edebilir misiniz, lütfen?",
            "Bir randevu almak istiyorum.",
            "Daha çok su içmelisiniz.",
            "Daha çok vaktim olsaydı bir kursa giderdim.",
            "Servis sorumlusu olmak isterdim.",
          ],
          tip: "Telefonda ve iş yerinde Könnten Sie…? ve Würden Sie…?, Können Sie…?'den çok daha kibar duyulur.",
        },
      ],
      explanations: [
        "Kibar rica: Könnten Sie…?",
        "haben ile gerçek dışı koşul: hätte.",
        "Kibar dilek: Ich hätte gern…",
        "Tavsiye: würde + mastar.",
        "Konjunktiv II'de sein: wäre.",
      ],
    },
    "relative-clauses": {
      sections: [
        {
          heading: "Cinsiyet isimden, hâl yan cümleden",
          body: [
            "İlgi zamiri **cinsiyetini ve sayısını** nitelediği isimden, **hâlini** ilgi cümlesindeki görevinden alır. Fiil sona gider.",
          ],
        },
        {
          heading: "Örnekler",
          body: ["Edat varsa önce edat gelir: die Kollegin, **mit der** ich arbeite."],
          examples: [
            "3 numaralı odada yatan hastanın ateşi var.",
            "Bu, dün tamir ettiğim cihaz.",
            "Aradığın iş arkadaşı molada.",
            "Yemeğini getirdiğim hasta 90 yaşında.",
            "Yardım ettiğimiz çocuklar…",
          ],
          tip: "Sorun: zamir kendi cümlesinde ne iş yapıyor? Özne → Nominativ. Nesne → Akkusativ. helfen, danken, mit… sonrası → Dativ.",
        },
      ],
      explanations: [
        "Dişil, yan cümlenin öznesi: die.",
        "Eril, suchen'in nesnesi (Akkusativ): den.",
        "mit Dativ alır; eril: mit dem.",
        "helfen Dativ alır; çoğul Dativ: denen.",
        "Nötr, özne: das.",
      ],
    },
    passive: {
      sections: [
        {
          heading: "werden + Partizip II",
          body: [
            "Şimdiki zaman edilgen = **werden** (çekimli) + sonda **Partizip II**. Etken cümlenin nesnesi özne olur.",
            "İşi kimin yaptığını söylemek için **von** + Dativ kullanın. Çoğu zaman bu kısım söylenmez.",
          ],
        },
        {
          heading: "Nerede görürsünüz",
          body: ["Talimatlarda, prosedürlerde ve tabelalarda edilgen sık kullanılır."],
          examples: [
            "Burada sigara içilmez.",
            "Hastalar saat 7'de uyandırılır.",
            "Çalışmadan önce kablonun elektriği kesilir.",
          ],
          tip: "werden'in üç görevi vardır: olmak (Ich werde Pflegefachkraft), gelecek zaman (Ich werde kommen) ve edilgen (Es wird gemacht).",
        },
      ],
      explanations: [
        "Tekil özne: wird + Partizip II.",
        "Edilgen sonda Partizip II ister: gemacht.",
        "Şimdiki zaman, tekil: wird geprüft.",
        "Çoğul özne: werden.",
        "İşi yapan kişi: von + Dativ (von der Ärztin).",
      ],
    },
    "infinitive-zu": {
      sections: [
        {
          heading: "zu + mastar sonda",
          body: [
            "**versuchen, vergessen, anfangen, aufhören, vorhaben** gibi fiillerden ve **Es ist wichtig / Ich habe keine Lust / Ich habe Zeit** gibi ifadelerden sonra ikinci fiil **zu** ile sona gider.",
            "Ayrılabilen fiillerde zu ortaya girer: an**zu**rufen, auf**zu**räumen.",
            "Modal fiiller asla zu almaz: Ich muss arbeiten.",
          ],
          examples: [
            "Zamanında gelmeye çalışıyorum.",
            "Tabletleri almayı unutmayın.",
            "Elleri dezenfekte etmek önemlidir.",
            "Doktoru aramayı planlıyorum.",
          ],
        },
        {
          heading: "um … zu: -mek için",
          body: [
            "**um … zu** bir şeyi neden yaptığınızı söyler. İki kısmın **öznesi aynıysa** kullanın. Değilse **damit** kullanın.",
          ],
          examples: ["Almanya'da çalışmak için Almanca öğreniyorum.", "Hasta anlasın diye yavaşça açıklıyorum."],
          tip: "Ich gehe zur Apotheke, um Medikamente zu holen. Şöyle değil: …, für Medikamente holen.",
        },
      ],
      explanations: [
        "Ayrılabilen fiil: zu ortaya girer: anzurufen.",
        "Modal fiiller asla zu almaz.",
        "Aynı özne, amaç: um … zu.",
        "Farklı özneler (ich / alle): damit.",
        "Es ist verboten'dan sonra zu + mastar kullanılır.",
      ],
    },
    connectors: {
      sections: [
        {
          heading: "Fiil sona: obwohl, damit, nachdem, bevor",
          body: [
            "Bunlar weil gibi yan cümle başlatır: fiil sona gider.",
            "**obwohl** = -e rağmen, **damit** = -sın diye, **bevor** = -den önce, **nachdem** = -den sonra, **während** = -iken.",
          ],
          examples: ["Yorgun olmama rağmen işe gidiyorum.", "Gitmeden önce lütfen buraya imza atın."],
        },
        {
          heading: "Fiil 2. sırada: deshalb, trotzdem, dann, sonst",
          body: [
            "Bunlar zarftır. **1. sırayı** alırlar, bu yüzden **fiil hemen arkasından** gelir, sonra özne.",
            "**deshalb / deswegen** = bu yüzden, **trotzdem** = yine de, **sonst** = yoksa.",
          ],
          examples: [
            "Hastayım, bu yüzden evde kalıyorum.",
            "Yorgunum. Yine de işe gidiyorum.",
            "Acele et, yoksa otobüsü kaçıracağız.",
          ],
          tip: "weil → sebep, fiil sonda. deshalb → sonuç, fiil hemen arkasında. Aynı fikir, farklı kelime sırası.",
        },
      ],
      explanations: [
        "obwohl fiili sona gönderir.",
        "deshalb 1. sırayı alır, bu yüzden sırada fiil var: kam ich.",
        "trotzdem = yine de, ardından fiil: Trotzdem gehen wir…",
        "bevor = -den önce; fiil sonda: bevor Sie … berühren.",
        "sonst = yoksa; fiil hemen gelir: sonst wirst du nass.",
      ],
    },
    "verbs-prepositions": {
      sections: [
        {
          heading: "Sabit çiftler",
          body: ["Edat sabittir ve hâli belirler. Fiil + edat + hâli birlikte öğrenin."],
        },
        {
          heading: "da- ve wo- kelimeleri",
          body: [
            "Nesneler için edat + onu yerine **da + edat**; sorular için **wo + edat** kullanın. Ünlüden önce **r** ekleyin: dar**auf**, wor**auf**.",
            "İnsanlar için edatı koruyun ve zamir kullanın: Auf **wen** wartest du? Ich warte auf **ihn**.",
          ],
          examples: ["Ne bekliyorsunuz? – Onu bekliyorum.", "Ben ilgilenirim."],
          tip: "Ich kümmere mich darum iş yerindeki en kullanışlı cümlelerden biridir: Ben hallederim.",
        },
      ],
      explanations: [
        "warten auf + Akkusativ.",
        "sich kümmern um + Akkusativ.",
        "Angst haben vor + Dativ.",
        "denken an → soru kelimesi woran.",
        "Bir nesne için: da(r) + edat: darauf.",
      ],
    },
    genitive: {
      sections: [
        {
          heading: "Biçimler",
          body: [
            "Eril ve nötr isimler **-s** ya da **-es** alır: des Arzt**es**, des Kind**es**, des Plan**s**. Bazı eril isimler bunun yerine -n alır: des Patient**en**, des Kolleg**en**.",
          ],
        },
        {
          heading: "Aitlik ve edatlar",
          body: [
            "Konuşmada Almanlar genellikle bunun yerine **von + Dativ** kullanır: die Akte **vom** Patienten. Yazıda Genitiv kullanın.",
            "Genitiv alan edatlar: **wegen** (yüzünden), **während** (sırasında), **trotz** (-e rağmen), **innerhalb / außerhalb** (içinde / dışında).",
          ],
          examples: [
            "Hastanın dosyası ofiste.",
            "Grev yüzünden otobüs yok.",
            "Vardiya sırasında telefonla konuşulmaz.",
          ],
          tip: "İsimler kesme işareti olmadan sadece -s alır: Annas Dienstplan, Peters Auto.",
        },
      ],
      explanations: [
        "Dişil Genitiv: der Chefin.",
        "wegen = yüzünden.",
        "Patient, Nominativ dışındaki tüm hâllerde -en alır: des Patienten.",
        "während = sırasında.",
        "İsimler kesme işareti olmadan -s alır: Annas Termin.",
      ],
    },
    futur: {
      sections: [
        {
          heading: "Zaman kelimesiyle şimdiki zaman",
          body: [
            "Bir zaman ifadesi varsa genellikle şimdiki zaman yeterlidir: Ich **arbeite morgen**. Nächste Woche **fange** ich **an**.",
          ],
        },
        {
          heading: "werden + mastar",
          body: ["Sözler, tahminler ve zaman belli olmadığında **werden** (çekimli) + **sonda mastar** kullanın."],
          examples: ["Doktor birazdan gelecek.", "Bununla ben ilgileneceğim."],
          tip: "Ich will = istiyorum (İngilizce I will değil). I will = Ich werde.",
        },
      ],
      explanations: [
        "Gelecek / söz: ich werde.",
        "werden'in du-biçimi: du wirst.",
        "werden + sonda mastar: anrufen.",
        "wollen = istemek. Gelecek zaman werden ile yapılır.",
        "Zaman kelimesiyle şimdiki zaman yeterlidir: Morgen habe ich Spätdienst.",
      ],
    },
  },

  bs: {
    praeteritum: {
      sections: [
        {
          heading: "Pravilni glagoli: osnova + -te",
          body: [
            "Pravilni glagoli dodaju **-te** na osnovu, plus nastavak za lice. ich i er/sie/es izgledaju isto.",
            "Osnove na -t ili -d dobijaju dodatno e: arbeit**ete**, red**ete**.",
          ],
        },
        {
          heading: "Nepravilni glagoli mijenjaju samoglasnik",
          body: [
            "Nepravilni glagoli mijenjaju osnovu i **ne dodaju -te**. ich i er/sie/es **nemaju nastavak**: ich ging, er ging; wir gingen.",
          ],
          examples: ["U 14 sati došla je doktorica i pogledala ranu."],
          tip: "Präteritum uglavnom trebate prepoznati kad čitate. U govoru je Perfekt dovoljan za većinu glagola.",
        },
      ],
      explanations: [
        "schlafen je nepravilan: er schlief.",
        "Pravilan glagol s dodatnim e, wir-oblik: wir arbeiteten.",
        "geben → gab (nepravilan, bez nastavka za sie/ona).",
        "wissen → wusste (miješani glagol: promjena samoglasnika + -te).",
        "kommen → kam, množina: sie kamen.",
      ],
    },
    "konjunktiv-ii": {
      sections: [
        {
          heading: "Oblici koji vam trebaju",
          body: [
            "Za većinu glagola koristite **würde + infinitiv**: Ich würde gern helfen.",
            "Za sein, haben i modalne glagole koristite njihove vlastite oblike.",
          ],
        },
        {
          heading: "Kada ga koristiti",
          body: ["**Ljubazne molbe**, **želje**, **savjeti** i **nestvarni uslovi** (stvari koje nisu istinite)."],
          examples: [
            "Biste li mi mogli pomoći, molim vas?",
            "Htio bih termin.",
            "Trebali biste piti više vode.",
            "Da imam više vremena, pohađao bih kurs.",
            "Volio bih biti voditelj odjela.",
          ],
          tip: "Na telefonu i na poslu Könnten Sie…? i Würden Sie…? zvuče mnogo ljubaznije od Können Sie…?",
        },
      ],
      explanations: [
        "Ljubazna molba: Könnten Sie…?",
        "Nestvarni uslov s haben: hätte.",
        "Ljubazna želja: Ich hätte gern…",
        "Savjet: würde + infinitiv.",
        "sein u Konjunktivu II: wäre.",
      ],
    },
    "relative-clauses": {
      sections: [
        {
          heading: "Rod od imenice, padež od rečenice",
          body: [
            "Odnosna zamjenica uzima **rod i broj** od imenice koju opisuje, a **padež** od svoje uloge u odnosnoj rečenici. Glagol ide na kraj.",
          ],
        },
        {
          heading: "Primjeri",
          body: ["S prijedlogom, prijedlog ide prvi: die Kollegin, **mit der** ich arbeite."],
          examples: [
            "Pacijent koji leži u sobi 3 ima temperaturu.",
            "To je uređaj koji sam jučer popravio.",
            "Kolega kojeg tražiš je na pauzi.",
            "Pacijentica kojoj nosim jelo ima 90 godina.",
            "Djeca kojoj pomažemo…",
          ],
          tip: "Pitajte: šta zamjenica radi u svojoj rečenici? Subjekat → Nominativ. Objekat → Akkusativ. Poslije helfen, danken, mit… → Dativ.",
        },
      ],
      explanations: [
        "Ženski rod, subjekat rečenice: die.",
        "Muški rod, objekat glagola suchen (Akkusativ): den.",
        "mit traži Dativ; muški rod: mit dem.",
        "helfen traži Dativ; Dativ množine: denen.",
        "Srednji rod, subjekat: das.",
      ],
    },
    passive: {
      sections: [
        {
          heading: "werden + Partizip II",
          body: [
            "Pasiv u prezentu = **werden** (konjugiran) + **Partizip II** na kraju. Objekat aktivne rečenice postaje subjekat.",
            "Da kažete ko to radi, koristite **von** + Dativ. Često se to izostavi.",
          ],
        },
        {
          heading: "Gdje ga viđate",
          body: ["Upute, procedure i natpisi često koriste pasiv."],
          examples: ["Ovdje se ne puši.", "Pacijenti se bude u 7 sati.", "Kabl se isključuje prije rada."],
          tip: "werden ima tri posla: postati (Ich werde Pflegefachkraft), budućnost (Ich werde kommen) i pasiv (Es wird gemacht).",
        },
      ],
      explanations: [
        "Subjekat u jednini: wird + Partizip II.",
        "Pasiv traži Partizip II na kraju: gemacht.",
        "Prezent, jednina: wird geprüft.",
        "Subjekat u množini: werden.",
        "Osoba koja to radi: von + Dativ (von der Ärztin).",
      ],
    },
    "infinitive-zu": {
      sections: [
        {
          heading: "zu + infinitiv na kraju",
          body: [
            "Poslije glagola kao **versuchen, vergessen, anfangen, aufhören, vorhaben** i izraza kao **Es ist wichtig / Ich habe keine Lust / Ich habe Zeit** drugi glagol ide na kraj sa **zu**.",
            "Kod razdvojivih glagola zu ide u sredinu: an**zu**rufen, auf**zu**räumen.",
            "Modalni glagoli nikad ne idu sa zu: Ich muss arbeiten.",
          ],
          examples: [
            "Trudim se doći na vrijeme.",
            "Ne zaboravite uzeti tablete.",
            "Važno je dezinficirati ruke.",
            "Planiram nazvati doktoricu.",
          ],
        },
        {
          heading: "um … zu: da bi",
          body: [
            "**um … zu** kaže zašto nešto radite. Koristite ga kad oba dijela imaju **isti subjekat**. Inače koristite **damit**.",
          ],
          examples: ["Učim njemački da bih radio u Njemačkoj.", "Objašnjavam polako da bi pacijent razumio."],
          tip: "Ich gehe zur Apotheke, um Medikamente zu holen. Ne: …, für Medikamente holen.",
        },
      ],
      explanations: [
        "Razdvojiv glagol: zu ide u sredinu: anzurufen.",
        "Modalni glagoli nikad ne idu sa zu.",
        "Isti subjekat, svrha: um … zu.",
        "Različiti subjekti (ich / alle): damit.",
        "Poslije Es ist verboten koristite zu + infinitiv.",
      ],
    },
    connectors: {
      sections: [
        {
          heading: "Glagol na kraj: obwohl, damit, nachdem, bevor",
          body: [
            "Ove riječi počinju zavisnu rečenicu, kao weil: glagol ide na kraj.",
            "**obwohl** = iako, **damit** = da bi, **bevor** = prije nego, **nachdem** = nakon što, **während** = dok.",
          ],
          examples: ["Idem na posao iako sam umoran.", "Prije nego odete, molim vas potpišite ovdje."],
        },
        {
          heading: "Glagol na 2. mjestu: deshalb, trotzdem, dann, sonst",
          body: [
            "Ovo su prilozi. Zauzimaju **1. mjesto**, pa **glagol dolazi odmah poslije**, zatim subjekat.",
            "**deshalb / deswegen** = zato, **trotzdem** = ipak, **sonst** = inače.",
          ],
          examples: [
            "Bolestan sam, zato ostajem kod kuće.",
            "Umoran sam. Ipak idem na posao.",
            "Požuri, inače ćemo propustiti autobus.",
          ],
          tip: "weil → razlog, glagol na kraju. deshalb → posljedica, glagol odmah poslije. Ista ideja, drugi red riječi.",
        },
      ],
      explanations: [
        "obwohl šalje glagol na kraj.",
        "deshalb zauzima 1. mjesto, pa slijedi glagol: kam ich.",
        "trotzdem = ipak, a poslije njega glagol: Trotzdem gehen wir…",
        "bevor = prije nego; glagol na kraju: bevor Sie … berühren.",
        "sonst = inače; glagol slijedi odmah: sonst wirst du nass.",
      ],
    },
    "verbs-prepositions": {
      sections: [
        {
          heading: "Stalni parovi",
          body: ["Prijedlog je stalan i određuje padež. Učite glagol + prijedlog + padež zajedno."],
        },
        {
          heading: "Riječi s da- i wo-",
          body: [
            "Za stvari zamijenite prijedlog + to sa **da + prijedlog**; za pitanja koristite **wo + prijedlog**. Ispred samoglasnika dodajte **r**: dar**auf**, wor**auf**.",
            "Za ljude zadržite prijedlog i koristite zamjenicu: Auf **wen** wartest du? Ich warte auf **ihn**.",
          ],
          examples: ["Šta čekate? – Čekam to.", "Ja ću se pobrinuti za to."],
          tip: "Ich kümmere mich darum je jedna od najkorisnijih rečenica na poslu: Ja ću se pobrinuti za to.",
        },
      ],
      explanations: [
        "warten auf + Akkusativ.",
        "sich kümmern um + Akkusativ.",
        "Angst haben vor + Dativ.",
        "denken an → upitna riječ woran.",
        "Za stvar: da(r) + prijedlog: darauf.",
      ],
    },
    genitive: {
      sections: [
        {
          heading: "Oblici",
          body: [
            "Imenice muškog i srednjeg roda dobijaju **-s** ili **-es**: des Arzt**es**, des Kind**es**, des Plan**s**. Neke imenice muškog roda umjesto toga dobijaju -n: des Patient**en**, des Kolleg**en**.",
          ],
        },
        {
          heading: "Pripadanje i prijedlozi",
          body: [
            "U govoru Nijemci često umjesto toga koriste **von + Dativ**: die Akte **vom** Patienten. U pisanju koristite genitiv.",
            "Prijedlozi s genitivom: **wegen** (zbog), **während** (tokom), **trotz** (uprkos), **innerhalb / außerhalb** (unutar / izvan).",
          ],
          examples: [
            "Pacijentov karton je u kancelariji.",
            "Zbog štrajka nema autobusa.",
            "Tokom smjene ne smijete telefonirati.",
          ],
          tip: "Imena samo dobijaju -s, bez apostrofa: Annas Dienstplan, Peters Auto.",
        },
      ],
      explanations: [
        "Genitiv ženskog roda: der Chefin.",
        "wegen = zbog.",
        "Patient dobija -en u svim padežima osim nominativa: des Patienten.",
        "während = tokom.",
        "Imena dobijaju -s bez apostrofa: Annas Termin.",
      ],
    },
    futur: {
      sections: [
        {
          heading: "Prezent s riječju za vrijeme",
          body: [
            "S izrazom za vrijeme prezent je obično dovoljan: Ich **arbeite morgen**. Nächste Woche **fange** ich **an**.",
          ],
        },
        {
          heading: "werden + infinitiv",
          body: [
            "Koristite **werden** (konjugiran) + **infinitiv na kraju** za obećanja, predviđanja i kad vrijeme nije jasno.",
          ],
          examples: ["Doktorica će odmah doći.", "Ja ću se pobrinuti za to."],
          tip: "Ich will = želim (a ne engleski I will). I will = Ich werde.",
        },
      ],
      explanations: [
        "Budućnost / obećanje: ich werde.",
        "du-oblik od werden: du wirst.",
        "werden + infinitiv na kraju: anrufen.",
        "wollen = htjeti. Budućnost se gradi s werden.",
        "S riječju za vrijeme prezent je dovoljan: Morgen habe ich Spätdienst.",
      ],
    },
  },
};
