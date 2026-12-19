import type { GrammarTranslation } from "@/lib/public/grammar-translate";

/**
 * Turkish explanations for grammar topics, for learners from Türkiye.
 *
 * Each entry follows its English topic one to one: the same number of sections,
 * of examples in each section (Turkish replaces the English translation) and of
 * quiz explanations. German words, examples and grammar terms stay in German.
 */
export const GRAMMAR_TR: Record<string, GrammarTranslation> = {
  "der-die-das": {
    sections: [
      {
        heading: "Her ismin bir cinsiyeti vardır",
        body: [
          "Almancada her isim **eril** (maskulin), **dişil** (feminin) ya da **nötr**dür. Artikel hangisi olduğunu gösterir: eril için **der**, dişil için **die**, nötr için **das**.",
          "Cinsiyet kelimeye aittir, nesneye değil. Masa erildir (der Tisch), şırınga dişildir (die Spritze), yatak nötrdür (das Bett). Çoğulda artikel her zaman **die**'dir.",
        ],
      },
      {
        heading: "Cinsiyeti gösteren ekler",
        body: ["Her cinsiyeti tahmin edemezsiniz, ama birçok ek bir kurala uyar. Önce bunları öğrenmeye değer."],
      },
      {
        heading: "Birleşik kelimeler: son kelime karar verir",
        body: ["Almanca kelimeleri birleştirir. Bütün kelimenin cinsiyetini **son** kelime belirler."],
        examples: ["hastane", "tansiyon (kan basıncı)", "iş kıyafeti", "ölçüm cihazı"],
        tip: 'Yeni bir ismi her zaman artikeliyle birlikte, tek parça olarak öğrenin: "Spritze" değil, "die Spritze".',
      },
    ],
    explanations: [
      "Spritze (şırınga) dişildir: die Spritze.",
      "Son kelime karar verir: das Haus, bu yüzden das Krankenhaus.",
      "-ung ile biten isimler dişildir: die Lagerung.",
      "-ment ile biten isimlerin çoğu nötrdür: das Medikament.",
      "Çoğulda artikel her zaman die'dir: die Betten.",
    ],
  },

  akkusativ: {
    sections: [
      {
        heading: "Akkusativ nedir?",
        body: [
          "Akkusativ **doğrudan nesneyi** gösterir: eylemin yapıldığı şeyi ya da kişiyi. Bulmak için **Wen?** (kimi?) ya da **Was?** (neyi?) diye sorun.",
          '"Ich messe den Blutdruck" (Tansiyonu ölçüyorum) cümlesinde şunu sorun: Neyi ölçüyorum? Tansiyonu. Yani **den Blutdruck** Akkusativ\'dedir.',
        ],
      },
      {
        heading: "Sadece eril değişir",
        body: [
          "İyi haber: dişil, nötr ve çoğul, Nominativ'deki ile tamamen aynıdır. Sadece **eril** artikel değişir: **der → den** ve **ein → einen**. Aynısı kein → keinen ve mein → meinen için de geçerlidir.",
        ],
        examples: [
          "Tansiyonu ölçüyorum.",
          "Hastanın bir tekerlekli sandalyeye ihtiyacı var.",
          "Elektrikçi devreyi kontrol ediyor.",
          "Aşçı soğanı doğruyor. (dişil: değişmez)",
          "Yarabandını getiriyorum. (nötr: değişmez)",
        ],
      },
      {
        heading: "Akkusativ alan fiiller",
        body: [
          "Nesnesi olan fiillerin çoğu Akkusativ kullanır. İşte sık kullanılanlar: **haben, brauchen, holen, nehmen, sehen, prüfen, messen, bestellen, reparieren** ve **es gibt**.",
        ],
        examples: ["4 numaralı odada bir acil durum var.", "Cuma için balığı sipariş ediyoruz."],
      },
      {
        heading: "Akkusativ alan edatlar",
        body: [
          "Bu beş edattan sonra her zaman Akkusativ kullanılır: **durch** (içinden), **für** (için), **gegen** (karşı), **ohne** (olmadan), **um** (etrafında, saatte).",
        ],
        examples: ["Kahve şef için.", "Lütfen soldaki kapıdan geçin.", "Asla bareti olmadan çalışmayın."],
      },
      {
        heading: "Akkusativ'de zamirler",
        body: ["Zamirler de değişir. Bunlar her konuşmada karşınıza çıkar."],
        tip: '"Wen oder was?" diye sorun. Cevap eril bir kelimeyse, artikel den ya da einen olur.',
      },
    ],
    explanations: [
      "brauchen Akkusativ alır ve der Hammer erildir: den Hammer.",
      "haben Akkusativ alır ve der Termin erildir: einen Termin.",
      "die Decke dişildir. Dişil, Akkusativ'de değişmez: die Decke.",
      "für her zaman Akkusativ alır: für den Chef.",
      "zurückrufen bir Akkusativ nesnesi alır. ich'in Akkusativ hâli mich'tir.",
    ],
  },

  dativ: {
    sections: [
      {
        heading: "Dativ nedir?",
        body: [
          "Dativ genellikle bir şeyi **alan kişiyi** ya da eylemin kimin için yapıldığını gösterir: dolaylı nesne. Bulmak için **Wem?** (kime?) diye sorun.",
          "\"Ich gebe dem Patienten die Tablette\" (Hastaya tableti veriyorum) cümlesinde şunu sorun: Kime veriyorum? Hastaya. Yani **dem Patienten** Dativ'dedir, **die Tablette** (neyi?) ise Akkusativ'dedir.",
        ],
      },
      {
        heading: "Dativ ekleri",
        body: [
          "Dativ'de her cinsiyet değişir. Eril ve nötr **dem / einem**, dişil **der / einer**, çoğul ise **den** olur. Çoğulda isim -n ya da -s ile bitmiyorsa sonuna bir **-n** de eklenir.",
        ],
        examples: [
          "Hastaya tableti veriyorum.",
          "Bakıcı kadın, kadın sakine yardım ediyor.",
          "Stajyere mutfağı gösteriyorum.",
          "Çocuklara yemeği getiriyoruz. (çoğul: Kinder → Kindern)",
        ],
        tip: "Kişi bildiren bazı eril isimler Dativ ve Akkusativ'de -en alır: der Patient → dem Patienten, der Kollege → dem Kollegen.",
      },
      {
        heading: "Dativ alan fiiller",
        body: [
          "Bazı sık kullanılan fiiller, tek nesneleri olsa bile her zaman Dativ alır: **helfen, danken, antworten, gehören, gefallen, passen, schmecken** ve **wehtun**.",
        ],
        examples: ["Alet ustaya ait.", "Yemeği beğendiniz mi?", "Neresi ağrıyor?"],
      },
      {
        heading: "Dativ alan edatlar",
        body: [
          "Bu edatlardan sonra her zaman Dativ kullanılır: **aus, bei, mit, nach, seit, von, zu**. Bazıları artikelle sık sık birleşir: bei dem → **beim**, von dem → **vom**, zu dem → **zum**, zu der → **zur**.",
        ],
        examples: [
          "İşe otobüsle gidiyorum.",
          "Bir yıldır Münih'te bir firmada çalışıyorum.",
          "Vardiyadan sonra eve gidiyorum.",
          "Elektrikçi bir ölçüm cihazıyla çalışıyor.",
        ],
      },
      {
        heading: "Dativ'de zamirler",
        body: ["İş yerinde en çok duyacağınız biçimler bunlardır, özellikle mir ve Ihnen."],
        tip: 'Kişi için "Wem?" diye sorun. Şey için "Wen oder was?" diye sorun: o Akkusativ\'dir.',
      },
    ],
    explanations: [
      "helfen Dativ alır ve die Kollegin dişildir: der Kollegin.",
      "mit her zaman Dativ alır ve der Schraubenzieher erildir: dem Schraubenzieher.",
      "helfen Dativ alır. ich'in Dativ hâli mir'dir.",
      "Yarabandını kim alıyor? Çocuk (Wem?). das Kind nötrdür: dem Kind.",
      "nach her zaman Dativ alır ve die Arbeit dişildir: der Arbeit.",
    ],
  },

  "two-way-prepositions": {
    sections: [
      {
        heading: "İki yönlü dokuz edat",
        body: [
          "**in, an, auf, über, unter, vor, hinter, neben, zwischen** iki farklı hâl alabilir.",
          "**wohin?** (nereye? hareket) diye soruyorsanız → **Akkusativ**. **wo?** (nerede? konum) diye soruyorsanız → **Dativ**.",
        ],
      },
      {
        heading: "Fiil çiftleri yardımcı olur",
        body: [
          "Hareket fiilleri (Akkusativ): **legen, stellen, setzen, hängen** (koymak). Konum fiilleri (Dativ): **liegen, stehen, sitzen, hängen** (bir yerde olmak).",
          "Kısa biçimler: in dem → **im**, an dem → **am**, in das → **ins**, an das → **ans**.",
        ],
        examples: ["Şişeyi masanın üstüne koyun.", "Şişe masanın üstünde duruyor."],
        tip: "Bir hedefe doğru hareket = Akkusativ. Bir yerde bulunmak ya da o yerin içinde dolaşmak = Dativ.",
      },
    ],
    explanations: [
      "legen = hareket (wohin?), yani Akkusativ: in den Schrank.",
      "liegen = konum (wo?), yani Dativ: in dem (im) Schrank.",
      "Nerede çalışıyorum? Dativ, dişil: auf der Station.",
      "Nereye? Akkusativ, dişil: in die Kantine.",
      "Konum: Dativ, dişil: an der Wand.",
    ],
  },

  "modal-verbs": {
    sections: [
      {
        heading: "Modal fiillerin anlamı",
        body: [
          "Modal fiiller başka bir fiile anlam katar: yetenek, gereklilik, izin ya da istek. İş yerinde bunları gün boyu duyarsınız.",
        ],
      },
      {
        heading: "Biçimler",
        body: [
          "Modal fiiller tekilde düzensizdir. **ich** ve **er/sie/es** aynı biçimi kullanır, sonunda -t yoktur. **wir**, **sie** (onlar) ve **Sie** (resmî siz) mastar hâlini kullanır.",
        ],
      },
      {
        heading: "İkinci fiil sona gider",
        body: ["Modal fiil 2. pozisyondadır. Diğer fiil mastar hâlinde kalır ve cümlenin **sonuna** gider."],
        examples: [
          "Bugün hiçbir şey yemenize izin yok.",
          "Maalesef yarın gelemiyorum.",
          "Önce makineyi kapatmamız gerekiyor.",
          "Bana yardım edebilir misiniz, lütfen?",
        ],
      },
      {
        heading: "müssen nicht mi, nicht dürfen mi?",
        body: [
          'Dikkat, bu güvenlik için önemli. **nicht müssen** "zorunda değilsiniz" demektir: gerekli değil. **nicht dürfen** "yapmamalısınız" demektir: yasak.',
        ],
        examples: [
          "Beklemek zorunda değilsiniz.",
          "Burada sigara içmeniz yasak.",
          "Kablo gerilim altındayken ona dokunmak yasaktır.",
        ],
        tip: 'Türkçedeki "yasak / -mamalı" Almancada "nicht dürfen"dir, "nicht müssen" değil.',
      },
    ],
    explanations: [
      "Yemek yemesine izin yok: nicht dürfen (burada: darf nichts).",
      "Hasta olduğum için gelemiyorum: können.",
      "müssen'in du biçimi musst'tur.",
      "kann 2. pozisyonda, ikinci fiil sprechen ise sona gider.",
      'Yasak olduğu için nicht dürfen kullanılır. "Sie müssen nicht rauchen" "sigara içmek zorunda değilsiniz" anlamına gelirdi.',
    ],
  },

  perfekt: {
    sections: [
      {
        heading: "Perfekt nedir?",
        body: [
          "Almanlar geçmişten **konuşurken** çoğunlukla Perfekt kullanır. İki parçası vardır: 2. pozisyonda **haben** ya da **sein**, sonda da **Partizip II**.",
          "İş yerinde buna her gün ihtiyacınız olur, örneğin vardiya devrinde: ne oldu, ne yaptınız, hasta ya da müşteri ne dedi.",
        ],
        examples: ["Pansumanı değiştirdim.", "Bay Weber iyi uyudu.", "Hasta bu gece düştü."],
      },
      {
        heading: "Partizip II nasıl yapılır",
        body: [
          "Düzenli fiiller **ge- … -t** alır. Sık kullanılan birçok düzensiz fiil **ge- … -en** alır, çoğu zaman ünlü de değişir, bu yüzden fiille birlikte öğrenin. Ayrılabilen fiillerde **ge** ortaya girer. **-ieren** ile biten fiiller ve **be-, ver-, er-** ile başlayan fiiller hiç ge- almaz.",
        ],
      },
      {
        heading: "haben mi, sein mi?",
        body: [
          "Fiillerin çoğu **haben** kullanır. **Bir yerden başka bir yere hareket** (gehen, kommen, fahren, fallen) ve **durum değişikliği** (aufstehen, aufwachen, einschlafen, sterben) bildiren fiillerle **sein** kullanılır. **sein**, **bleiben** ve **passieren** de sein alır.",
        ],
        examples: ["Otobüsle geldim.", "Ne oldu?", "Kadın sakin saat 3'te uyandı.", "Elektrikçi lambayı tamir etti."],
        tip: "Şunu sorun: biri ya da bir şey A'dan B'ye mi hareket etti, ya da durumu mu değişti? O zaman sein kullanın. Aksi hâlde haben.",
      },
      {
        heading: "Perfekt ile bir vardiya devri",
        body: ["Vardiya sonundaki kısa bir rapor böyle duyulur."],
        examples: [
          "Bay Weber iyi uyudu. Kahvaltısını yedi.",
          "Saat 10'da tuvalete tek başına gitti.",
          "Tansiyonu ölçtüm ve değerleri kaydettim.",
        ],
      },
    ],
    explanations: [
      "wechseln haben alır ve ich biçimi habe'dir.",
      "stürzen (düşmek) bir harekettir, bu yüzden sein alır: ist gestürzt.",
      "-ieren ile biten fiiller ge- almaz: repariert.",
      "anrufen ayrılabilen bir fiildir, bu yüzden ge ortaya girer: angerufen.",
      "arbeiten düzenlidir: ge- + arbeit + -et = gearbeitet.",
    ],
  },
};
