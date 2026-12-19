import type { GrammarTranslation } from "@/lib/public/grammar-translate";

/** A1 topics in Malayalam, Turkish and Bosnian/Croatian/Serbian. German parts stay German. */
export const A1_I18N: Record<"ml" | "tr" | "bs", Record<string, GrammarTranslation>> = {
  ml: {
    "word-order": {
      sections: [
        {
          heading: "Verb എപ്പോഴും രണ്ടാം സ്ഥാനത്ത്",
          body: [
            "ഒരു സാധാരണ ജർമ്മൻ വാക്യത്തിൽ conjugate ചെയ്ത verb എപ്പോഴും **രണ്ടാമത്തെ ഭാഗം** ആയിരിക്കും. ആദ്യ ഭാഗം subject, സമയം, സ്ഥലം എന്നിവയിൽ ഏതുമാകാം. മറ്റെന്തെങ്കിലും ആദ്യം വന്നാൽ subject **verb-ന് ശേഷം** പോകും.",
          ],
          tip: 'ഒരു ഭാഗത്തിൽ ഒന്നിലധികം വാക്കുകൾ ഉണ്ടാകാം: "Im Krankenhaus", "Um 6 Uhr" എന്നിവ ഓരോന്നും ഒരു ഭാഗമാണ്.',
        },
        {
          heading: "രണ്ട് ഭാഗമുള്ള verbs: രണ്ടാം ഭാഗം അവസാനത്തേക്ക്",
          body: [
            "ചില verbs രണ്ട് ഭാഗങ്ങളായി വരും. ആദ്യ ഭാഗം രണ്ടാം സ്ഥാനത്ത് നിൽക്കും, രണ്ടാം ഭാഗം **ഏറ്റവും അവസാനം** പോകും. Modal verbs, Perfekt, separable verbs എന്നിവയിൽ ഇങ്ങനെ സംഭവിക്കും.",
          ],
          examples: [
            "ഇന്ന് എനിക്ക് കൂടുതൽ സമയം ജോലി ചെയ്യണം. (modal verb)",
            "രോഗി നന്നായി ഉറങ്ങി. (Perfekt)",
            "ഷിഫ്റ്റ് 6 മണിക്ക് തുടങ്ങും. (anfangen)",
            "ഇലക്ട്രീഷ്യൻ കറൻ്റ് ഓഫ് ചെയ്യുന്നു. (ausschalten)",
          ],
        },
        {
          heading: "ചോദ്യങ്ങൾ",
          body: [
            "ചോദ്യവാക്ക് (wer, was, wann, wo, wie, warum…) ഉണ്ടെങ്കിൽ അത് ആദ്യം വരും, verb അപ്പോഴും രണ്ടാമത്.",
            "അതെ/അല്ല ചോദ്യത്തിൽ **verb ആദ്യം** വരും.",
          ],
          examples: [
            "നിങ്ങളുടെ ഷിഫ്റ്റ് എപ്പോഴാണ് തുടങ്ങുന്നത്?",
            "ടൂൾ എവിടെയാണ്?",
            "നിങ്ങൾക്ക് വേദനയുണ്ടോ?",
            "എന്നെ ഒന്ന് സഹായിക്കാമോ?",
          ],
        },
        {
          heading: "സമയം, രീതി, സ്ഥലം",
          body: ["ഒരു വാക്യത്തിൽ പല വിവരങ്ങൾ ഉണ്ടെങ്കിൽ നല്ല ക്രമം: **എപ്പോൾ**, പിന്നെ **എങ്ങനെ**, പിന്നെ **എവിടെ**."],
          examples: ["നാളെ ഞാൻ ബസിൽ ജോലിക്ക് പോകും.", "സപ്ലയർ നാളെ രാവിലെ ലോറിയിൽ റെസ്റ്റോറൻ്റിലേക്ക് വരും."],
          tip: "ഭാഗങ്ങൾ എണ്ണുക: verb കണ്ടുപിടിച്ച് അത് രണ്ടാമത്തെ ഭാഗമാണോ എന്ന് നോക്കുക. ഈ ഒരു നിയമം മിക്ക word order തെറ്റുകളും ശരിയാക്കും.",
        },
      ],
      explanations: [
        "Heute ആദ്യ ഭാഗമാണ്, അതുകൊണ്ട് verb (arbeite) രണ്ടാമതും ich അതിന് ശേഷവും വരും.",
        "Modal verb muss രണ്ടാം സ്ഥാനത്ത്, രണ്ടാമത്തെ verb (wechseln) അവസാനം.",
        "അതെ/അല്ല ചോദ്യത്തിൽ verb ആദ്യം: Haben Sie Schmerzen?",
        "anfangen ഒരു separable verb ആണ്: fängt രണ്ടാം സ്ഥാനത്ത്, an അവസാനം.",
        "Gestern ആദ്യം, hat രണ്ടാമത്, Partizip gekocht അവസാനം.",
      ],
    },
    "present-tense": {
      sections: [
        {
          heading: "Regular verbs: stem + ending",
          body: [
            "Infinitive (arbeiten, wohnen, machen) എടുത്ത് **-en** മാറ്റിയാൽ stem കിട്ടും. പിന്നെ ആളിന് അനുസരിച്ചുള്ള ending ചേർക്കുക.",
            "Stem **-t** അല്ലെങ്കിൽ **-d**-ൽ അവസാനിച്ചാൽ (arbeiten, finden), -st, -t എന്നിവയ്ക്ക് മുമ്പ് ഒരു **e** കൂടി ചേർക്കുക: du arbeit**e**st, er arbeit**e**t.",
          ],
        },
        {
          heading: "sein, haben എന്നിവ irregular ആണ്",
          body: ["മിക്കവാറും എല്ലാ വാക്യത്തിലും ഈ രണ്ട് verbs വേണം. ഇവ മനഃപാഠമാക്കൂ."],
          examples: ["ഞാൻ ഒരു നഴ്സാണ്.", "ഇന്ന് അവൾക്ക് ഏർലി ഷിഫ്റ്റ് ആണ്."],
        },
        {
          heading: "Vowel മാറുന്ന verbs",
          body: [
            "സാധാരണ ഉപയോഗിക്കുന്ന ചില verbs-ൻ്റെ vowel മാറും, പക്ഷേ **du**, **er/sie/es** എന്നിവയിൽ മാത്രം. Endings മാറില്ല.",
          ],
          tip: "Infinitive-നൊപ്പം er-form കൂടി പഠിക്കൂ: helfen, er hilft. ഡിക്ഷണറികളിലും ഇത് കൊടുത്തിട്ടുണ്ടാകും.",
        },
      ],
      explanations: [
        "wir-നൊപ്പം ending -en ആണ്: wir arbeiten.",
        "sprechen-ൽ du-നൊപ്പം e → i ആയി മാറും: du sprichst.",
        "ich-നൊപ്പം sein: ich bin.",
        "er-നൊപ്പം haben: er hat.",
        "fahren-ൽ er/sie/es-നൊപ്പം a → ä ആയി മാറും: sie fährt.",
      ],
    },
    negation: {
      sections: [
        {
          heading: "kein: definite article ഇല്ലാത്ത nouns-ന്",
          body: [
            "**kein** എന്നത് **ein**-ന് പകരമോ article ഇല്ലാത്തിടത്തോ വരും. ein-ൻ്റെ അതേ endings ആണ് (kein, keine, keinen…).",
          ],
          examples: ["എനിക്ക് കാറില്ല.", "ഞങ്ങൾക്ക് സമയമില്ല.", "രോഗിക്ക് വിശപ്പില്ല."],
        },
        {
          heading: "nicht: മറ്റെല്ലാറ്റിനും",
          body: [
            "Verbs, adjectives, പേരുകൾ, der, die, das അല്ലെങ്കിൽ mein, dein ഉള്ള nouns എന്നിവയ്ക്ക് **nicht** ഉപയോഗിക്കുക.",
            "**nicht** സാധാരണ വാക്യത്തിൻ്റെ അവസാനം വരും, പക്ഷേ adjectives, സ്ഥലങ്ങൾ, verb-ൻ്റെ രണ്ടാം ഭാഗം എന്നിവയ്ക്ക് **മുമ്പ്** വരും.",
          ],
          examples: [
            "ഇന്ന് ഞാൻ ജോലി ചെയ്യുന്നില്ല.",
            "വെള്ളത്തിന് ചൂടില്ല.",
            "അവൾ ബെർലിനിൽ അല്ല താമസിക്കുന്നത്.",
            "ഇന്ന് എനിക്ക് വരാൻ പറ്റില്ല.",
            "അത് എൻ്റെ താക്കോൽ അല്ല.",
          ],
          tip: "എളുപ്പ ടെസ്റ്റ്: noun-ന് മുമ്പ് ein പറയാമോ, അല്ലെങ്കിൽ ഒന്നും വേണ്ടേ? എങ്കിൽ kein. അല്ലെങ്കിൽ nicht.",
        },
      ],
      explanations: [
        "Zeit-ന് article ഇല്ല, അത് feminine ആണ്, അതുകൊണ്ട് keine Zeit.",
        "Verb-നെയാണ് negate ചെയ്യുന്നത്, അതുകൊണ്ട് nicht.",
        "mein, dein… ഉള്ളപ്പോൾ nicht ഉപയോഗിക്കുക.",
        "brauchen Akkusativ എടുക്കും; der Arzt → keinen Arzt.",
        "nicht അവസാനത്തെ infinitive-ന് മുമ്പ് വരും: heute nicht kommen.",
      ],
    },
    "separable-verbs": {
      sections: [
        {
          heading: "Prefix അവസാനത്തേക്ക് പോകും",
          body: [
            "പല verbs-നും **an-, auf-, aus-, ein-, mit-, zu-, ab-** പോലുള്ള prefix ഉണ്ട്. സാധാരണ വാക്യത്തിൽ verb രണ്ടാം സ്ഥാനത്തും **prefix അവസാനവും** പോകും.",
          ],
        },
        {
          heading: "Modal verb ഉണ്ടെങ്കിൽ ഒരുമിച്ച് നിൽക്കും",
          body: [
            "Modal verb (können, müssen…) ഉണ്ടെങ്കിൽ separable verb അവസാനം ഒറ്റ കഷണമായി നിൽക്കും.",
            "Perfekt-ൽ **ge** നടുവിൽ വരും: an**ge**rufen, auf**ge**standen.",
          ],
          examples: ["എനിക്ക് ഡോക്ടറെ വിളിക്കണം.", "ഞാൻ ഡോക്ടറെ വിളിച്ചു."],
          tip: "Prefix-നാണ് stress: ANrufen, AUFstehen. Verb separable ആണെന്ന് കേട്ട് മനസ്സിലാക്കാൻ ഇത് സഹായിക്കും.",
        },
      ],
      explanations: [
        "Verb രണ്ടാം സ്ഥാനത്ത്, prefix auf അവസാനം.",
        "Modal verb ഉള്ളപ്പോൾ separable verb അവസാനം ഒരുമിച്ച് നിൽക്കും.",
        "anfangen: fängt (a → ä) രണ്ടാം സ്ഥാനത്ത്, an അവസാനം.",
        "Perfekt-ൽ prefix-നും stem-നും ഇടയിൽ ge വരും: eingekauft.",
        "mit- separable ആണ്: Ich komme mit. be-, ver- ഒരിക്കലും വേർപിരിയില്ല.",
      ],
    },
    possessives: {
      sections: [
        {
          heading: "ഇത് ആരുടേതാണ്?",
          body: [
            "Possessive article ഉടമയെ കാണിക്കുന്നു. **sein** = അവൻ്റെ (അല്ലെങ്കിൽ അതിൻ്റെ), **ihr** = അവളുടെ അല്ലെങ്കിൽ അവരുടെ, **Ihr** (വലിയ I) = നിങ്ങളുടെ, ഔപചാരികം.",
          ],
        },
        {
          heading: "Ending noun-നെ അനുസരിക്കും",
          body: [
            "Ending ഉടമയെയല്ല, **noun**-നെയാണ് ആശ്രയിക്കുന്നത്. **ein / kein**-ൻ്റെ അതേ ending ആണ്. Plural-ൽ **-e** ചേർക്കുക.",
          ],
          examples: ["നിങ്ങളുടെ ഇൻഷുറൻസ് കാർഡ് കയ്യിലുണ്ടോ?", "ഞാൻ എൻ്റെ താക്കോൽ തിരയുകയാണ്."],
          tip: "ഔപചാരിക സാഹചര്യങ്ങളിൽ (രോഗികൾ, ഓഫീസുകൾ) എപ്പോഴും വലിയ I ഉള്ള Ihr ഉപയോഗിക്കുക: Ihr Name, Ihre Adresse.",
        },
      ],
      explanations: [
        "അവളുടെ = ihr; Mann masculine nominative ആണ്, അതുകൊണ്ട് ihr Mann.",
        "ഔപചാരിക 'നിങ്ങളുടെ' = Ihr; Nummer feminine ആണ്: Ihre.",
        "der Ausweis, Akkusativ masculine: meinen Ausweis.",
        "Plural-ൽ -e വരും: unsere Kinder.",
        "അവൻ്റെ = sein; das Handy neuter ആണ്, ending ഇല്ല: sein Handy.",
      ],
    },
    imperative: {
      sections: [
        {
          heading: "മൂന്ന് രൂപങ്ങൾ",
          body: [
            "Verb **ആദ്യം** വരും. **Sie**-ക്ക് pronoun നിലനിർത്തുക. **du**-വിന് -st-ഉം pronoun-ഉം കളയുക. **ihr**-ന് pronoun മാത്രം കളയുക.",
          ],
        },
        {
          heading: "പ്രത്യേക കേസുകൾ",
          body: [
            "e → i മാറുന്ന verbs-ൽ du-form-ലും ആ മാറ്റം ഉണ്ടാകും: **nimm**, **hilf**, **lies**. പക്ഷേ a → ä ഉണ്ടാകില്ല: **fahr**, **schlaf**.",
            "**sein** irregular ആണ്: **Sei** ruhig! **Seid** pünktlich! **Seien Sie** vorsichtig!",
            "Separable verbs: prefix അവസാനം പോകും: **Rufen Sie** mich bitte **an**.",
          ],
          examples: ["ഭക്ഷണത്തിന് ശേഷം ഗുളിക കഴിക്കൂ.", "ആഴത്തിൽ ശ്വാസം എടുക്കൂ.", "ദയവായി എന്നെ സഹായിക്കൂ!"],
          tip: "രോഗികളോടും കസ്റ്റമർമാരോടും bitte ചേർത്ത് Sie-form ഉപയോഗിക്കൂ. അത് സൗഹൃദപരമായി തോന്നും, ആജ്ഞയായി തോന്നില്ല.",
        },
      ],
      explanations: [
        "ഔപചാരിക imperative: verb ആദ്യം, പിന്നെ Sie: Nehmen Sie bitte Platz.",
        "helfen-ൽ e → i ഉണ്ട്, du-imperative-ലും അത് നിൽക്കും: Hilf!",
        "sein, ihr-form: Seid pünktlich!",
        "Separable verb: Rufen Sie mich morgen an.",
        "Imperative-ൽ a → ä ഉണ്ടാകില്ല: Fahr langsam!",
      ],
    },
  },

  tr: {
    "word-order": {
      sections: [
        {
          heading: "Fiil her zaman 2. sıradadır",
          body: [
            "Normal bir Almanca cümlede çekimli fiil her zaman **ikinci öğe**dir. Birinci öğe özne, bir zaman ya da bir yer olabilir. Başka bir şey başa gelirse özne **fiilin arkasına** geçer.",
          ],
          tip: 'Bir öğe birden fazla kelime olabilir: "Im Krankenhaus" ve "Um 6 Uhr" tek bir öğe sayılır.',
        },
        {
          heading: "İki parçalı fiiller: ikinci parça sona gider",
          body: [
            "Bazı fiiller iki parçadan oluşur. Birinci parça 2. sırada kalır, ikinci parça **en sona** gider. Bu, modal fiillerde, Perfekt'te ve ayrılabilen fiillerde olur.",
          ],
          examples: [
            "Bugün daha uzun çalışmam gerekiyor. (modal fiil)",
            "Hasta iyi uyudu. (Perfekt)",
            "Vardiya saat 6'da başlıyor. (anfangen)",
            "Elektrikçi elektriği kapatıyor. (ausschalten)",
          ],
        },
        {
          heading: "Sorular",
          body: [
            "Soru kelimesi (wer, was, wann, wo, wie, warum…) varsa soru kelimesi başa gelir, fiil yine ikinci sıradadır.",
            "Evet/hayır sorusunda **fiil başa gelir**.",
          ],
          examples: [
            "Vardiyanız ne zaman başlıyor?",
            "Alet nerede?",
            "Ağrınız var mı?",
            "Bana yardım edebilir misiniz?",
          ],
        },
        {
          heading: "Zaman, biçim, yer",
          body: [
            "Cümlede birkaç bilgi varsa iyi bir sıra şudur: **ne zaman**, sonra **nasıl**, sonra **nereye/nerede**.",
          ],
          examples: ["Yarın işe otobüsle gidiyorum.", "Tedarikçi yarın sabah kamyonla restorana geliyor."],
          tip: "Öğeleri sayın: fiili bulun ve ikinci öğe olup olmadığını kontrol edin. Bu tek kural kelime sırası hatalarının çoğunu düzeltir.",
        },
      ],
      explanations: [
        "Heute birinci öğe, bu yüzden fiil (arbeite) ikinci sırada, ich onun arkasında.",
        "Modal fiil muss 2. sırada, ikinci fiil (wechseln) sonda.",
        "Evet/hayır sorusunda fiil başa gelir: Haben Sie Schmerzen?",
        "anfangen ayrılabilen bir fiildir: fängt 2. sırada kalır, an sona gider.",
        "Gestern birinci, hat ikinci, Partizip gekocht sonda.",
      ],
    },
    "present-tense": {
      sections: [
        {
          heading: "Düzenli fiiller: kök + ek",
          body: [
            "Mastarı (arbeiten, wohnen, machen) alın, **-en**'i atın; kalan kısım köktür. Sonra kişiye uygun eki ekleyin.",
            "Kök **-t** ya da **-d** ile bitiyorsa (arbeiten, finden), -st ve -t'den önce bir **e** ekleyin: du arbeit**e**st, er arbeit**e**t.",
          ],
        },
        {
          heading: "sein ve haben düzensizdir",
          body: ["Bu iki fiile neredeyse her cümlede ihtiyacınız var. Ezberleyin."],
          examples: ["Ben hemşireyim.", "Bugün sabah vardiyası onda."],
        },
        {
          heading: "Ünlüsü değişen fiiller",
          body: [
            "Sık kullanılan bazı fiillerin ünlüsü değişir, ama sadece **du** ve **er/sie/es** ile. Ekler aynı kalır.",
          ],
          tip: "er-biçimini mastarla birlikte öğrenin: helfen, er hilft. Sözlükler de bunu verir.",
        },
      ],
      explanations: [
        "wir ile ek -en'dir: wir arbeiten.",
        "sprechen, du ile e → i olur: du sprichst.",
        "ich ile sein: ich bin.",
        "er ile haben: er hat.",
        "fahren, er/sie/es ile a → ä olur: sie fährt.",
      ],
    },
    negation: {
      sections: [
        {
          heading: "kein: belirli artikeli olmayan isimler için",
          body: [
            "**kein**, **ein**'in ya da hiç artikel olmamasının yerine geçer. ein ile aynı ekleri alır (kein, keine, keinen…).",
          ],
          examples: ["Arabam yok.", "Zamanımız yok.", "Hastanın karnı aç değil."],
        },
        {
          heading: "nicht: geri kalan her şey için",
          body: [
            "**nicht**'i fiillerle, sıfatlarla, isimlerle (özel adlar) ve der, die, das ya da mein, dein alan isimlerle kullanın.",
            "**nicht** genellikle cümlenin sonuna gelir, ama sıfatlardan, yerlerden ve fiilin ikinci parçasından **önce** gelir.",
          ],
          examples: [
            "Bugün çalışmıyorum.",
            "Su sıcak değil.",
            "O Berlin'de oturmuyor.",
            "Bugün gelemem.",
            "Bu benim anahtarım değil.",
          ],
          tip: "Kısa test: isimden önce ein diyebilir misiniz ya da hiçbir şey demeden mi kullanırsınız? O zaman kein. Değilse nicht.",
        },
      ],
      explanations: [
        "Zeit'in artikeli yok ve dişil, bu yüzden keine Zeit.",
        "Fiili olumsuz yapıyorsunuz, bu yüzden nicht.",
        "mein, dein… ile nicht kullanılır.",
        "brauchen Akkusativ alır; der Arzt → keinen Arzt.",
        "nicht sondaki mastardan önce gelir: heute nicht kommen.",
      ],
    },
    "separable-verbs": {
      sections: [
        {
          heading: "Ön ek sona gider",
          body: [
            "Birçok fiilin **an-, auf-, aus-, ein-, mit-, zu-, ab-** gibi bir ön eki vardır. Normal cümlede fiil 2. sıraya, **ön ek sona** gider.",
          ],
        },
        {
          heading: "Modal fiille birlikte ayrılmaz",
          body: [
            "Modal fiil (können, müssen…) varsa ayrılabilen fiil sonda tek parça kalır.",
            "Perfekt'te **ge** ortaya girer: an**ge**rufen, auf**ge**standen.",
          ],
          examples: ["Doktoru aramam gerekiyor.", "Doktoru aradım."],
          tip: "Vurgu ön ektedir: ANrufen, AUFstehen. Bu, bir fiilin ayrılabilen olduğunu duymanıza yardım eder.",
        },
      ],
      explanations: [
        "Fiil 2. sıraya, ön ek auf sona gider.",
        "Modal fiil varken ayrılabilen fiil sonda birlikte kalır.",
        "anfangen: fängt (a → ä) 2. sırada, an sonda.",
        "Perfekt'te ge ön ek ile kök arasına girer: eingekauft.",
        "mit- ayrılabilir: Ich komme mit. be- ve ver- asla ayrılmaz.",
      ],
    },
    possessives: {
      sections: [
        {
          heading: "Kime ait?",
          body: [
            "İyelik artikeli sahibini gösterir. **sein** = onun (erkek ya da nesne), **ihr** = onun (kadın) ya da onların, **Ihr** (büyük harfle) = sizin, resmî.",
          ],
        },
        {
          heading: "Ek ismi takip eder",
          body: ["Ek sahibine değil, **isme** bağlıdır. **ein / kein** ile aynı ektir. Çoğulda **-e** ekleyin."],
          examples: ["Sigorta kartınız yanınızda mı?", "Anahtarımı arıyorum."],
          tip: "Resmî durumlarda (hastalar, resmî daireler) her zaman büyük I ile Ihr kullanın: Ihr Name, Ihre Adresse.",
        },
      ],
      explanations: [
        "Onun (kadın) = ihr; Mann eril ve Nominativ, bu yüzden ihr Mann.",
        "Resmî 'sizin' = Ihr; Nummer dişil: Ihre.",
        "der Ausweis, eril Akkusativ: meinen Ausweis.",
        "Çoğul -e alır: unsere Kinder.",
        "Onun (erkek) = sein; das Handy nötr, ek yok: sein Handy.",
      ],
    },
    imperative: {
      sections: [
        {
          heading: "Üç biçim",
          body: [
            "Fiil **başa** gelir. **Sie** için zamiri koruyun. **du** için -st'yi ve zamiri atın. **ihr** için sadece zamiri atın.",
          ],
        },
        {
          heading: "Özel durumlar",
          body: [
            "e → i değişen fiiller du-biçiminde bu değişikliği korur: **nimm**, **hilf**, **lies**. Ama a → ä olmaz: **fahr**, **schlaf**.",
            "**sein** düzensizdir: **Sei** ruhig! **Seid** pünktlich! **Seien Sie** vorsichtig!",
            "Ayrılabilen fiiller: ön ek sona gider: **Rufen Sie** mich bitte **an**.",
          ],
          examples: ["Tableti yemekten sonra alın.", "Derin nefes alın.", "Lütfen bana yardım et!"],
          tip: "Hastalarla ve müşterilerle bitte ekleyin ve Sie-biçimini kullanın. Kibar duyulur, emir gibi değil.",
        },
      ],
      explanations: [
        "Resmî emir: önce fiil, sonra Sie: Nehmen Sie bitte Platz.",
        "helfen'de e → i var, du-emrinde de kalır: Hilf!",
        "sein, ihr-biçimi: Seid pünktlich!",
        "Ayrılabilen fiil: Rufen Sie mich morgen an.",
        "Emir kipinde a → ä olmaz: Fahr langsam!",
      ],
    },
  },

  bs: {
    "word-order": {
      sections: [
        {
          heading: "Glagol je uvijek na 2. mjestu",
          body: [
            "U običnoj njemačkoj rečenici konjugirani glagol je uvijek **drugi dio**. Prvi dio može biti subjekat, vrijeme ili mjesto. Ako nešto drugo dođe prvo, subjekat ide **iza glagola**.",
          ],
          tip: 'Jedan dio može imati više riječi: "Im Krankenhaus" i "Um 6 Uhr" računaju se kao jedan dio.',
        },
        {
          heading: "Glagoli od dva dijela: drugi dio ide na kraj",
          body: [
            "Neki glagoli dolaze u dva dijela. Prvi dio ostaje na 2. mjestu, a drugi ide **na sam kraj**. To se dešava s modalnim glagolima, Perfektom i razdvojivim glagolima.",
          ],
          examples: [
            "Danas moram raditi duže. (modalni glagol)",
            "Pacijent je dobro spavao. (Perfekt)",
            "Smjena počinje u 6. (anfangen)",
            "Električar isključuje struju. (ausschalten)",
          ],
        },
        {
          heading: "Pitanja",
          body: [
            "S upitnom riječi (wer, was, wann, wo, wie, warum…) upitna riječ ide prva, a glagol je i dalje drugi.",
            "U pitanju na koje se odgovara s da/ne **glagol ide prvi**.",
          ],
          examples: ["Kada počinje vaša smjena?", "Gdje je alat?", "Imate li bolove?", "Možete li mi pomoći?"],
        },
        {
          heading: "Vrijeme, način, mjesto",
          body: ["Kad rečenica ima više detalja, dobar redoslijed je: **kada**, pa **kako**, pa **gdje**."],
          examples: ["Sutra idem na posao autobusom.", "Dobavljač sutra ujutro dolazi kamionom u restoran."],
          tip: "Brojite dijelove: nađite glagol i provjerite je li drugi dio. Ovo jedno pravilo ispravlja većinu grešaka u redu riječi.",
        },
      ],
      explanations: [
        "Heute je prvi dio, pa glagol (arbeite) ide drugi, a ich iza njega.",
        "Modalni glagol muss je na 2. mjestu, a drugi glagol (wechseln) ide na kraj.",
        "U da/ne pitanju glagol ide prvi: Haben Sie Schmerzen?",
        "anfangen je razdvojiv glagol: fängt ostaje na 2. mjestu, an ide na kraj.",
        "Gestern je prvi, hat drugi, a Partizip gekocht ide na kraj.",
      ],
    },
    "present-tense": {
      sections: [
        {
          heading: "Pravilni glagoli: osnova + nastavak",
          body: [
            "Uzmite infinitiv (arbeiten, wohnen, machen), uklonite **-en** i dobijete osnovu. Zatim dodajte nastavak za lice.",
            "Ako se osnova završava na **-t** ili **-d** (arbeiten, finden), dodajte još jedno **e** prije -st i -t: du arbeit**e**st, er arbeit**e**t.",
          ],
        },
        {
          heading: "sein i haben su nepravilni",
          body: ["Ova dva glagola trebaju vam u skoro svakoj rečenici. Naučite ih napamet."],
          examples: ["Ja sam medicinska sestra.", "Ona danas ima jutarnju smjenu."],
        },
        {
          heading: "Glagoli koji mijenjaju samoglasnik",
          body: ["Neki česti glagoli mijenjaju samoglasnik, ali samo s **du** i **er/sie/es**. Nastavci ostaju isti."],
          tip: "Učite er-oblik zajedno s infinitivom: helfen, er hilft. Rječnici ga također navode.",
        },
      ],
      explanations: [
        "S wir nastavak je -en: wir arbeiten.",
        "sprechen mijenja e → i s du: du sprichst.",
        "sein s ich: ich bin.",
        "haben s er: er hat.",
        "fahren mijenja a → ä s er/sie/es: sie fährt.",
      ],
    },
    negation: {
      sections: [
        {
          heading: "kein: za imenice bez određenog člana",
          body: [
            "**kein** zamjenjuje **ein** ili imenicu bez člana. Ima iste nastavke kao ein (kein, keine, keinen…).",
          ],
          examples: ["Nemam auto.", "Nemamo vremena.", "Pacijent nije gladan."],
        },
        {
          heading: "nicht: za sve ostalo",
          body: [
            "Koristite **nicht** s glagolima, pridjevima, imenima i imenicama s der, die, das ili mein, dein.",
            "**nicht** obično ide na kraj rečenice, ali **ispred** pridjeva, mjesta i drugog dijela glagola.",
          ],
          examples: [
            "Danas ne radim.",
            "Voda nije topla.",
            "Ona ne živi u Berlinu.",
            "Danas ne mogu doći.",
            "To nije moj ključ.",
          ],
          tip: "Brzi test: možete li ispred imenice reći ein ili ništa? Onda kein. Inače nicht.",
        },
      ],
      explanations: [
        "Zeit nema člana i ženskog je roda, pa keine Zeit.",
        "Negirate glagol, pa koristite nicht.",
        "Uz mein, dein… koristite nicht.",
        "brauchen traži Akkusativ; der Arzt → keinen Arzt.",
        "nicht ide ispred infinitiva na kraju: heute nicht kommen.",
      ],
    },
    "separable-verbs": {
      sections: [
        {
          heading: "Prefiks ide na kraj",
          body: [
            "Mnogi glagoli imaju prefiks kao **an-, auf-, aus-, ein-, mit-, zu-, ab-**. U običnoj rečenici glagol ide na 2. mjesto, a **prefiks na kraj**.",
          ],
        },
        {
          heading: "S modalnim glagolom ostaje zajedno",
          body: [
            "Ako postoji modalni glagol (können, müssen…), razdvojivi glagol ostaje u jednom komadu na kraju.",
            "U Perfektu **ge** ide u sredinu: an**ge**rufen, auf**ge**standen.",
          ],
          examples: ["Moram nazvati doktoricu.", "Nazvao sam doktoricu."],
          tip: "Naglasak je na prefiksu: ANrufen, AUFstehen. To vam pomaže da čujete da je glagol razdvojiv.",
        },
      ],
      explanations: [
        "Glagol ide na 2. mjesto, prefiks auf na kraj.",
        "S modalnim glagolom razdvojivi glagol ostaje zajedno na kraju.",
        "anfangen: fängt (a → ä) na 2. mjestu, an na kraju.",
        "U Perfektu ge ide između prefiksa i osnove: eingekauft.",
        "mit- je razdvojiv: Ich komme mit. be- i ver- se nikad ne razdvajaju.",
      ],
    },
    possessives: {
      sections: [
        {
          heading: "Čije je to?",
          body: [
            "Posvojni član pokazuje vlasnika. **sein** = njegov, **ihr** = njen ili njihov, **Ihr** (velikim slovom) = vaš, formalno.",
          ],
        },
        {
          heading: "Nastavak prati imenicu",
          body: [
            "Nastavak zavisi od **imenice**, ne od vlasnika. To je isti nastavak kao kod **ein / kein**. U množini dodajte **-e**.",
          ],
          examples: ["Imate li kod sebe karticu zdravstvenog osiguranja?", "Tražim svoj ključ."],
          tip: "U formalnim situacijama (pacijenti, uredi) uvijek koristite Ihr s velikim I: Ihr Name, Ihre Adresse.",
        },
      ],
      explanations: [
        "Njen = ihr; Mann je muškog roda u nominativu, pa ihr Mann.",
        "Formalno 'vaš' = Ihr; Nummer je ženskog roda: Ihre.",
        "der Ausweis, Akkusativ muškog roda: meinen Ausweis.",
        "Množina dobija -e: unsere Kinder.",
        "Njegov = sein; das Handy je srednjeg roda, bez nastavka: sein Handy.",
      ],
    },
    imperative: {
      sections: [
        {
          heading: "Tri oblika",
          body: [
            "Glagol ide **prvi**. Za **Sie** zadržite zamjenicu. Za **du** izbacite -st i zamjenicu. Za **ihr** izbacite samo zamjenicu.",
          ],
        },
        {
          heading: "Posebni slučajevi",
          body: [
            "Glagoli s e → i zadržavaju promjenu u du-obliku: **nimm**, **hilf**, **lies**. Ali a → ä ne: **fahr**, **schlaf**.",
            "**sein** je nepravilan: **Sei** ruhig! **Seid** pünktlich! **Seien Sie** vorsichtig!",
            "Razdvojivi glagoli: prefiks ide na kraj: **Rufen Sie** mich bitte **an**.",
          ],
          examples: ["Uzmite tabletu poslije jela.", "Duboko udahnite.", "Pomozi mi, molim te!"],
          tip: "S pacijentima i mušterijama dodajte bitte i koristite Sie-oblik. Zvuči ljubazno, a ne naredbodavno.",
        },
      ],
      explanations: [
        "Formalni imperativ: prvo glagol, pa Sie: Nehmen Sie bitte Platz.",
        "helfen ima e → i, što ostaje u du-imperativu: Hilf!",
        "sein, ihr-oblik: Seid pünktlich!",
        "Razdvojivi glagol: Rufen Sie mich morgen an.",
        "U imperativu nema a → ä: Fahr langsam!",
      ],
    },
  },
};
