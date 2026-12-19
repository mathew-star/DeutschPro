import type { GrammarTranslation } from "@/lib/public/grammar-translate";

/**
 * Bosnian/Croatian/Serbian explanations for grammar topics, for learners from
 * Bosnia and Herzegovina, Croatia, Serbia and Montenegro. Written in the Latin
 * script with ijekavian forms, which readers of all three standards understand.
 *
 * Each entry follows its English topic one to one: the same number of sections,
 * of examples in each section (the translation replaces the English one) and of
 * quiz explanations. German words, examples and grammar terms stay in German.
 */
export const GRAMMAR_BS: Record<string, GrammarTranslation> = {
  "der-die-das": {
    sections: [
      {
        heading: "Svaka imenica ima rod",
        body: [
          "U njemačkom je svaka imenica **muškog**, **ženskog** ili **srednjeg** roda. Član pokazuje koji: **der** za muški, **die** za ženski i **das** za srednji rod.",
          "Rod pripada riječi, a ne stvari. Sto je muškog roda (der Tisch), špric je ženskog (die Spritze), a krevet srednjeg roda (das Bett). U množini je član uvijek **die**.",
        ],
      },
      {
        heading: "Nastavci koji otkrivaju rod",
        body: ["Ne možete pogoditi svaki rod, ali mnogi nastavci slijede pravilo. Njih se isplati naučiti prve."],
      },
      {
        heading: "Složenice: odlučuje zadnja riječ",
        body: ["Njemački spaja riječi. **Zadnja** riječ određuje rod cijele složenice."],
        examples: ["bolnica", "krvni pritisak", "radna odjeća", "mjerni uređaj"],
        tip: 'Novu imenicu uvijek učite zajedno s članom, kao jednu cjelinu: ne "Spritze", nego "die Spritze".',
      },
    ],
    explanations: [
      "Spritze (špric) je ženskog roda: die Spritze.",
      "Odlučuje zadnja riječ: das Haus, dakle das Krankenhaus.",
      "Imenice na -ung su ženskog roda: die Lagerung.",
      "Većina imenica na -ment je srednjeg roda: das Medikament.",
      "U množini je član uvijek die: die Betten.",
    ],
  },

  akkusativ: {
    sections: [
      {
        heading: "Šta je Akkusativ?",
        body: [
          "Akkusativ označava **direktni objekat**: stvar ili osobu na koju se radnja odnosi. Da ga pronađete, pitajte **Wen?** (koga?) ili **Was?** (šta?).",
          'U rečenici "Ich messe den Blutdruck" (Mjerim krvni pritisak) pitajte: Šta mjerim? Krvni pritisak. Dakle, **den Blutdruck** je u Akkusativu.',
        ],
      },
      {
        heading: "Mijenja se samo muški rod",
        body: [
          "Dobra vijest: ženski rod, srednji rod i množina izgledaju potpuno isto kao u Nominativu. Mijenja se samo član **muškog** roda: **der → den** i **ein → einen**. Isto vrijedi za kein → keinen i mein → meinen.",
        ],
        examples: [
          "Mjerim krvni pritisak.",
          "Pacijentu treba invalidska kolica.",
          "Električar provjerava strujni krug.",
          "Kuhar sijeće luk. (ženski rod: bez promjene)",
          "Donijet ću flaster. (srednji rod: bez promjene)",
        ],
      },
      {
        heading: "Glagoli s Akkusativom",
        body: [
          "Većina glagola s objektom koristi Akkusativ. Česti na poslu: **haben, brauchen, holen, nehmen, sehen, prüfen, messen, bestellen, reparieren** i **es gibt**.",
        ],
        examples: ["U sobi 4 je hitan slučaj.", "Naručujemo ribu za petak."],
      },
      {
        heading: "Prijedlozi s Akkusativom",
        body: [
          "Poslije ovih pet prijedloga uvijek ide Akkusativ: **durch** (kroz), **für** (za), **gegen** (protiv), **ohne** (bez), **um** (oko, u vrijeme).",
        ],
        examples: ["Kafa je za šefa.", "Molim vas, prođite kroz vrata lijevo.", "Nikad ne radite bez kacige."],
      },
      {
        heading: "Zamjenice u Akkusativu",
        body: ["I zamjenice se mijenjaju. Čujete ih u svakom razgovoru."],
        tip: 'Pitajte "Wen oder was?". Ako je odgovor riječ muškog roda, član postaje den ili einen.',
      },
    ],
    explanations: [
      "brauchen ide s Akkusativom, a der Hammer je muškog roda: den Hammer.",
      "haben ide s Akkusativom, a der Termin je muškog roda: einen Termin.",
      "die Decke je ženskog roda. Ženski rod se u Akkusativu ne mijenja: die Decke.",
      "für uvijek ide s Akkusativom: für den Chef.",
      "zurückrufen ima objekat u Akkusativu. Akkusativ od ich je mich.",
    ],
  },

  dativ: {
    sections: [
      {
        heading: "Šta je Dativ?",
        body: [
          "Dativ obično označava **osobu koja nešto dobija** ili za koju se nešto radi: indirektni objekat. Da ga pronađete, pitajte **Wem?** (kome?).",
          'U rečenici "Ich gebe dem Patienten die Tablette" (Dajem pacijentu tabletu) pitajte: Kome je dajem? Pacijentu. Dakle, **dem Patienten** je u Dativu, a **die Tablette** (šta?) je u Akkusativu.',
        ],
      },
      {
        heading: "Nastavci u Dativu",
        body: [
          "U Dativu se mijenja svaki rod. Muški i srednji rod postaju **dem / einem**, ženski postaje **der / einer**, a množina **den**. U množini imenica dobija i **-n** ako se već ne završava na -n ili -s.",
        ],
        examples: [
          "Dajem pacijentu tabletu.",
          "Njegovateljica pomaže stanarki.",
          "Pokazujem pripravniku kuhinju.",
          "Donosimo djeci hranu. (množina: Kinder → Kindern)",
        ],
        tip: "Neke imenice muškog roda koje označavaju osobe dobijaju -en u Dativu i Akkusativu: der Patient → dem Patienten, der Kollege → dem Kollegen.",
      },
      {
        heading: "Glagoli s Dativom",
        body: [
          "Nekoliko čestih glagola uvijek ide s Dativom, čak i kad imaju samo jedan objekat: **helfen, danken, antworten, gehören, gefallen, passen, schmecken** i **wehtun**.",
        ],
        examples: ["Alat pripada majstoru.", "Da li vam se sviđa hrana?", "Gdje vas boli?"],
      },
      {
        heading: "Prijedlozi s Dativom",
        body: [
          "Poslije ovih prijedloga uvijek ide Dativ: **aus, bei, mit, nach, seit, von, zu**. Neki se često spajaju s članom: bei dem → **beim**, von dem → **vom**, zu dem → **zum**, zu der → **zur**.",
        ],
        examples: [
          "Na posao idem autobusom.",
          "Već godinu dana radim u jednoj firmi u Minhenu.",
          "Poslije smjene idem kući.",
          "Električar radi s mjernim uređajem.",
        ],
      },
      {
        heading: "Zamjenice u Dativu",
        body: ["Ovo su oblici koje na poslu najčešće čujete, posebno mir i Ihnen."],
        tip: 'Za osobu pitajte "Wem?". Za stvar pitajte "Wen oder was?": to je Akkusativ.',
      },
    ],
    explanations: [
      "helfen ide s Dativom, a die Kollegin je ženskog roda: der Kollegin.",
      "mit uvijek ide s Dativom, a der Schraubenzieher je muškog roda: dem Schraubenzieher.",
      "helfen ide s Dativom. Dativ od ich je mir.",
      "Ko dobija flaster? Dijete (Wem?). das Kind je srednjeg roda: dem Kind.",
      "nach uvijek ide s Dativom, a die Arbeit je ženskog roda: der Arbeit.",
    ],
  },

  "two-way-prepositions": {
    sections: [
      {
        heading: "Devet prijedloga s dva padeža",
        body: [
          "**in, an, auf, über, unter, vor, hinter, neben, zwischen** mogu ići s dva padeža.",
          "Pitate li **wohin?** (kuda? kretanje) → **Akkusativ**. Pitate li **wo?** (gdje? položaj) → **Dativ**.",
        ],
      },
      {
        heading: "Parovi glagola pomažu",
        body: [
          "Glagoli kretanja (Akkusativ): **legen, stellen, setzen, hängen** (staviti). Glagoli položaja (Dativ): **liegen, stehen, sitzen, hängen** (biti negdje).",
          "Kratki oblici: in dem → **im**, an dem → **am**, in das → **ins**, an das → **ans**.",
        ],
        examples: ["Stavite flašu na sto.", "Flaša stoji na stolu."],
        tip: "Kretanje prema cilju = Akkusativ. Biti na nekom mjestu ili se kretati unutar njega = Dativ.",
      },
    ],
    explanations: [
      "legen = kretanje (wohin?), dakle Akkusativ: in den Schrank.",
      "liegen = položaj (wo?), dakle Dativ: in dem (im) Schrank.",
      "Gdje radim? Dativ, ženski rod: auf der Station.",
      "Kuda? Akkusativ, ženski rod: in die Kantine.",
      "Položaj: Dativ, ženski rod: an der Wand.",
    ],
  },

  "modal-verbs": {
    sections: [
      {
        heading: "Šta znače modalni glagoli",
        body: [
          "Modalni glagoli dodaju značenje drugom glagolu: sposobnost, potrebu, dozvolu ili želju. Na poslu ih čujete cijeli dan.",
        ],
      },
      {
        heading: "Oblici",
        body: [
          "Modalni glagoli su u jednini nepravilni. **ich** i **er/sie/es** imaju isti oblik, bez -t na kraju. **wir**, **sie** (oni) i **Sie** (Vi, formalno) koriste infinitiv.",
        ],
      },
      {
        heading: "Drugi glagol ide na kraj",
        body: ["Modalni glagol je na drugom mjestu. Drugi glagol ostaje u infinitivu i ide na **kraj** rečenice."],
        examples: [
          "Danas ne smijete ništa jesti.",
          "Nažalost, sutra ne mogu doći.",
          "Prvo moramo isključiti mašinu.",
          "Možete li mi, molim vas, pomoći?",
        ],
      },
      {
        heading: "müssen nicht ili nicht dürfen?",
        body: [
          "Pažnja, ovo je važno za sigurnost. **nicht müssen** znači da ne morate: nije potrebno. **nicht dürfen** znači da ne smijete: zabranjeno je.",
        ],
        examples: ["Ne morate čekati.", "Ovdje ne smijete pušiti.", "Kabl se ne smije dirati dok je pod naponom."],
        tip: '"Ne smijete" je na njemačkom "nicht dürfen", a ne "nicht müssen".',
      },
    ],
    explanations: [
      "Ne smije jesti: nicht dürfen (ovdje: darf nichts).",
      "Ne mogu doći jer sam bolestan: können.",
      "Oblik od müssen za du je musst.",
      "kann je na drugom mjestu, a drugi glagol sprechen ide na kraj.",
      'Zabranjeno je, zato ide nicht dürfen. "Sie müssen nicht rauchen" bi značilo da ne morate pušiti.',
    ],
  },

  perfekt: {
    sections: [
      {
        heading: "Šta je Perfekt?",
        body: [
          "Kad Nijemci **govore** o prošlosti, uglavnom koriste Perfekt. Ima dva dijela: **haben** ili **sein** na drugom mjestu i **Partizip II** na kraju.",
          "Na poslu vam treba svaki dan, na primjer pri predaji smjene: šta se desilo, šta ste uradili, šta je pacijent ili klijent rekao.",
        ],
        examples: ["Promijenio/la sam zavoj.", "Gospodin Weber je dobro spavao.", "Pacijent je noćas pao."],
      },
      {
        heading: "Kako se gradi Partizip II",
        body: [
          "Pravilni glagoli dobijaju **ge- … -t**. Mnogi česti nepravilni glagoli dobijaju **ge- … -en**, često uz promjenu samoglasnika, pa ih učite zajedno s glagolom. Kod rastavljivih glagola **ge** ide u sredinu. Glagoli na **-ieren** i glagoli koji počinju s **be-, ver-, er-** uopšte ne dobijaju ge-.",
        ],
      },
      {
        heading: "haben ili sein?",
        body: [
          "Većina glagola koristi **haben**. **sein** se koristi s glagolima **kretanja s jednog mjesta na drugo** (gehen, kommen, fahren, fallen) i **promjene stanja** (aufstehen, aufwachen, einschlafen, sterben). **sein**, **bleiben** i **passieren** također idu sa sein.",
        ],
        examples: [
          "Došao/la sam autobusom.",
          "Šta se desilo?",
          "Stanarka se probudila u 3 sata.",
          "Električar je popravio lampu.",
        ],
        tip: "Pitajte: da li se neko ili nešto pomjerilo od A do B ili promijenilo stanje? Onda koristite sein. Inače haben.",
      },
      {
        heading: "Predaja smjene u Perfektu",
        body: ["Ovako zvuči kratak izvještaj na kraju smjene."],
        examples: [
          "Gospodin Weber je dobro spavao. Pojeo je doručak.",
          "U 10 sati je sam otišao u toalet.",
          "Izmjerio/la sam krvni pritisak i dokumentovao/la vrijednosti.",
        ],
      },
    ],
    explanations: [
      "wechseln ide s haben, a oblik za ich je habe.",
      "stürzen (pasti) je kretanje, pa ide sa sein: ist gestürzt.",
      "Glagoli na -ieren ne dobijaju ge-: repariert.",
      "anrufen je rastavljiv glagol, pa ge ide u sredinu: angerufen.",
      "arbeiten je pravilan: ge- + arbeit + -et = gearbeitet.",
    ],
  },
};
