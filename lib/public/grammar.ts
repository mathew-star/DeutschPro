/**
 * Grammar guide: short, plain-English explanations of German grammar with
 * examples from German workplaces and five check questions per topic.
 *
 * Text fields may mark words with **double asterisks**; pages render them bold.
 */

export type GrammarLevel = "A1" | "A2" | "B1";

export interface GrammarTable {
  head: string[];
  rows: string[][];
}

export interface GrammarExample {
  /** German sentence; the grammar point is marked with **…**. */
  de: string;
  en: string;
}

export interface GrammarSection {
  heading: string;
  body: string[];
  table?: GrammarTable;
  examples?: GrammarExample[];
  tip?: string;
}

export interface GrammarQuestion {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface GrammarTopic {
  slug: string;
  title: string;
  /** The question learners ask, used as the subtitle. */
  question: string;
  level: GrammarLevel;
  /** One line for the topic card and the meta description. */
  summary: string;
  sections: GrammarSection[];
  questions: GrammarQuestion[];
}

export const GRAMMAR_PATH = "/grammar";

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    slug: "der-die-das",
    title: "der, die, das",
    question: "Which article goes with which noun?",
    level: "A1",
    summary:
      "Every German noun has a gender. Learn what der, die and das mean, the endings that tell you the gender, and how compound words work.",
    sections: [
      {
        heading: "Every noun has a gender",
        body: [
          "In German, every noun is **masculine**, **feminine** or **neuter**. The article shows which one: **der** for masculine, **die** for feminine and **das** for neuter.",
          "The gender belongs to the word, not to the thing. A table is masculine (der Tisch), a syringe is feminine (die Spritze) and a bed is neuter (das Bett). In the plural, the article is always **die**.",
        ],
        table: {
          head: ["Gender", "Article", "Examples"],
          rows: [
            ["Masculine", "der", "der Patient, der Verband, der Hammer"],
            ["Feminine", "die", "die Spritze, die Station, die Küche"],
            ["Neuter", "das", "das Bett, das Pflaster, das Kabel"],
            ["Plural (all genders)", "die", "die Patienten, die Spritzen, die Betten"],
          ],
        },
      },
      {
        heading: "Endings that tell you the gender",
        body: [
          "You can't guess every gender, but many endings follow a rule. These are worth learning first.",
        ],
        table: {
          head: ["Ending", "Article", "Examples"],
          rows: [
            ["-ung, -heit, -keit", "die", "die Lagerung, die Krankheit, die Sicherheit"],
            ["-ion, -tät, -schaft", "die", "die Infektion, die Qualität, die Mannschaft"],
            ["-ling, -or, -ismus", "der", "der Lehrling, der Motor, der Tourismus"],
            ["Days, months, seasons", "der", "der Montag, der Januar, der Winter"],
            ["-chen, -lein", "das", "das Mädchen, das Brötchen"],
            ["-ment, -um (most)", "das", "das Medikament, das Zentrum"],
            ["Verbs used as nouns", "das", "das Essen, das Waschen, das Arbeiten"],
          ],
        },
      },
      {
        heading: "Compound words: the last word decides",
        body: [
          "German joins words together. The **last** word gives the gender of the whole word.",
        ],
        examples: [
          { de: "**das** Krankenhaus (krank + **das** Haus)", en: "the hospital" },
          { de: "**der** Blutdruck (Blut + **der** Druck)", en: "the blood pressure" },
          { de: "**die** Arbeitskleidung (Arbeit + **die** Kleidung)", en: "the work clothes" },
          { de: "**das** Messgerät (messen + **das** Gerät)", en: "the measuring device" },
        ],
        tip: "Always learn a new noun with its article, as one unit: not \"Spritze\" but \"die Spritze\".",
      },
    ],
    questions: [
      {
        prompt: "___ Spritze liegt auf dem Tisch.",
        options: ["Der", "Die", "Das"],
        answer: 1,
        explanation: "Spritze (syringe) is feminine: die Spritze.",
      },
      {
        prompt: "Which article goes with Krankenhaus?",
        options: ["der", "die", "das"],
        answer: 2,
        explanation: "The last word decides: das Haus, so das Krankenhaus.",
      },
      {
        prompt: "___ Lagerung des Patienten ist wichtig.",
        options: ["Der", "Die", "Das"],
        answer: 1,
        explanation: "Nouns ending in -ung are feminine: die Lagerung.",
      },
      {
        prompt: "Which article goes with Medikament?",
        options: ["der", "die", "das"],
        answer: 2,
        explanation: "Most nouns ending in -ment are neuter: das Medikament.",
      },
      {
        prompt: "Auf der Station gibt es zehn Betten. ___ Betten sind neu.",
        options: ["Der", "Die", "Das"],
        answer: 1,
        explanation: "In the plural, the article is always die: die Betten.",
      },
    ],
  },
  {
    slug: "akkusativ",
    title: "Akkusativ",
    question: "When does der become den?",
    level: "A1",
    summary:
      "The accusative is the case for the thing or person an action is done to. Only masculine words change: der becomes den, ein becomes einen.",
    sections: [
      {
        heading: "What is the Akkusativ?",
        body: [
          "The Akkusativ marks the **direct object**: the thing or person that the action is done to. To find it, ask **Wen?** (whom?) or **Was?** (what?).",
          "In \"Ich messe den Blutdruck\" (I measure the blood pressure), ask: What do I measure? The blood pressure. So **den Blutdruck** is in the Akkusativ.",
        ],
      },
      {
        heading: "Only masculine changes",
        body: [
          "Good news: feminine, neuter and plural look exactly the same as in the Nominativ. Only the **masculine** article changes: **der → den** and **ein → einen**. The same goes for kein → keinen and mein → meinen.",
        ],
        table: {
          head: ["", "Nominativ", "Akkusativ"],
          rows: [
            ["Masculine", "der / ein", "**den** / **einen**"],
            ["Feminine", "die / eine", "die / eine"],
            ["Neuter", "das / ein", "das / ein"],
            ["Plural", "die / –", "die / –"],
          ],
        },
        examples: [
          { de: "Ich messe **den** Blutdruck.", en: "I measure the blood pressure." },
          { de: "Der Patient braucht **einen** Rollstuhl.", en: "The patient needs a wheelchair." },
          { de: "Der Elektriker prüft **den** Stromkreis.", en: "The electrician checks the circuit." },
          { de: "Der Koch schneidet **die** Zwiebel.", en: "The chef cuts the onion. (feminine: no change)" },
          { de: "Ich hole **das** Pflaster.", en: "I'll get the plaster. (neuter: no change)" },
        ],
      },
      {
        heading: "Verbs that take the Akkusativ",
        body: [
          "Most verbs with an object use the Akkusativ. Common ones at work: **haben, brauchen, holen, nehmen, sehen, prüfen, messen, bestellen, reparieren** and **es gibt**.",
        ],
        examples: [
          { de: "Es gibt **einen** Notfall in Zimmer 4.", en: "There is an emergency in room 4." },
          { de: "Wir bestellen **den** Fisch für Freitag.", en: "We're ordering the fish for Friday." },
        ],
      },
      {
        heading: "Prepositions with the Akkusativ",
        body: [
          "After these five prepositions, always use the Akkusativ: **durch** (through), **für** (for), **gegen** (against), **ohne** (without), **um** (around, at a time).",
        ],
        examples: [
          { de: "Der Kaffee ist für **den** Chef.", en: "The coffee is for the boss." },
          { de: "Gehen Sie bitte durch **die** Tür links.", en: "Please go through the door on the left." },
          { de: "Arbeiten Sie nie ohne **einen** Helm.", en: "Never work without a helmet." },
        ],
      },
      {
        heading: "Pronouns in the Akkusativ",
        body: ["Pronouns change too. These come up in every conversation."],
        table: {
          head: ["Nominativ", "Akkusativ", "Example"],
          rows: [
            ["ich", "**mich**", "Können Sie **mich** hören?"],
            ["du", "**dich**", "Ich rufe **dich** später an."],
            ["er", "**ihn**", "Ich sehe **ihn** morgen."],
            ["sie / es", "sie / es", "Ich nehme **sie** mit."],
            ["wir", "**uns**", "Der Chef sucht **uns**."],
            ["Sie (formal)", "Sie", "Ich verstehe **Sie** gut."],
          ],
        },
        tip: "Ask \"Wen oder was?\". If the answer is a masculine word, the article becomes den or einen.",
      },
    ],
    questions: [
      {
        prompt: "Ich brauche ___ Hammer.",
        options: ["der", "den", "dem", "des"],
        answer: 1,
        explanation: "brauchen takes the Akkusativ, and der Hammer is masculine: den Hammer.",
      },
      {
        prompt: "Der Patient hat ___ Termin um 9 Uhr.",
        options: ["ein", "eine", "einen", "einem"],
        answer: 2,
        explanation: "haben takes the Akkusativ, and der Termin is masculine: einen Termin.",
      },
      {
        prompt: "Bitte holen Sie ___ Decke.",
        options: ["den", "die", "der", "dem"],
        answer: 1,
        explanation: "die Decke is feminine. Feminine doesn't change in the Akkusativ: die Decke.",
      },
      {
        prompt: "Das Essen ist für ___ Chef.",
        options: ["der", "dem", "den", "des"],
        answer: 2,
        explanation: "für always takes the Akkusativ: für den Chef.",
      },
      {
        prompt: "Können Sie ___ bitte zurückrufen?",
        options: ["ich", "mich", "mir", "mein"],
        answer: 1,
        explanation: "zurückrufen takes an Akkusativ object. The Akkusativ of ich is mich.",
      },
    ],
  },
  {
    slug: "dativ",
    title: "Dativ",
    question: "When do I say dem, der or den?",
    level: "A2",
    summary:
      "The dative is the case for the person who receives something, and after words like mit, bei and nach. Learn the endings with examples from work.",
    sections: [
      {
        heading: "What is the Dativ?",
        body: [
          "The Dativ usually marks the **person who receives** something or who an action is for: the indirect object. To find it, ask **Wem?** (to whom?).",
          "In \"Ich gebe dem Patienten die Tablette\" (I give the patient the tablet), ask: To whom do I give it? To the patient. So **dem Patienten** is in the Dativ, and **die Tablette** (what?) is in the Akkusativ.",
        ],
      },
      {
        heading: "The Dativ endings",
        body: [
          "In the Dativ, every gender changes. Masculine and neuter become **dem / einem**, feminine becomes **der / einer**, and plural becomes **den**. In the plural, the noun also gets an **-n** if it doesn't already end in -n or -s.",
        ],
        table: {
          head: ["", "Nominativ", "Dativ"],
          rows: [
            ["Masculine", "der / ein", "**dem** / **einem**"],
            ["Feminine", "die / eine", "**der** / **einer**"],
            ["Neuter", "das / ein", "**dem** / **einem**"],
            ["Plural", "die / –", "**den** (+ -n)"],
          ],
        },
        examples: [
          { de: "Ich gebe **dem** Patienten die Tablette.", en: "I give the patient the tablet." },
          { de: "Die Pflegerin hilft **der** Bewohnerin.", en: "The carer helps the resident." },
          { de: "Ich zeige **dem** Azubi die Küche.", en: "I show the trainee the kitchen." },
          { de: "Wir bringen **den** Kindern das Essen.", en: "We bring the children the food. (plural: Kinder → Kindern)" },
        ],
        tip: "Some masculine nouns for people add -en in the Dativ and Akkusativ: der Patient → dem Patienten, der Kollege → dem Kollegen.",
      },
      {
        heading: "Verbs that take the Dativ",
        body: [
          "A few common verbs always take the Dativ, even with only one object: **helfen, danken, antworten, gehören, gefallen, passen, schmecken** and **wehtun**.",
        ],
        examples: [
          { de: "Das Werkzeug gehört **dem** Meister.", en: "The tool belongs to the master craftsman." },
          { de: "Schmeckt **Ihnen** das Essen?", en: "Do you like the food?" },
          { de: "Wo tut es **Ihnen** weh?", en: "Where does it hurt?" },
        ],
      },
      {
        heading: "Prepositions with the Dativ",
        body: [
          "After these prepositions, always use the Dativ: **aus, bei, mit, nach, seit, von, zu**. Some are often joined with the article: bei dem → **beim**, von dem → **vom**, zu dem → **zum**, zu der → **zur**.",
        ],
        examples: [
          { de: "Ich fahre mit **dem** Bus zur Arbeit.", en: "I go to work by bus." },
          { de: "Ich arbeite seit **einem** Jahr bei **einer** Firma in München.", en: "I've worked at a company in Munich for a year." },
          { de: "Nach **der** Schicht gehe ich nach Hause.", en: "After the shift, I go home." },
          { de: "Der Elektriker arbeitet mit **einem** Messgerät.", en: "The electrician works with a measuring device." },
        ],
      },
      {
        heading: "Pronouns in the Dativ",
        body: ["These are the forms you hear most at work, especially mir and Ihnen."],
        table: {
          head: ["Nominativ", "Dativ", "Example"],
          rows: [
            ["ich", "**mir**", "Können Sie **mir** helfen?"],
            ["du", "**dir**", "Ich zeige **dir** die Station."],
            ["er / es", "**ihm**", "Ich gebe **ihm** das Formular."],
            ["sie", "**ihr**", "Das Kleid gefällt **ihr**."],
            ["wir", "**uns**", "Bitte schreiben Sie **uns** eine E-Mail."],
            ["Sie (formal)", "**Ihnen**", "Wie geht es **Ihnen**?"],
          ],
        },
        tip: "Ask \"Wem?\" for the person. Ask \"Wen oder was?\" for the thing: that one is Akkusativ.",
      },
    ],
    questions: [
      {
        prompt: "Ich helfe ___ Kollegin.",
        options: ["die", "der", "dem", "den"],
        answer: 1,
        explanation: "helfen takes the Dativ, and die Kollegin is feminine: der Kollegin.",
      },
      {
        prompt: "Der Elektriker arbeitet mit ___ Schraubenzieher.",
        options: ["den", "der", "dem", "das"],
        answer: 2,
        explanation: "mit always takes the Dativ, and der Schraubenzieher is masculine: dem Schraubenzieher.",
      },
      {
        prompt: "Können Sie ___ bitte helfen?",
        options: ["mich", "mir", "ich", "mein"],
        answer: 1,
        explanation: "helfen takes the Dativ. The Dativ of ich is mir.",
      },
      {
        prompt: "Ich gebe ___ Kind ein Pflaster.",
        options: ["das", "den", "dem", "der"],
        answer: 2,
        explanation: "Who gets the plaster? The child (Wem?). das Kind is neuter: dem Kind.",
      },
      {
        prompt: "Nach ___ Arbeit trinke ich einen Kaffee.",
        options: ["die", "der", "dem", "den"],
        answer: 1,
        explanation: "nach always takes the Dativ, and die Arbeit is feminine: der Arbeit.",
      },
    ],
  },
];

export function grammarTopicPath(slug: string): string {
  return `${GRAMMAR_PATH}/${slug}`;
}

export function getGrammarTopic(
  slug: string
): { topic: GrammarTopic; next: GrammarTopic | null } | null {
  const i = GRAMMAR_TOPICS.findIndex((t) => t.slug === slug);
  if (i === -1) return null;
  return { topic: GRAMMAR_TOPICS[i], next: GRAMMAR_TOPICS[i + 1] ?? null };
}

export function allGrammarTopicParams(): { topic: string }[] {
  return GRAMMAR_TOPICS.map((t) => ({ topic: t.slug }));
}

/** Split text on **bold** markers: odd-indexed parts are bold. */
export function splitBold(text: string): string[] {
  return text.split("**");
}
