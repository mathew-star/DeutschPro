import type { GrammarTopic } from "@/lib/public/grammar";

/** Extra A1 topics. Bold markers (**…**) highlight the grammar point. */
export const A1_TOPICS: GrammarTopic[] = [
  {
    slug: "present-tense",
    title: "Present tense, sein and haben",
    question: "How do I change a verb for ich, du, er…?",
    level: "A1",
    summary:
      "The present tense endings for regular verbs, the verbs that change their vowel, and the two most important verbs: sein and haben.",
    sections: [
      {
        heading: "Regular verbs: stem + ending",
        body: [
          "Take the infinitive (arbeiten, wohnen, machen), remove **-en** and you have the stem. Then add the ending for the person.",
          "If the stem ends in **-t** or **-d** (arbeiten, finden), add an extra **e** before -st and -t: du arbeit**e**st, er arbeit**e**t.",
        ],
        table: {
          head: ["Person", "Ending", "wohnen", "arbeiten"],
          rows: [
            ["ich", "-e", "wohne", "arbeite"],
            ["du", "-st", "wohnst", "arbeitest"],
            ["er / sie / es", "-t", "wohnt", "arbeitet"],
            ["wir", "-en", "wohnen", "arbeiten"],
            ["ihr", "-t", "wohnt", "arbeitet"],
            ["sie / Sie", "-en", "wohnen", "arbeiten"],
          ],
        },
      },
      {
        heading: "sein and haben are irregular",
        body: ["You need these two verbs in almost every sentence. Learn them by heart."],
        table: {
          head: ["Person", "sein (to be)", "haben (to have)"],
          rows: [
            ["ich", "bin", "habe"],
            ["du", "bist", "hast"],
            ["er / sie / es", "ist", "hat"],
            ["wir", "sind", "haben"],
            ["ihr", "seid", "habt"],
            ["sie / Sie", "sind", "haben"],
          ],
        },
        examples: [
          { de: "Ich **bin** Pflegefachkraft.", en: "I am a nurse." },
          { de: "Sie **hat** heute Frühdienst.", en: "She has the early shift today." },
        ],
      },
      {
        heading: "Verbs that change their vowel",
        body: [
          "Some common verbs change their vowel, but only with **du** and **er/sie/es**. The endings stay the same.",
        ],
        table: {
          head: ["Change", "Infinitive", "du", "er / sie / es"],
          rows: [
            ["e → i", "helfen", "hilfst", "hilft"],
            ["e → ie", "sehen", "siehst", "sieht"],
            ["a → ä", "fahren", "fährst", "fährt"],
            ["a → ä", "schlafen", "schläfst", "schläft"],
          ],
        },
        tip: "Learn the er-form together with the infinitive: helfen, er hilft. Dictionaries list it too.",
      },
    ],
    questions: [
      {
        prompt: "Wir ___ im Krankenhaus.",
        options: ["arbeite", "arbeitet", "arbeiten"],
        answer: 2,
        explanation: "With wir, the ending is -en: wir arbeiten.",
      },
      {
        prompt: "Du ___ sehr gut Deutsch.",
        options: ["sprichst", "sprechst", "spricht"],
        answer: 0,
        explanation: "sprechen changes e → i with du: du sprichst.",
      },
      {
        prompt: "Ich ___ müde.",
        options: ["bin", "bist", "ist"],
        answer: 0,
        explanation: "sein with ich: ich bin.",
      },
      {
        prompt: "Er ___ heute frei.",
        options: ["habe", "hat", "hast"],
        answer: 1,
        explanation: "haben with er: er hat.",
      },
      {
        prompt: "Sie (she) ___ mit dem Bus zur Arbeit.",
        options: ["fahrt", "fährt", "fahren"],
        answer: 1,
        explanation: "fahren changes a → ä with er/sie/es: sie fährt.",
      },
    ],
  },
  {
    slug: "negation",
    title: "Negation: nicht and kein",
    question: "When do I say nicht and when kein?",
    level: "A1",
    summary:
      "Use kein for nouns with ein or no article, and nicht for everything else. Learn where nicht goes in the sentence.",
    sections: [
      {
        heading: "kein: for nouns without a definite article",
        body: [
          "**kein** replaces **ein** or no article at all. It takes the same endings as ein (kein, keine, keinen…).",
        ],
        examples: [
          { de: "Ich habe ein Auto. → Ich habe **kein** Auto.", en: "I have no car." },
          { de: "Wir haben Zeit. → Wir haben **keine** Zeit.", en: "We have no time." },
          { de: "Der Patient hat **keinen** Hunger.", en: "The patient isn't hungry." },
        ],
      },
      {
        heading: "nicht: for everything else",
        body: [
          "Use **nicht** with verbs, adjectives, names and nouns with der, die, das or mein, dein.",
          "**nicht** usually goes at the end of the sentence, but **before** adjectives, places and the second part of the verb.",
        ],
        examples: [
          { de: "Ich arbeite heute **nicht**.", en: "I'm not working today." },
          { de: "Das Wasser ist **nicht** warm.", en: "The water isn't warm." },
          { de: "Sie wohnt **nicht** in Berlin.", en: "She doesn't live in Berlin." },
          { de: "Ich kann heute **nicht** kommen.", en: "I can't come today." },
          { de: "Das ist **nicht** mein Schlüssel.", en: "That isn't my key." },
        ],
        tip: "Quick test: could you say ein or nothing before the noun? Then use kein. Otherwise use nicht.",
      },
    ],
    questions: [
      {
        prompt: "Ich habe heute ___ Zeit.",
        options: ["nicht", "keine", "kein"],
        answer: 1,
        explanation: "Zeit has no article and is feminine, so keine Zeit.",
      },
      {
        prompt: "Der Patient schläft ___.",
        options: ["nicht", "kein", "keine"],
        answer: 0,
        explanation: "You negate the verb, so use nicht.",
      },
      {
        prompt: "Das ist ___ mein Handy.",
        options: ["kein", "nicht", "keine"],
        answer: 1,
        explanation: "With mein, dein… use nicht.",
      },
      {
        prompt: "Wir brauchen ___ Arzt.",
        options: ["keinen", "kein", "nicht"],
        answer: 0,
        explanation: "brauchen takes the Akkusativ; der Arzt → keinen Arzt.",
      },
      {
        prompt: "Which sentence is correct?",
        options: ["Ich kann nicht heute kommen.", "Ich kann heute nicht kommen.", "Ich kann heute kommen nicht."],
        answer: 1,
        explanation: "nicht goes before the infinitive at the end: heute nicht kommen.",
      },
    ],
  },
  {
    slug: "separable-verbs",
    title: "Separable verbs",
    question: "Why does part of the verb jump to the end?",
    level: "A1",
    summary: "Verbs like aufstehen, anrufen and einkaufen split in two: the prefix goes to the end of the sentence.",
    sections: [
      {
        heading: "The prefix goes to the end",
        body: [
          "Many verbs have a prefix such as **an-, auf-, aus-, ein-, mit-, zu-, ab-**. In a normal sentence, the verb goes to position 2 and the **prefix goes to the end**.",
        ],
        table: {
          head: ["Infinitive", "Sentence"],
          rows: [
            ["aufstehen (get up)", "Ich stehe um 5 Uhr auf."],
            ["anrufen (call)", "Sie ruft die Ärztin an."],
            ["einkaufen (shop)", "Wir kaufen am Samstag ein."],
            ["anfangen (start)", "Der Dienst fängt um 6 Uhr an."],
            ["abholen (pick up)", "Ich hole das Rezept ab."],
          ],
        },
      },
      {
        heading: "With a modal verb, it stays together",
        body: [
          "If there is a modal verb (können, müssen…), the separable verb stays in one piece at the end.",
          "In the Perfekt, **ge** goes in the middle: an**ge**rufen, auf**ge**standen.",
        ],
        examples: [
          { de: "Ich muss die Ärztin **anrufen**.", en: "I have to call the doctor." },
          { de: "Ich habe die Ärztin **angerufen**.", en: "I called the doctor." },
        ],
        tip: "The prefix carries the stress: ANrufen, AUFstehen. That helps you hear that a verb is separable.",
      },
    ],
    questions: [
      {
        prompt: "Ich ___ jeden Tag um 5 Uhr ___.",
        options: ["aufstehe … –", "stehe … auf", "auf … stehe"],
        answer: 1,
        explanation: "The verb goes to position 2, the prefix auf to the end.",
      },
      {
        prompt: "Kannst du bitte den Patienten ___?",
        options: ["anrufen", "rufen an", "ruf an"],
        answer: 0,
        explanation: "With a modal verb, the separable verb stays together at the end.",
      },
      {
        prompt: "Der Kurs ___ morgen ___.",
        options: ["fängt … an", "anfängt … –", "fangt … an"],
        answer: 0,
        explanation: "anfangen: fängt (a → ä) in position 2, an at the end.",
      },
      {
        prompt: "Ich habe gestern ___.",
        options: ["geeingekauft", "eingekauft", "eingekaufen"],
        answer: 1,
        explanation: "In the Perfekt, ge goes between prefix and stem: eingekauft.",
      },
      {
        prompt: "Which verb is separable?",
        options: ["verstehen", "mitkommen", "bezahlen"],
        answer: 1,
        explanation: "mit- is separable: Ich komme mit. be- and ver- never separate.",
      },
    ],
  },
  {
    slug: "possessives",
    title: "Possessive articles: mein, dein, sein",
    question: "How do I say my, your, his, her?",
    level: "A1",
    summary: "mein, dein, sein, ihr, unser, euer, Ihr: what they mean and which endings they take.",
    sections: [
      {
        heading: "Who does it belong to?",
        body: [
          "The possessive article shows the owner. **sein** = his (or its), **ihr** = her or their, **Ihr** (capital) = your, formal.",
        ],
        table: {
          head: ["Person", "Possessive", "Example"],
          rows: [
            ["ich", "mein", "mein Dienstplan"],
            ["du", "dein", "dein Ausweis"],
            ["er / es", "sein", "sein Termin"],
            ["sie (she)", "ihr", "ihr Termin"],
            ["wir", "unser", "unser Team"],
            ["ihr", "euer", "euer Chef"],
            ["sie (they) / Sie", "ihr / Ihr", "Ihr Name, bitte?"],
          ],
        },
      },
      {
        heading: "The ending follows the noun",
        body: [
          "The ending depends on the **noun**, not on the owner. It is the same ending as **ein / kein**. In the plural, add **-e**.",
        ],
        table: {
          head: ["", "Masculine", "Feminine", "Neuter", "Plural"],
          rows: [
            ["Nominativ", "mein Sohn", "meine Tochter", "mein Kind", "meine Kinder"],
            ["Akkusativ", "meinen Sohn", "meine Tochter", "mein Kind", "meine Kinder"],
          ],
        },
        examples: [
          { de: "Haben Sie **Ihre** Versichertenkarte dabei?", en: "Do you have your insurance card with you?" },
          { de: "Ich suche **meinen** Schlüssel.", en: "I'm looking for my key." },
        ],
        tip: "In formal situations (patients, offices) always use Ihr with a capital I: Ihr Name, Ihre Adresse.",
      },
    ],
    questions: [
      {
        prompt: "Das ist Anna. ___ Mann arbeitet auch hier.",
        options: ["Sein", "Ihr", "Ihre"],
        answer: 1,
        explanation: "Her = ihr; Mann is masculine nominative, so ihr Mann.",
      },
      {
        prompt: "Herr Weber, wie ist ___ Telefonnummer?",
        options: ["deine", "Ihre", "seine"],
        answer: 1,
        explanation: "Formal your = Ihr; Nummer is feminine: Ihre.",
      },
      {
        prompt: "Ich habe ___ Ausweis vergessen.",
        options: ["mein", "meine", "meinen"],
        answer: 2,
        explanation: "der Ausweis, Akkusativ masculine: meinen Ausweis.",
      },
      {
        prompt: "Wir lieben ___ Kinder.",
        options: ["unser", "unsere", "unseren"],
        answer: 1,
        explanation: "Plural takes -e: unsere Kinder.",
      },
      {
        prompt: "Peter sucht ___ Handy.",
        options: ["sein", "seine", "ihr"],
        answer: 0,
        explanation: "his = sein; das Handy is neuter, so no ending: sein Handy.",
      },
    ],
  },
  {
    slug: "imperative",
    title: "Imperative: giving instructions",
    question: "How do I ask someone to do something?",
    level: "A1",
    summary: "Kommen Sie bitte! Komm bitte! Kommt bitte! The three imperative forms, and how to sound polite at work.",
    sections: [
      {
        heading: "Three forms",
        body: [
          "The verb goes **first**. For **Sie**, keep the pronoun. For **du**, drop -st and the pronoun. For **ihr**, just drop the pronoun.",
        ],
        table: {
          head: ["Form", "Rule", "Example"],
          rows: [
            ["Sie (formal)", "verb + Sie", "Setzen Sie sich bitte."],
            ["du", "du-form without -st", "Komm bitte her."],
            ["ihr", "ihr-form without ihr", "Wartet bitte hier."],
          ],
        },
      },
      {
        heading: "Special cases",
        body: [
          "Verbs with e → i keep the change in the du-form: **nimm**, **hilf**, **lies**. But a → ä does not: **fahr**, **schlaf**.",
          "**sein** is irregular: **Sei** ruhig! **Seid** pünktlich! **Seien Sie** vorsichtig!",
          "Separable verbs: the prefix goes to the end: **Rufen Sie** mich bitte **an**.",
        ],
        examples: [
          { de: "**Nehmen Sie** die Tablette nach dem Essen.", en: "Take the tablet after meals." },
          { de: "**Atmen Sie** tief ein.", en: "Breathe in deeply." },
          { de: "**Hilf** mir bitte!", en: "Please help me!" },
        ],
        tip: "With patients and customers, add bitte and use the Sie-form. It sounds friendly, not bossy.",
      },
    ],
    questions: [
      {
        prompt: "(Sie) ___ bitte Platz.",
        options: ["Nehmen Sie", "Nimm", "Sie nehmen"],
        answer: 0,
        explanation: "Formal imperative: verb first, then Sie: Nehmen Sie bitte Platz.",
      },
      {
        prompt: "(du) ___ mir bitte!",
        options: ["Helfst", "Hilf", "Helf"],
        answer: 1,
        explanation: "helfen has e → i, which stays in the du-imperative: Hilf!",
      },
      {
        prompt: "(ihr) ___ bitte pünktlich!",
        options: ["Seid", "Sei", "Seien"],
        answer: 0,
        explanation: "sein, ihr-form: Seid pünktlich!",
      },
      {
        prompt: "(Sie) ___ mich morgen ___.",
        options: ["Anrufen Sie … –", "Rufen Sie … an", "Rufen … an Sie"],
        answer: 1,
        explanation: "Separable verb: Rufen Sie mich morgen an.",
      },
      {
        prompt: "(du) ___ langsam!",
        options: ["Fähr", "Fahr", "Fährst"],
        answer: 1,
        explanation: "a → ä does not happen in the imperative: Fahr langsam!",
      },
    ],
  },
];
