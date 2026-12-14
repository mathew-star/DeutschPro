import type { GrammarTopic } from "@/lib/public/grammar";

/** Extra B1 topics. Bold markers (**…**) highlight the grammar point. */
export const B1_TOPICS: GrammarTopic[] = [
  {
    slug: "praeteritum",
    title: "Präteritum of all verbs",
    question: "Why do written texts say ging, kam, sagte?",
    level: "B1",
    summary:
      "Reports, emails and stories use the Präteritum. Learn the regular -te pattern and the most common irregular forms.",
    sections: [
      {
        heading: "Regular verbs: stem + -te",
        body: [
          "Regular verbs add **-te** to the stem, plus the person ending. ich and er/sie/es look the same.",
          "Stems ending in -t or -d add an extra e: arbeit**ete**, red**ete**.",
        ],
        table: {
          head: ["Person", "machen", "arbeiten"],
          rows: [
            ["ich", "machte", "arbeitete"],
            ["du", "machtest", "arbeitetest"],
            ["er / sie / es", "machte", "arbeitete"],
            ["wir", "machten", "arbeiteten"],
            ["ihr", "machtet", "arbeitetet"],
            ["sie / Sie", "machten", "arbeiteten"],
          ],
        },
      },
      {
        heading: "Irregular verbs change their vowel",
        body: [
          "Irregular verbs change the stem and add **no -te**. ich and er/sie/es have **no ending**: ich ging, er ging; wir gingen.",
        ],
        table: {
          head: ["Infinitive", "Präteritum", "Perfekt"],
          rows: [
            ["gehen", "ging", "ist gegangen"],
            ["kommen", "kam", "ist gekommen"],
            ["geben", "gab", "hat gegeben"],
            ["nehmen", "nahm", "hat genommen"],
            ["sehen", "sah", "hat gesehen"],
            ["finden", "fand", "hat gefunden"],
            ["bringen", "brachte", "hat gebracht"],
            ["wissen", "wusste", "hat gewusst"],
          ],
        },
        examples: [
          {
            de: "Um 14 Uhr **kam** die Ärztin und **sah** sich die Wunde an.",
            en: "At 2 pm the doctor came and looked at the wound.",
          },
        ],
        tip: "You mostly need to recognise the Präteritum when reading. In speech, the Perfekt is fine for most verbs.",
      },
    ],
    questions: [
      {
        prompt: "Gestern ___ der Patient sehr unruhig.",
        options: ["schlief", "schlafte", "geschlafen"],
        answer: 0,
        explanation: "schlafen is irregular: er schlief.",
      },
      {
        prompt: "Wir ___ bis 22 Uhr.",
        options: ["arbeitete", "arbeiteten", "arbeitet"],
        answer: 1,
        explanation: "Regular with extra e, wir-form: wir arbeiteten.",
      },
      {
        prompt: "Sie ___ mir das Rezept.",
        options: ["gab", "gebte", "gibt"],
        answer: 0,
        explanation: "geben → gab (irregular, no ending for sie/she).",
      },
      {
        prompt: "Ich ___ die Antwort nicht.",
        options: ["wisste", "wusste", "weißte"],
        answer: 1,
        explanation: "wissen → wusste (mixed verb: vowel change + -te).",
      },
      {
        prompt: "Die Kollegen ___ pünktlich zur Übergabe.",
        options: ["kamen", "kommten", "kam"],
        answer: 0,
        explanation: "kommen → kam, plural: sie kamen.",
      },
    ],
  },
  {
    slug: "konjunktiv-ii",
    title: "Konjunktiv II: würde, hätte, wäre, könnte",
    question: "How do I say would, could, and ask politely?",
    level: "B1",
    summary:
      "Use the Konjunktiv II for polite requests, wishes, advice and unreal situations: Könnten Sie…? Ich hätte gern… Wenn ich Zeit hätte…",
    sections: [
      {
        heading: "The forms you need",
        body: [
          "For most verbs, use **würde + infinitive**: Ich würde gern helfen.",
          "For sein, haben and the modal verbs, use their own forms.",
        ],
        table: {
          head: ["Verb", "ich / er / sie", "wir / sie / Sie"],
          rows: [
            ["sein", "wäre", "wären"],
            ["haben", "hätte", "hätten"],
            ["können", "könnte", "könnten"],
            ["müssen", "müsste", "müssten"],
            ["dürfen", "dürfte", "dürften"],
            ["sollen", "sollte", "sollten"],
            ["other verbs", "würde + infinitive", "würden + infinitive"],
          ],
        },
      },
      {
        heading: "When to use it",
        body: ["**Polite requests**, **wishes**, **advice** and **unreal conditions** (things that aren't true)."],
        examples: [
          { de: "**Könnten** Sie mir bitte helfen?", en: "Could you help me, please?" },
          { de: "Ich **hätte** gern einen Termin.", en: "I'd like an appointment." },
          { de: "Sie **sollten** mehr trinken.", en: "You should drink more." },
          {
            de: "Wenn ich mehr Zeit **hätte**, **würde** ich einen Kurs machen.",
            en: "If I had more time, I would take a course.",
          },
          { de: "Ich **wäre** gern Stationsleitung.", en: "I'd like to be ward manager." },
        ],
        tip: "On the phone and at work, Könnten Sie…? and Würden Sie…? sound much more polite than Können Sie…?",
      },
    ],
    questions: [
      {
        prompt: "___ Sie mir bitte das Formular geben?",
        options: ["Könnten", "Konnten", "Können"],
        answer: 0,
        explanation: "Polite request: Könnten Sie…?",
      },
      {
        prompt: "Wenn ich Zeit ___, würde ich kommen.",
        options: ["hatte", "hätte", "habe"],
        answer: 1,
        explanation: "Unreal condition with haben: hätte.",
      },
      {
        prompt: "Ich ___ gern Urlaub im Mai.",
        options: ["hätte", "habe gehabt", "hatte"],
        answer: 0,
        explanation: "Polite wish: Ich hätte gern…",
      },
      {
        prompt: "An deiner Stelle ___ ich zum Arzt gehen.",
        options: ["werde", "würde", "wurde"],
        answer: 1,
        explanation: "Advice: würde + infinitive.",
      },
      {
        prompt: "Es ___ schön, wenn du helfen könntest.",
        options: ["wäre", "war", "ist gewesen"],
        answer: 0,
        explanation: "sein in Konjunktiv II: wäre.",
      },
    ],
  },
  {
    slug: "relative-clauses",
    title: "Relative clauses",
    question: "How do I say the patient who…, the device that…?",
    level: "B1",
    summary:
      "Relative clauses add information about a noun: der Patient, der in Zimmer 3 liegt. The pronoun's case depends on its role in the clause.",
    sections: [
      {
        heading: "Gender from the noun, case from the clause",
        body: [
          "The relative pronoun takes its **gender and number** from the noun it describes, and its **case** from its job in the relative clause. The verb goes to the end.",
        ],
        table: {
          head: ["", "Masculine", "Feminine", "Neuter", "Plural"],
          rows: [
            ["Nominativ", "der", "die", "das", "die"],
            ["Akkusativ", "den", "die", "das", "die"],
            ["Dativ", "dem", "der", "dem", "denen"],
          ],
        },
      },
      {
        heading: "Examples",
        body: ["With a preposition, the preposition comes first: die Kollegin, **mit der** ich arbeite."],
        examples: [
          {
            de: "Der Patient, **der** in Zimmer 3 liegt, hat Fieber.",
            en: "The patient who is in room 3 has a fever.",
          },
          {
            de: "Das ist das Gerät, **das** ich gestern repariert habe.",
            en: "That's the device that I repaired yesterday.",
          },
          {
            de: "Der Kollege, **den** du suchst, ist in der Pause.",
            en: "The colleague you're looking for is on his break.",
          },
          {
            de: "Die Patientin, **der** ich das Essen bringe, ist 90.",
            en: "The patient I'm bringing the food to is 90.",
          },
          { de: "Die Kinder, **denen** wir helfen, …", en: "The children we help…" },
        ],
        tip: "Ask: what is the pronoun doing in its own clause? Subject → Nominativ. Object → Akkusativ. After helfen, danken, mit… → Dativ.",
      },
    ],
    questions: [
      {
        prompt: "Die Ärztin, ___ heute Dienst hat, heißt Dr. Klein.",
        options: ["die", "der", "den"],
        answer: 0,
        explanation: "Feminine, subject of the clause: die.",
      },
      {
        prompt: "Der Schlüssel, ___ ich suche, ist weg.",
        options: ["der", "den", "dem"],
        answer: 1,
        explanation: "Masculine, object of suchen (Akkusativ): den.",
      },
      {
        prompt: "Das ist der Kollege, mit ___ ich arbeite.",
        options: ["den", "dem", "der"],
        answer: 1,
        explanation: "mit takes the Dativ; masculine: mit dem.",
      },
      {
        prompt: "Die Patienten, ___ wir helfen, sind dankbar.",
        options: ["die", "denen", "den"],
        answer: 1,
        explanation: "helfen takes the Dativ; plural Dativ: denen.",
      },
      {
        prompt: "Das Buch, ___ auf dem Tisch liegt, gehört mir.",
        options: ["der", "das", "die"],
        answer: 1,
        explanation: "Neuter, subject: das.",
      },
    ],
  },
  {
    slug: "passive",
    title: "Passive in the present: wird gemacht",
    question: "How do I say something is done, without saying who?",
    level: "B1",
    summary:
      "The passive puts the action first: Der Verband wird gewechselt. Very common in instructions, reports and at work.",
    sections: [
      {
        heading: "werden + Partizip II",
        body: [
          "Present passive = **werden** (conjugated) + **Partizip II** at the end. The object of the active sentence becomes the subject.",
          "To say who does it, use **von** + Dativ. Often it is left out.",
        ],
        table: {
          head: ["Active", "Passive"],
          rows: [
            ["Die Pflegekraft wechselt den Verband.", "Der Verband wird (von der Pflegekraft) gewechselt."],
            ["Man misst den Blutdruck.", "Der Blutdruck wird gemessen."],
            ["Wir reparieren die Geräte.", "Die Geräte werden repariert."],
          ],
        },
      },
      {
        heading: "Where you see it",
        body: ["Instructions, procedures and signs often use the passive."],
        examples: [
          { de: "Hier **wird** nicht **geraucht**.", en: "There is no smoking here." },
          { de: "Die Patienten **werden** um 7 Uhr **geweckt**.", en: "The patients are woken at 7." },
          { de: "Das Kabel **wird** vor der Arbeit **abgeschaltet**.", en: "The cable is switched off before work." },
        ],
        tip: "werden has three jobs: to become (Ich werde Pflegefachkraft), future (Ich werde kommen) and passive (Es wird gemacht).",
      },
    ],
    questions: [
      {
        prompt: "Der Blutdruck ___ jeden Morgen gemessen.",
        options: ["wird", "werden", "ist"],
        answer: 0,
        explanation: "Singular subject: wird + Partizip II.",
      },
      {
        prompt: "Die Betten werden jeden Tag ___.",
        options: ["machen", "gemacht", "macht"],
        answer: 1,
        explanation: "Passive needs the Partizip II at the end: gemacht.",
      },
      {
        prompt: "Active: Der Elektriker prüft die Leitung. Passive: Die Leitung ___ geprüft.",
        options: ["werden", "wird", "wurde"],
        answer: 1,
        explanation: "Present, singular: wird geprüft.",
      },
      {
        prompt: "Die Medikamente ___ von der Apotheke geliefert.",
        options: ["wird", "werden", "worden"],
        answer: 1,
        explanation: "Plural subject: werden.",
      },
      {
        prompt: "Die Wunde wird ___ der Ärztin untersucht.",
        options: ["von", "durch die", "mit"],
        answer: 0,
        explanation: "The person doing it: von + Dativ (von der Ärztin).",
      },
    ],
  },
  {
    slug: "infinitive-zu",
    title: "Infinitive with zu, um … zu",
    question: "When do I need zu before a verb?",
    level: "B1",
    summary: "Many verbs and expressions are followed by zu + infinitive. um … zu expresses a purpose: in order to.",
    sections: [
      {
        heading: "zu + infinitive at the end",
        body: [
          "After verbs like **versuchen, vergessen, anfangen, aufhören, vorhaben** and expressions like **Es ist wichtig / Ich habe keine Lust / Ich habe Zeit**, the second verb goes to the end with **zu**.",
          "With separable verbs, zu goes in the middle: an**zu**rufen, auf**zu**räumen.",
          "Modal verbs never take zu: Ich muss arbeiten.",
        ],
        examples: [
          { de: "Ich versuche, pünktlich **zu kommen**.", en: "I try to come on time." },
          { de: "Vergessen Sie nicht, die Tabletten **zu nehmen**.", en: "Don't forget to take the tablets." },
          { de: "Es ist wichtig, die Hände **zu desinfizieren**.", en: "It's important to disinfect your hands." },
          { de: "Ich habe vor, die Ärztin **anzurufen**.", en: "I plan to call the doctor." },
        ],
      },
      {
        heading: "um … zu: in order to",
        body: [
          "**um … zu** says why you do something. Use it when both parts have the **same subject**. Otherwise use **damit**.",
        ],
        examples: [
          {
            de: "Ich lerne Deutsch, **um** in Deutschland **zu arbeiten**.",
            en: "I'm learning German in order to work in Germany.",
          },
          {
            de: "Ich erkläre es langsam, **damit** der Patient es versteht.",
            en: "I explain it slowly so that the patient understands.",
          },
        ],
        tip: "Ich gehe zur Apotheke, um Medikamente zu holen. Not: …, für Medikamente holen.",
      },
    ],
    questions: [
      {
        prompt: "Ich habe vergessen, den Patienten ___.",
        options: ["anzurufen", "zu anrufen", "anrufen"],
        answer: 0,
        explanation: "Separable verb: zu goes in the middle: anzurufen.",
      },
      {
        prompt: "Ich muss heute länger ___.",
        options: ["zu arbeiten", "arbeiten", "arbeite"],
        answer: 1,
        explanation: "Modal verbs never take zu.",
      },
      {
        prompt: "Sie spart Geld, ___ ein Auto zu kaufen.",
        options: ["damit", "um", "für"],
        answer: 1,
        explanation: "Same subject, purpose: um … zu.",
      },
      {
        prompt: "Ich spreche laut, ___ alle mich hören.",
        options: ["um", "damit", "zu"],
        answer: 1,
        explanation: "Different subjects (ich / alle): damit.",
      },
      {
        prompt: "Es ist verboten, hier ___.",
        options: ["rauchen", "zu rauchen", "raucht"],
        answer: 1,
        explanation: "After Es ist verboten, use zu + infinitive.",
      },
    ],
  },
  {
    slug: "connectors",
    title: "Connectors: obwohl, deshalb, trotzdem",
    question: "How do I link ideas: although, so, still?",
    level: "B1",
    summary:
      "Two groups: obwohl and damit send the verb to the end; deshalb and trotzdem take position 1 and the verb follows.",
    sections: [
      {
        heading: "Verb to the end: obwohl, damit, nachdem, bevor",
        body: [
          "These start a subordinate clause, like weil: the verb goes to the end.",
          "**obwohl** = although, **damit** = so that, **bevor** = before, **nachdem** = after, **während** = while.",
        ],
        examples: [
          { de: "Ich gehe arbeiten, **obwohl** ich müde **bin**.", en: "I go to work although I'm tired." },
          { de: "**Bevor** Sie **gehen**, unterschreiben Sie bitte hier.", en: "Before you go, please sign here." },
        ],
      },
      {
        heading: "Verb in position 2: deshalb, trotzdem, dann, sonst",
        body: [
          "These are adverbs. They take **position 1**, so the **verb comes straight after**, then the subject.",
          "**deshalb / deswegen** = that's why, **trotzdem** = still, nevertheless, **sonst** = otherwise.",
        ],
        examples: [
          { de: "Ich bin krank, **deshalb bleibe ich** zu Hause.", en: "I'm ill, so I'm staying at home." },
          { de: "Ich bin müde. **Trotzdem gehe ich** arbeiten.", en: "I'm tired. I'm going to work anyway." },
          { de: "Beeil dich, **sonst verpassen wir** den Bus.", en: "Hurry, otherwise we'll miss the bus." },
        ],
        tip: "weil → reason, verb at the end. deshalb → result, verb right after. Same idea, different word order.",
      },
    ],
    questions: [
      {
        prompt: "Er kommt zur Arbeit, obwohl er Fieber ___.",
        options: ["hat", "hat er", "er hat"],
        answer: 0,
        explanation: "obwohl sends the verb to the end.",
      },
      {
        prompt: "Der Bus hatte Verspätung, deshalb ___ zu spät.",
        options: ["ich kam", "kam ich", "ich kam an"],
        answer: 1,
        explanation: "deshalb takes position 1, so the verb comes next: kam ich.",
      },
      {
        prompt: "Es regnet. ___ gehen wir spazieren.",
        options: ["Obwohl", "Trotzdem", "Weil"],
        answer: 1,
        explanation: "trotzdem = still/anyway, followed by the verb: Trotzdem gehen wir…",
      },
      {
        prompt: "Waschen Sie sich die Hände, ___ Sie den Patienten berühren.",
        options: ["bevor", "nachdem", "deshalb"],
        answer: 0,
        explanation: "bevor = before; verb at the end: bevor Sie … berühren.",
      },
      {
        prompt: "Nimm einen Schirm, ___ wirst du nass.",
        options: ["sonst", "damit", "obwohl"],
        answer: 0,
        explanation: "sonst = otherwise; the verb follows straight after: sonst wirst du nass.",
      },
    ],
  },
  {
    slug: "verbs-prepositions",
    title: "Verbs with prepositions",
    question: "warten auf, sich kümmern um: how do I learn these?",
    level: "B1",
    summary:
      "Many verbs come with a fixed preposition and case. Learn them as one unit, and use da- and wo- words to refer back.",
    sections: [
      {
        heading: "Fixed pairs",
        body: ["The preposition is fixed and decides the case. Learn verb + preposition + case together."],
        table: {
          head: ["Verb", "Preposition + case", "Example"],
          rows: [
            ["warten", "auf + Akk.", "Ich warte auf den Arzt."],
            ["sich kümmern", "um + Akk.", "Sie kümmert sich um die Patienten."],
            ["sich freuen", "auf + Akk.", "Ich freue mich auf den Urlaub."],
            ["denken", "an + Akk.", "Denk an die Übergabe!"],
            ["sprechen", "mit + Dat. / über + Akk.", "Ich spreche mit der Chefin über den Plan."],
            ["Angst haben", "vor + Dat.", "Er hat Angst vor der Operation."],
            ["sich bewerben", "um + Akk.", "Ich bewerbe mich um die Stelle."],
            ["teilnehmen", "an + Dat.", "Ich nehme an dem Kurs teil."],
          ],
        },
      },
      {
        heading: "da- and wo- words",
        body: [
          "For things, replace preposition + it with **da + preposition**; for questions use **wo + preposition**. Add an **r** before a vowel: dar**auf**, wor**auf**.",
          "For people, keep the preposition and use a pronoun: Auf **wen** wartest du? Ich warte auf **ihn**.",
        ],
        examples: [
          {
            de: "**Worauf** warten Sie? – Ich warte **darauf**.",
            en: "What are you waiting for? – I'm waiting for it.",
          },
          { de: "Ich kümmere mich **darum**.", en: "I'll take care of it." },
        ],
        tip: "Ich kümmere mich darum is one of the most useful sentences at work: I'll take care of it.",
      },
    ],
    questions: [
      {
        prompt: "Wir warten ___ den Krankenwagen.",
        options: ["für", "auf", "an"],
        answer: 1,
        explanation: "warten auf + Akkusativ.",
      },
      {
        prompt: "Sie kümmert sich ___ ihre Mutter.",
        options: ["um", "für", "über"],
        answer: 0,
        explanation: "sich kümmern um + Akkusativ.",
      },
      {
        prompt: "Der Patient hat Angst ___ der Spritze.",
        options: ["vor", "von", "über"],
        answer: 0,
        explanation: "Angst haben vor + Dativ.",
      },
      {
        prompt: "___ denkst du? – An den Termin.",
        options: ["Woran", "Wo an", "Wovon"],
        answer: 0,
        explanation: "denken an → question word woran.",
      },
      {
        prompt: "Freust du dich auf das Wochenende? – Ja, ich freue mich ___.",
        options: ["darauf", "dafür", "auf es"],
        answer: 0,
        explanation: "For a thing: da(r) + preposition: darauf.",
      },
    ],
  },
  {
    slug: "genitive",
    title: "Genitive: des, der, wegen",
    question: "How do I say the patient's, because of, during?",
    level: "B1",
    summary:
      "The genitive shows belonging (die Akte des Patienten) and follows prepositions like wegen, während and trotz.",
    sections: [
      {
        heading: "Forms",
        body: [
          "Masculine and neuter nouns add **-s** or **-es**: des Arzt**es**, des Kind**es**, des Plan**s**. Some masculine nouns add -n instead: des Patient**en**, des Kolleg**en**.",
        ],
        table: {
          head: ["", "Masculine", "Feminine", "Neuter", "Plural"],
          rows: [
            ["Article", "des", "der", "des", "der"],
            ["Example", "des Arztes", "der Station", "des Bettes", "der Patienten"],
            ["with ein", "eines Arztes", "einer Station", "eines Bettes", "–"],
          ],
        },
      },
      {
        heading: "Belonging and prepositions",
        body: [
          "In speech, Germans often use **von + Dativ** instead: die Akte **vom** Patienten. In writing, use the genitive.",
          "Prepositions with genitive: **wegen** (because of), **während** (during), **trotz** (despite), **innerhalb / außerhalb** (inside / outside of).",
        ],
        examples: [
          { de: "Die Akte **des Patienten** liegt im Büro.", en: "The patient's file is in the office." },
          { de: "**Wegen des Streiks** fährt kein Bus.", en: "Because of the strike, there are no buses." },
          {
            de: "**Während der Schicht** darf man nicht telefonieren.",
            en: "You can't make phone calls during the shift.",
          },
        ],
        tip: "Names just add -s, without an apostrophe: Annas Dienstplan, Peters Auto.",
      },
    ],
    questions: [
      {
        prompt: "Das ist das Büro ___ Chefin.",
        options: ["der", "des", "die"],
        answer: 0,
        explanation: "Feminine genitive: der Chefin.",
      },
      {
        prompt: "___ des Regens bleiben wir drinnen.",
        options: ["Wegen", "Trotz", "Während"],
        answer: 0,
        explanation: "wegen = because of.",
      },
      {
        prompt: "Die Werte des ___ sind normal.",
        options: ["Patient", "Patienten", "Patients"],
        answer: 1,
        explanation: "Patient adds -en in all cases except the Nominativ: des Patienten.",
      },
      {
        prompt: "___ der Pause trinke ich Kaffee.",
        options: ["Während", "Wegen", "Trotz"],
        answer: 0,
        explanation: "während = during.",
      },
      {
        prompt: "Which is correct?",
        options: ["Annas Termin", "Anna's Termin", "der Termin des Anna"],
        answer: 0,
        explanation: "Names add -s without an apostrophe: Annas Termin.",
      },
    ],
  },
  {
    slug: "futur",
    title: "Future: werden + infinitive",
    question: "How do I talk about the future?",
    level: "B1",
    summary:
      "German often uses the present tense for the future. Use werden + infinitive for plans, promises and predictions.",
    sections: [
      {
        heading: "Present tense with a time word",
        body: [
          "With a time expression, the present tense is usually enough: Ich **arbeite morgen**. Nächste Woche **fange** ich **an**.",
        ],
      },
      {
        heading: "werden + infinitive",
        body: [
          "Use **werden** (conjugated) + **infinitive at the end** for promises, predictions and when the time isn't clear.",
        ],
        table: {
          head: ["Person", "werden", "Example"],
          rows: [
            ["ich", "werde", "Ich werde Sie anrufen."],
            ["du", "wirst", "Du wirst das schaffen."],
            ["er / sie / es", "wird", "Es wird regnen."],
            ["wir", "werden", "Wir werden pünktlich sein."],
            ["ihr", "werdet", "Ihr werdet sehen."],
            ["sie / Sie", "werden", "Sie werden sich besser fühlen."],
          ],
        },
        examples: [
          { de: "Die Ärztin **wird** gleich **kommen**.", en: "The doctor will be here shortly." },
          { de: "Ich **werde** mich darum **kümmern**.", en: "I will take care of it." },
        ],
        tip: "Ich will = I want to (not I will). I will = Ich werde.",
      },
    ],
    questions: [
      {
        prompt: "Ich ___ morgen pünktlich sein.",
        options: ["will", "werde", "wurde"],
        answer: 1,
        explanation: "Future / promise: ich werde.",
      },
      {
        prompt: "Du ___ die Prüfung bestehen.",
        options: ["wirst", "wird", "werdest"],
        answer: 0,
        explanation: "du-form of werden: du wirst.",
      },
      {
        prompt: "Wir werden Sie morgen ___.",
        options: ["anrufen", "angerufen", "rufen an"],
        answer: 0,
        explanation: "werden + infinitive at the end: anrufen.",
      },
      {
        prompt: "What does „Ich will kommen“ mean?",
        options: ["I will come.", "I want to come.", "I came."],
        answer: 1,
        explanation: "wollen = to want. The future uses werden.",
      },
      {
        prompt: "Morgen ___ ich Spätdienst.",
        options: ["habe", "werde", "hatte"],
        answer: 0,
        explanation: "With a time word, the present tense is enough: Morgen habe ich Spätdienst.",
      },
    ],
  },
];
