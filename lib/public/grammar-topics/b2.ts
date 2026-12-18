import type { GrammarTopic } from "@/lib/public/grammar";

/** B2 topics. Bold markers (**…**) highlight the grammar point. */
export const B2_TOPICS: GrammarTopic[] = [
  {
    slug: "passive-all",
    title: "Passive in all tenses and with modal verbs",
    question: "How do I say was done, has been done, must be done?",
    level: "B2",
    summary:
      "The passive in the past (wurde gemacht), Perfekt (ist gemacht worden), with modal verbs (muss gemacht werden) and the state passive (ist gemacht).",
    sections: [
      {
        heading: "Tenses",
        body: [
          "The passive is always **werden + Partizip II**. Only werden changes. In the Perfekt, the participle of werden is **worden** (not geworden).",
        ],
        table: {
          head: ["Tense", "Form", "Example"],
          rows: [
            ["Present", "wird + P II", "Der Patient wird operiert."],
            ["Präteritum", "wurde + P II", "Der Patient wurde operiert."],
            ["Perfekt", "ist + P II + worden", "Der Patient ist operiert worden."],
            ["With modal", "muss + P II + werden", "Der Patient muss operiert werden."],
            ["Modal, past", "musste + P II + werden", "Der Patient musste operiert werden."],
          ],
        },
      },
      {
        heading: "Process or result?",
        body: [
          "**werden** + P II describes the process: Die Tür **wird** geschlossen (someone is closing it).",
          "**sein** + P II describes the result, the state: Die Tür **ist** geschlossen (it is closed now).",
        ],
        examples: [
          { de: "Die Medikamente **müssen** kühl **gelagert werden**.", en: "The medication must be stored cool." },
          { de: "Der Fehler **wurde** sofort **gemeldet**.", en: "The error was reported immediately." },
          { de: "Die Anlage **ist** schon **abgeschaltet**.", en: "The system is already switched off." },
        ],
        tip: "In reports and documentation, the Präteritum passive is the standard: Der Verband wurde gewechselt.",
      },
    ],
    questions: [
      {
        prompt: "Die Leitung ___ gestern repariert.",
        options: ["wird", "wurde", "worden"],
        answer: 1,
        explanation: "Past (gestern): wurde + Partizip II.",
      },
      {
        prompt: "Der Befund ist schon geschickt ___.",
        options: ["geworden", "worden", "werden"],
        answer: 1,
        explanation: "In the passive Perfekt, use worden.",
      },
      {
        prompt: "Die Wunde muss täglich kontrolliert ___.",
        options: ["werden", "worden", "wird"],
        answer: 0,
        explanation: "Modal + Partizip II + werden.",
      },
      {
        prompt: "Keine Sorge, das Fenster ___ geschlossen.",
        options: ["wird", "ist", "wurde"],
        answer: 1,
        explanation: "The result/state: sein + Partizip II.",
      },
      {
        prompt: "Die Patientin ___ gestern entlassen werden.",
        options: ["konnte", "kann", "könnte worden"],
        answer: 0,
        explanation: "Modal verb in the past: konnte … entlassen werden.",
      },
    ],
  },
  {
    slug: "plusquamperfekt",
    title: "Plusquamperfekt: hatte gemacht",
    question: "How do I say something had already happened?",
    level: "B2",
    summary:
      "The Plusquamperfekt describes something that happened before another past event. Formed with hatte / war + Partizip II.",
    sections: [
      {
        heading: "Form",
        body: [
          "It is the Perfekt, but with **haben** and **sein** in the Präteritum: **hatte** or **war** + Partizip II.",
          "Use war with the same verbs that take sein in the Perfekt (movement, change of state).",
        ],
        table: {
          head: ["Perfekt", "Plusquamperfekt"],
          rows: [
            ["Ich habe gegessen.", "Ich hatte gegessen."],
            ["Er ist gegangen.", "Er war gegangen."],
            ["Wir haben angerufen.", "Wir hatten angerufen."],
          ],
        },
      },
      {
        heading: "With nachdem",
        body: [
          "It often goes with **nachdem** (after): the earlier action in Plusquamperfekt, the later one in Präteritum or Perfekt.",
        ],
        examples: [
          {
            de: "**Nachdem** ich die Übergabe **gemacht hatte**, ging ich nach Hause.",
            en: "After I had done the handover, I went home.",
          },
          {
            de: "Als der Arzt kam, **war** der Patient schon **eingeschlafen**.",
            en: "When the doctor came, the patient had already fallen asleep.",
          },
        ],
        tip: "Check the order of events: the one that happened first gets the Plusquamperfekt.",
      },
    ],
    questions: [
      {
        prompt: "Nachdem er gegessen ___, nahm er die Tablette.",
        options: ["hatte", "hat", "war"],
        answer: 0,
        explanation: "essen takes haben: hatte gegessen.",
      },
      {
        prompt: "Als ich ankam, ___ der Bus schon abgefahren.",
        options: ["hatte", "war", "ist"],
        answer: 1,
        explanation: "abfahren takes sein: war abgefahren.",
      },
      {
        prompt: "Which action happened first? „Nachdem sie den Bericht geschrieben hatte, rief sie den Arzt an.“",
        options: ["den Arzt anrufen", "den Bericht schreiben", "both at the same time"],
        answer: 1,
        explanation: "The Plusquamperfekt (geschrieben hatte) marks the earlier action.",
      },
      {
        prompt: "Wir ___ die Anlage vorher geprüft.",
        options: ["waren", "hatten", "wurden"],
        answer: 1,
        explanation: "prüfen takes haben: hatten geprüft.",
      },
      {
        prompt: "Plusquamperfekt of „Ich bin gekommen“:",
        options: ["Ich war gekommen.", "Ich hatte gekommen.", "Ich wurde gekommen."],
        answer: 0,
        explanation: "kommen takes sein: war gekommen.",
      },
    ],
  },
  {
    slug: "konjunktiv-ii-past",
    title: "Konjunktiv II in the past: hätte gemacht",
    question: "How do I say would have, could have, should have?",
    level: "B2",
    summary: "For unreal situations in the past: hätte / wäre + Partizip II. With modal verbs: hätte … machen können.",
    sections: [
      {
        heading: "Form",
        body: ["**hätte** or **wäre** + Partizip II. Use wäre with verbs that take sein in the Perfekt."],
        examples: [
          {
            de: "Wenn ich das **gewusst hätte**, **wäre** ich früher **gekommen**.",
            en: "If I had known that, I would have come earlier.",
          },
          { de: "Ich **hätte** gern länger **geschlafen**.", en: "I would have liked to sleep longer." },
        ],
      },
      {
        heading: "With modal verbs: double infinitive",
        body: [
          "With a modal verb, use **hätte + infinitive + modal infinitive**: hätte anrufen **sollen**, hätte helfen **können**.",
          "This is how you say should have, could have and would have had to.",
        ],
        examples: [
          { de: "Sie **hätten** mich früher **informieren sollen**.", en: "You should have informed me earlier." },
          { de: "Wir **hätten** das Problem **vermeiden können**.", en: "We could have avoided the problem." },
        ],
        tip: "Useful for feedback and reflection at work: Was hätten wir besser machen können?",
      },
    ],
    questions: [
      {
        prompt: "Wenn ich Zeit gehabt ___, hätte ich dir geholfen.",
        options: ["hätte", "wäre", "hatte"],
        answer: 0,
        explanation: "haben takes haben: hätte gehabt.",
      },
      {
        prompt: "Wenn der Bus pünktlich gewesen wäre, ___ ich nicht zu spät gekommen.",
        options: ["hätte", "wäre", "würde"],
        answer: 1,
        explanation: "kommen takes sein: wäre gekommen.",
      },
      {
        prompt: "Du hättest mich ___ sollen.",
        options: ["angerufen", "anrufen", "anzurufen"],
        answer: 1,
        explanation: "Double infinitive: hättest anrufen sollen.",
      },
      {
        prompt: "„Wir hätten früher anfangen können“ means:",
        options: ["We started earlier.", "We could have started earlier.", "We can start earlier."],
        answer: 1,
        explanation: "hätte + infinitive + können = could have.",
      },
      {
        prompt: "Ich ___ gern mitgekommen.",
        options: ["hätte", "wäre", "würde"],
        answer: 1,
        explanation: "mitkommen takes sein: wäre mitgekommen.",
      },
    ],
  },
  {
    slug: "konjunktiv-i",
    title: "Konjunktiv I: reported speech",
    question: "Why do news reports say er sei, sie habe?",
    level: "B2",
    summary:
      "Newspapers, reports and official letters use Konjunktiv I to report what someone said without claiming it is true.",
    sections: [
      {
        heading: "The forms you will see",
        body: [
          "Konjunktiv I uses the infinitive stem + **-e**. In practice you mainly see the **er/sie/es** form.",
          "If the Konjunktiv I form looks like the normal present (sie haben → sie haben), German uses the Konjunktiv II instead (sie hätten).",
        ],
        table: {
          head: ["Infinitive", "er / sie / es", "Example"],
          rows: [
            ["sein", "sei", "Er sagt, er sei krank."],
            ["haben", "habe", "Sie sagt, sie habe keine Zeit."],
            ["können", "könne", "Er meint, er könne morgen kommen."],
            ["müssen", "müsse", "Sie sagt, sie müsse arbeiten."],
            ["kommen", "komme", "Er sagt, er komme später."],
          ],
        },
      },
      {
        heading: "Past",
        body: ["For the past, use **sei / habe + Partizip II**."],
        examples: [
          {
            de: "Der Patient gibt an, er **sei** gestern **gestürzt**.",
            en: "The patient states that he fell yesterday.",
          },
          {
            de: "Die Firma teilt mit, die Lieferung **habe** sich **verzögert**.",
            en: "The company says the delivery has been delayed.",
          },
        ],
        tip: "You mostly need to understand it. In everyday speech, Germans say: Er sagt, dass er krank ist.",
      },
    ],
    questions: [
      {
        prompt: "Er sagt, er ___ heute keine Zeit.",
        options: ["habe", "hat gehabt", "hatte"],
        answer: 0,
        explanation: "Konjunktiv I of haben (er): habe.",
      },
      {
        prompt: "Laut Bericht ___ der Patient stabil.",
        options: ["sei", "ist gewesen", "wäre gewesen"],
        answer: 0,
        explanation: "Konjunktiv I of sein: sei.",
      },
      {
        prompt: "Sie sagt, sie ___ gestern angerufen.",
        options: ["habe", "hätte gehabt", "hat"],
        answer: 0,
        explanation: "Past reported speech: habe + Partizip II.",
      },
      {
        prompt: "What does Konjunktiv I signal?",
        options: ["A wish", "That this is what someone else said", "A polite request"],
        answer: 1,
        explanation: "It marks reported speech, keeping distance from the claim.",
      },
      {
        prompt: "Die Kollegen sagen, sie ___ keine Zeit. (sie haben looks like the present)",
        options: ["haben", "hätten", "habe"],
        answer: 1,
        explanation: "When Konjunktiv I looks like the indicative, use Konjunktiv II: hätten.",
      },
    ],
  },
  {
    slug: "participles",
    title: "Participles as adjectives",
    question: "What is der gestern operierte Patient?",
    level: "B2",
    summary:
      "Partizip I (-end) and Partizip II can be used as adjectives, often with extra information before them. Typical in written German.",
    sections: [
      {
        heading: "Partizip I and Partizip II",
        body: [
          "**Partizip I** = infinitive + **d**: something happening now (active). schlafen → das schlafen**d**e Kind.",
          "**Partizip II** = something done or finished (often passive). operieren → der operiert**e** Patient.",
          "Both take normal adjective endings.",
        ],
        table: {
          head: ["Verb", "Partizip I", "Partizip II"],
          rows: [
            ["steigen", "die steigenden Kosten (rising)", "die gestiegenen Kosten (risen)"],
            ["wachsen", "das wachsende Team", "das gewachsene Team"],
            ["verletzen", "–", "der verletzte Arbeiter"],
          ],
        },
      },
      {
        heading: "Extended phrases",
        body: [
          "Extra information goes **between the article and the participle**. Read it by starting at the noun and going back.",
        ],
        examples: [
          { de: "der **gestern operierte** Patient", en: "the patient who was operated on yesterday" },
          { de: "die **seit Wochen fehlenden** Unterlagen", en: "the documents that have been missing for weeks" },
          { de: "das **vom Elektriker geprüfte** Gerät", en: "the device checked by the electrician" },
        ],
        tip: "To understand one, turn it into a relative clause: der Patient, der gestern operiert wurde.",
      },
    ],
    questions: [
      {
        prompt: "das ___ Wasser (it is boiling now)",
        options: ["kochende", "gekochte", "kochte"],
        answer: 0,
        explanation: "Happening now, active: Partizip I, kochende.",
      },
      {
        prompt: "die ___ Fenster (they have been repaired)",
        options: ["reparierenden", "reparierten", "reparieren"],
        answer: 1,
        explanation: "Finished, passive: Partizip II, reparierten.",
      },
      {
        prompt: "„der gestern eingelieferte Patient“ means:",
        options: [
          "the patient who is being admitted",
          "the patient who was admitted yesterday",
          "the patient who will be admitted",
        ],
        answer: 1,
        explanation: "Partizip II with gestern: admitted yesterday.",
      },
      {
        prompt: "Relative clause for „die schnell steigenden Preise“:",
        options: [
          "die Preise, die schnell steigen",
          "die Preise, die schnell gestiegen sind",
          "die Preise, die gesteigert werden",
        ],
        answer: 0,
        explanation: "Partizip I = ongoing, active: die schnell steigen.",
      },
      {
        prompt: "Wir brauchen eine ___ Lösung. (functioning)",
        options: ["funktionierende", "funktionierte", "funktioniert"],
        answer: 0,
        explanation: "Partizip I with adjective ending: funktionierende.",
      },
    ],
  },
  {
    slug: "two-part-connectors",
    title: "Two-part connectors",
    question: "How do I say both … and, either … or, the more … the more?",
    level: "B2",
    summary:
      "sowohl … als auch, entweder … oder, weder … noch, nicht nur … sondern auch, je … desto: connectors that come in pairs.",
    sections: [
      {
        heading: "The pairs",
        table: {
          head: ["Connector", "Meaning", "Example"],
          rows: [
            ["sowohl … als auch", "both … and", "Sie spricht sowohl Deutsch als auch Englisch."],
            ["nicht nur … sondern auch", "not only … but also", "Er ist nicht nur pünktlich, sondern auch freundlich."],
            ["entweder … oder", "either … or", "Entweder arbeite ich früh oder spät."],
            ["weder … noch", "neither … nor", "Ich habe weder Zeit noch Geld."],
            ["zwar … aber", "admittedly … but", "Die Arbeit ist zwar hart, aber sie macht Spaß."],
          ],
        },
        body: ["These pairs connect words or whole sentences. They are typical for B2 writing and speaking tests."],
      },
      {
        heading: "je … desto",
        body: [
          "**je** + comparative starts a subordinate clause (verb at the end). **desto / umso** + comparative is followed by the verb.",
        ],
        examples: [
          {
            de: "**Je** mehr ich übe, **desto** besser **spreche** ich.",
            en: "The more I practise, the better I speak.",
          },
          {
            de: "**Je** früher wir anfangen, **umso** schneller **sind** wir fertig.",
            en: "The earlier we start, the sooner we're done.",
          },
        ],
        tip: "weder … noch already means not. Don't add nicht: Ich habe weder Zeit noch Lust.",
      },
    ],
    questions: [
      {
        prompt: "Ich trinke ___ Kaffee ___ Tee. (neither … nor)",
        options: ["weder … noch", "entweder … oder", "sowohl … als auch"],
        answer: 0,
        explanation: "neither … nor = weder … noch.",
      },
      {
        prompt: "Je mehr du schläfst, ___ fitter bist du.",
        options: ["desto", "als", "so"],
        answer: 0,
        explanation: "je … desto + comparative.",
      },
      {
        prompt: "Sie arbeitet nicht nur in der Pflege, ___ studiert auch.",
        options: ["aber", "sondern", "oder"],
        answer: 1,
        explanation: "nicht nur … sondern auch.",
      },
      {
        prompt: "___ kommst du heute, oder du kommst morgen.",
        options: ["Weder", "Entweder", "Sowohl"],
        answer: 1,
        explanation: "either … or = entweder … oder.",
      },
      {
        prompt: "Die Stelle ist ___ gut bezahlt, aber sehr stressig.",
        options: ["zwar", "je", "weder"],
        answer: 0,
        explanation: "zwar … aber: admittedly … but.",
      },
    ],
  },
  {
    slug: "nominalisation",
    title: "Nouns from verbs",
    question: "How do I turn behandeln into die Behandlung?",
    level: "B2",
    summary:
      "Written and professional German uses many nouns made from verbs: die Behandlung, die Versorgung, das Messen. Learn the patterns.",
    sections: [
      {
        heading: "Common patterns",
        table: {
          head: ["Pattern", "Verb", "Noun"],
          rows: [
            ["-ung (die)", "behandeln, versorgen, prüfen", "die Behandlung, die Versorgung, die Prüfung"],
            ["infinitive (das)", "messen, waschen", "das Messen, das Waschen"],
            ["stem (der)", "anrufen, besuchen", "der Anruf, der Besuch"],
            ["-e (die)", "helfen, fragen", "die Hilfe, die Frage"],
          ],
        },
        body: ["Nouns ending in **-ung** are always feminine. Infinitives used as nouns are always neuter."],
      },
      {
        heading: "From sentence to noun phrase",
        body: ["In reports, a whole clause often becomes a noun phrase. The object of the verb becomes a genitive."],
        examples: [
          {
            de: "Wir messen den Blutdruck. → die **Messung** des Blutdrucks",
            en: "the measuring of the blood pressure",
          },
          {
            de: "Nachdem der Patient aufgenommen wurde, … → Nach der **Aufnahme** des Patienten …",
            en: "After the patient's admission…",
          },
          { de: "Weil es regnet, … → **Wegen** des Regens …", en: "Because of the rain…" },
        ],
        tip: "For B2 and C1 writing, one or two noun phrases make your text sound more formal. Too many make it hard to read.",
      },
    ],
    questions: [
      {
        prompt: "Noun from „versorgen“:",
        options: ["die Versorgung", "das Versorgung", "der Versorg"],
        answer: 0,
        explanation: "-ung nouns are feminine: die Versorgung.",
      },
      {
        prompt: "Noun from „anrufen“:",
        options: ["die Anrufheit", "der Anruf", "das Anrufung"],
        answer: 1,
        explanation: "Stem noun: der Anruf.",
      },
      {
        prompt: "„Nachdem wir das Gerät geprüft hatten, …“ as a noun phrase:",
        options: ["Nach der Prüfung des Geräts …", "Nach dem Prüfen das Gerät …", "Nach Prüfung Gerät …"],
        answer: 0,
        explanation: "prüfen → die Prüfung; the object becomes a genitive: des Geräts.",
      },
      {
        prompt: "Which article? ___ Waschen der Hände",
        options: ["Der", "Die", "Das"],
        answer: 2,
        explanation: "Infinitives used as nouns are neuter: das Waschen.",
      },
      {
        prompt: "Noun from „helfen“:",
        options: ["die Hilfe", "die Helfung", "der Helf"],
        answer: 0,
        explanation: "helfen → die Hilfe.",
      },
    ],
  },
  {
    slug: "modal-particles",
    seoTitle: "German modal particles: doch, mal, ja, eben explained (B2)",
    seoDescription:
      "What are modal particles in German? See how doch, mal, ja, eben and halt change the tone of a sentence, with everyday examples and a short quiz. Free.",
    title: "Modal particles: doch, mal, ja, eben",
    question: "What do the little words doch and mal mean?",
    level: "B2",
    summary:
      "Small words like doch, mal, ja, eben and halt don't change the facts, but they change the tone. They make spoken German sound natural.",
    sections: [
      {
        heading: "The most common ones",
        table: {
          head: ["Particle", "Effect", "Example"],
          rows: [
            ["mal", "softens a request", "Kannst du mal kommen?"],
            ["doch", "encourages, or contradicts", "Komm doch mit! / Das stimmt doch nicht."],
            ["ja", "we both know it", "Das ist ja klar."],
            ["eben / halt", "that's just how it is", "Das ist eben so."],
            ["denn", "friendly interest in a question", "Was ist denn los?"],
            ["schon", "reassures", "Das schaffst du schon."],
          ],
        },
        body: ["Particles are unstressed and usually stand after the verb and pronouns."],
      },
      {
        heading: "Use them to sound friendly",
        body: [
          "Without particles, German can sound abrupt. Compare: Setzen Sie sich. → Setzen Sie sich **doch**. The second is an invitation.",
          "**doch** is also the answer yes to a negative question: Kommst du nicht? – **Doch!** (Yes, I am!)",
        ],
        examples: [
          { de: "Können Sie **mal** kurz schauen?", en: "Could you take a quick look?" },
          { de: "Was ist **denn** passiert?", en: "So what happened?" },
          { de: "Keine Sorge, das wird **schon** wieder.", en: "Don't worry, it'll be fine." },
        ],
        tip: "Listen for these in conversations with colleagues and copy them. They are hard to translate but easy to imitate.",
      },
    ],
    questions: [
      {
        prompt: "Kannst du ___ das Fenster aufmachen? (soft request)",
        options: ["mal", "ja", "eben"],
        answer: 0,
        explanation: "mal softens a request.",
      },
      {
        prompt: "Hast du keinen Hunger? – ___, ich habe Hunger!",
        options: ["Ja", "Doch", "Nein"],
        answer: 1,
        explanation: "doch answers yes to a negative question.",
      },
      {
        prompt: "Was ist ___ los? (friendly interest)",
        options: ["denn", "mal", "eben"],
        answer: 0,
        explanation: "denn in questions shows interest.",
      },
      {
        prompt: "Das schaffst du ___. (reassuring)",
        options: ["schon", "mal", "denn"],
        answer: 0,
        explanation: "schon reassures: you'll manage.",
      },
      {
        prompt: "„Das ist halt so“ means:",
        options: ["That's just the way it is.", "That is very slow.", "That's only half."],
        answer: 0,
        explanation: "halt / eben: that's just how it is.",
      },
    ],
  },
];
