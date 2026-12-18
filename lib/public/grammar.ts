/**
 * Grammar guide: short, plain-English explanations of German grammar with
 * examples from German workplaces and five check questions per topic.
 *
 * Text fields may mark words with **double asterisks**; pages render them bold.
 */

import { A1_TOPICS } from "@/lib/public/grammar-topics/a1";
import { A2_TOPICS } from "@/lib/public/grammar-topics/a2";
import { B1_TOPICS } from "@/lib/public/grammar-topics/b1";
import { B2_TOPICS } from "@/lib/public/grammar-topics/b2";
import { C1_TOPICS } from "@/lib/public/grammar-topics/c1";

export type GrammarLevel = "A1" | "A2" | "B1" | "B2" | "C1";

export const GRAMMAR_LEVELS: GrammarLevel[] = ["A1", "A2", "B1", "B2", "C1"];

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
  /** Search result title, when people search for the topic in other words than its title. */
  seoTitle?: string;
  /** Search result description, used instead of the summary when set. */
  seoDescription?: string;
  sections: GrammarSection[];
  questions: GrammarQuestion[];
}

export const GRAMMAR_PATH = "/grammar";

const CORE_TOPICS: GrammarTopic[] = [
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
        body: ["You can't guess every gender, but many endings follow a rule. These are worth learning first."],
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
        body: ["German joins words together. The **last** word gives the gender of the whole word."],
        examples: [
          { de: "**das** Krankenhaus (krank + **das** Haus)", en: "the hospital" },
          { de: "**der** Blutdruck (Blut + **der** Druck)", en: "the blood pressure" },
          { de: "**die** Arbeitskleidung (Arbeit + **die** Kleidung)", en: "the work clothes" },
          { de: "**das** Messgerät (messen + **das** Gerät)", en: "the measuring device" },
        ],
        tip: 'Always learn a new noun with its article, as one unit: not "Spritze" but "die Spritze".',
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
    slug: "word-order",
    title: "Word order",
    question: "Where does the verb go?",
    level: "A1",
    summary:
      "In a German sentence the verb is always the second part. Learn where the verb goes in statements and questions, and why some verbs go to the end.",
    sections: [
      {
        heading: "The verb is always in position 2",
        body: [
          "In a normal German sentence, the conjugated verb is always the **second part**. The first part can be the subject, a time or a place. If something else comes first, the subject moves to **after the verb**.",
        ],
        table: {
          head: ["Position 1", "Verb", "The rest"],
          rows: [
            ["Ich", "**arbeite**", "heute im Krankenhaus."],
            ["Heute", "**arbeite**", "ich im Krankenhaus."],
            ["Im Krankenhaus", "**arbeite**", "ich heute."],
            ["Um 6 Uhr", "**beginnt**", "die Frühschicht."],
          ],
        },
        tip: 'A part can be more than one word: "Im Krankenhaus" and "Um 6 Uhr" each count as one part.',
      },
      {
        heading: "Two-part verbs: the second part goes to the end",
        body: [
          "Some verbs come in two parts. The first part stays in position 2 and the second part goes to the **very end**. This happens with modal verbs, the Perfekt and separable verbs.",
        ],
        examples: [
          { de: "Ich **muss** heute länger **arbeiten**.", en: "I have to work longer today. (modal verb)" },
          { de: "Der Patient **hat** gut **geschlafen**.", en: "The patient slept well. (Perfekt)" },
          { de: "Die Schicht **fängt** um 6 Uhr **an**.", en: "The shift starts at 6. (anfangen)" },
          {
            de: "Der Elektriker **schaltet** den Strom **aus**.",
            en: "The electrician switches off the power. (ausschalten)",
          },
        ],
      },
      {
        heading: "Questions",
        body: [
          "With a question word (wer, was, wann, wo, wie, warum…), the question word comes first and the verb is still second.",
          "For a yes/no question, the **verb comes first**.",
        ],
        examples: [
          { de: "Wann **beginnt** Ihre Schicht?", en: "When does your shift start?" },
          { de: "Wo **liegt** das Werkzeug?", en: "Where is the tool?" },
          { de: "**Haben** Sie Schmerzen?", en: "Are you in pain?" },
          { de: "**Können** Sie mir helfen?", en: "Can you help me?" },
        ],
      },
      {
        heading: "Time, manner, place",
        body: ["When a sentence has several details, a good order is: **when**, then **how**, then **where**."],
        examples: [
          { de: "Ich fahre **morgen** **mit dem Bus** **zur Arbeit**.", en: "I'm going to work by bus tomorrow." },
          {
            de: "Der Lieferant kommt **morgen früh** **mit dem Lkw** **zum Restaurant**.",
            en: "The supplier is coming to the restaurant by lorry tomorrow morning.",
          },
        ],
        tip: "Count the parts: find the verb and check it's the second part. This one rule fixes most word order mistakes.",
      },
    ],
    questions: [
      {
        prompt: "Which sentence is correct?",
        options: ["Heute ich arbeite bis 22 Uhr.", "Heute arbeite ich bis 22 Uhr.", "Heute arbeite bis 22 Uhr ich."],
        answer: 1,
        explanation: "Heute is the first part, so the verb (arbeite) comes second and ich comes after it.",
      },
      {
        prompt: "Which sentence is correct?",
        options: ["Ich muss den Verband wechseln.", "Ich muss wechseln den Verband.", "Ich wechseln muss den Verband."],
        answer: 0,
        explanation: "The modal verb muss is in position 2 and the second verb (wechseln) goes to the end.",
      },
      {
        prompt: "Which yes/no question is correct?",
        options: ["Schmerzen Sie haben?", "Sie Schmerzen haben?", "Haben Sie Schmerzen?"],
        answer: 2,
        explanation: "In a yes/no question the verb comes first: Haben Sie Schmerzen?",
      },
      {
        prompt: "Die Schicht ___ um 6 Uhr ___.",
        options: ["fängt … an", "anfängt … –", "an … fängt"],
        answer: 0,
        explanation: "anfangen is a separable verb: fängt stays in position 2 and an goes to the end.",
      },
      {
        prompt: "Which sentence is correct?",
        options: [
          "Gestern der Koch hat die Suppe gekocht.",
          "Gestern hat der Koch die Suppe gekocht.",
          "Gestern hat gekocht der Koch die Suppe.",
        ],
        answer: 1,
        explanation: "Gestern is first, hat is second, and the Partizip gekocht goes to the end.",
      },
    ],
  },
  {
    slug: "modal-verbs",
    title: "Modal verbs",
    question: "How do I use können, müssen and dürfen?",
    level: "A1",
    summary:
      "Modal verbs say what you can, must, may or want to do. Learn their forms, where the second verb goes, and the difference between müssen nicht and nicht dürfen.",
    sections: [
      {
        heading: "What modal verbs mean",
        body: [
          "Modal verbs add a meaning to another verb: ability, need, permission or wish. You hear them all day at work.",
        ],
        table: {
          head: ["Verb", "Meaning", "Example"],
          rows: [
            ["können", "can, be able to", "Ich **kann** gut Deutsch sprechen."],
            ["müssen", "must, have to", "Ich **muss** um 6 Uhr anfangen."],
            ["dürfen", "may, be allowed to", "Sie **dürfen** jetzt aufstehen."],
            ["sollen", "should (someone else wants it)", "Der Arzt sagt, Sie **sollen** viel trinken."],
            ["wollen", "want to", "Ich **will** die B1-Prüfung machen."],
            ["möchten", "would like to (polite)", "Ich **möchte** einen Termin machen."],
          ],
        },
      },
      {
        heading: "The forms",
        body: [
          "Modal verbs are irregular in the singular. **ich** and **er/sie/es** have the same form, with no -t at the end. **wir**, **sie** (they) and **Sie** (formal you) all use the infinitive.",
        ],
        table: {
          head: ["Verb", "ich, er", "du", "wir, Sie"],
          rows: [
            ["können", "kann", "kannst", "können"],
            ["müssen", "muss", "musst", "müssen"],
            ["dürfen", "darf", "darfst", "dürfen"],
            ["sollen", "soll", "sollst", "sollen"],
            ["wollen", "will", "willst", "wollen"],
            ["möchten", "möchte", "möchtest", "möchten"],
          ],
        },
      },
      {
        heading: "The second verb goes to the end",
        body: [
          "The modal verb is in position 2. The other verb stays in the infinitive and goes to the **end** of the sentence.",
        ],
        examples: [
          { de: "Sie **dürfen** heute nichts **essen**.", en: "You aren't allowed to eat anything today." },
          { de: "Ich **kann** morgen leider nicht **kommen**.", en: "Unfortunately I can't come tomorrow." },
          { de: "Wir **müssen** zuerst die Maschine **ausschalten**.", en: "We have to switch off the machine first." },
          { de: "**Können** Sie mir bitte **helfen**?", en: "Can you help me, please?" },
        ],
      },
      {
        heading: "müssen nicht or nicht dürfen?",
        body: [
          "Be careful, this one is important for safety. **nicht müssen** means you don't have to: it's not necessary. **nicht dürfen** means you must not: it's forbidden.",
        ],
        examples: [
          { de: "Sie **müssen nicht** warten.", en: "You don't have to wait." },
          { de: "Sie **dürfen** hier **nicht** rauchen.", en: "You must not smoke here." },
          {
            de: "Man **darf** die Leitung **nicht** unter Spannung berühren.",
            en: "You must not touch the cable while it's live.",
          },
        ],
        tip: '"Must not" in English is "nicht dürfen" in German, not "nicht müssen".',
      },
    ],
    questions: [
      {
        prompt: "Der Patient ___ heute nichts essen. Er hat morgen eine Operation.",
        options: ["darf", "möchte", "kann"],
        answer: 0,
        explanation: "He isn't allowed to eat: nicht dürfen (here: darf nichts).",
      },
      {
        prompt: "Ich ___ leider nicht kommen. Ich bin krank.",
        options: ["darf", "kann", "soll"],
        answer: 1,
        explanation: "I'm not able to come because I'm ill: können.",
      },
      {
        prompt: "Du ___ vor der Arbeit die Hände waschen.",
        options: ["muss", "musst", "müssen"],
        answer: 1,
        explanation: "The du form of müssen is musst.",
      },
      {
        prompt: "Which sentence is correct?",
        options: ["Ich kann sprechen gut Deutsch.", "Ich sprechen kann gut Deutsch.", "Ich kann gut Deutsch sprechen."],
        answer: 2,
        explanation: "kann is in position 2 and the second verb sprechen goes to the end.",
      },
      {
        prompt: "Sie ___ hier nicht rauchen. Das ist verboten.",
        options: ["müssen", "dürfen", "wollen"],
        answer: 1,
        explanation:
          "It's forbidden, so use nicht dürfen. \"Sie müssen nicht rauchen\" would mean you don't have to smoke.",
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
          'In "Ich messe den Blutdruck" (I measure the blood pressure), ask: What do I measure? The blood pressure. So **den Blutdruck** is in the Akkusativ.',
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
        tip: 'Ask "Wen oder was?". If the answer is a masculine word, the article becomes den or einen.',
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
          'In "Ich gebe dem Patienten die Tablette" (I give the patient the tablet), ask: To whom do I give it? To the patient. So **dem Patienten** is in the Dativ, and **die Tablette** (what?) is in the Akkusativ.',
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
          {
            de: "Wir bringen **den** Kindern das Essen.",
            en: "We bring the children the food. (plural: Kinder → Kindern)",
          },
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
          {
            de: "Ich arbeite seit **einem** Jahr bei **einer** Firma in München.",
            en: "I've worked at a company in Munich for a year.",
          },
          { de: "Nach **der** Schicht gehe ich nach Hause.", en: "After the shift, I go home." },
          {
            de: "Der Elektriker arbeitet mit **einem** Messgerät.",
            en: "The electrician works with a measuring device.",
          },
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
        tip: 'Ask "Wem?" for the person. Ask "Wen oder was?" for the thing: that one is Akkusativ.',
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
  {
    slug: "perfekt",
    title: "Perfekt",
    question: "How do I talk about the past?",
    level: "A2",
    summary:
      "The Perfekt is how Germans talk about the past when they speak. Learn haben or sein plus the Partizip, how to build the Partizip, and when to use sein.",
    sections: [
      {
        heading: "What is the Perfekt?",
        body: [
          "When Germans **speak** about the past, they mostly use the Perfekt. It has two parts: **haben** or **sein** in position 2, and the **Partizip II** at the end.",
          "You need it every day at work, for example at a handover: what happened, what you did, what the patient or customer said.",
        ],
        examples: [
          { de: "Ich **habe** den Verband **gewechselt**.", en: "I changed the dressing." },
          { de: "Herr Weber **hat** gut **geschlafen**.", en: "Mr Weber slept well." },
          { de: "Der Patient **ist** heute Nacht **gestürzt**.", en: "The patient fell last night." },
        ],
      },
      {
        heading: "How to build the Partizip II",
        body: [
          "Regular verbs take **ge- … -t**. Many common irregular verbs take **ge- … -en**, often with a vowel change, so learn them with the verb. Separable verbs put **ge** in the middle. Verbs ending in **-ieren** and verbs starting with **be-, ver-, er-** take no ge- at all.",
        ],
        table: {
          head: ["Type", "Infinitive", "Partizip II"],
          rows: [
            ["Regular: ge- … -t", "machen, arbeiten", "**gemacht**, **gearbeitet**"],
            ["Irregular: ge- … -en", "schlafen, nehmen, essen", "**geschlafen**, **genommen**, **gegessen**"],
            ["Separable: ge in the middle", "anrufen, aufräumen", "**angerufen**, **aufgeräumt**"],
            ["-ieren: no ge-", "kontrollieren, reparieren", "**kontrolliert**, **repariert**"],
            ["be-, ver-, er-: no ge-", "bestellen, verbinden, erklären", "**bestellt**, **verbunden**, **erklärt**"],
          ],
        },
      },
      {
        heading: "haben or sein?",
        body: [
          "Most verbs use **haben**. Use **sein** with verbs of **movement from one place to another** (gehen, kommen, fahren, fallen) and **change of state** (aufstehen, aufwachen, einschlafen, sterben). **sein**, **bleiben** and **passieren** also take sein.",
        ],
        examples: [
          { de: "Ich **bin** mit dem Bus **gekommen**.", en: "I came by bus." },
          { de: "Was **ist** **passiert**?", en: "What happened?" },
          { de: "Die Bewohnerin **ist** um 3 Uhr **aufgewacht**.", en: "The resident woke up at 3 o'clock." },
          { de: "Der Elektriker **hat** die Lampe **repariert**.", en: "The electrician repaired the lamp." },
        ],
        tip: "Ask: did someone or something move from A to B, or change state? Then use sein. Otherwise use haben.",
      },
      {
        heading: "A handover in the Perfekt",
        body: ["This is how a short report at the end of a shift sounds."],
        examples: [
          {
            de: "Herr Weber **hat** gut **geschlafen**. Er **hat** sein Frühstück **gegessen**.",
            en: "Mr Weber slept well. He ate his breakfast.",
          },
          {
            de: "Um 10 Uhr **ist** er allein zur Toilette **gegangen**.",
            en: "At 10 o'clock he went to the toilet on his own.",
          },
          {
            de: "Ich **habe** den Blutdruck **gemessen** und die Werte **dokumentiert**.",
            en: "I measured the blood pressure and documented the values.",
          },
        ],
      },
    ],
    questions: [
      {
        prompt: "Ich ___ den Verband gewechselt.",
        options: ["habe", "bin", "hat"],
        answer: 0,
        explanation: "wechseln takes haben, and the ich form is habe.",
      },
      {
        prompt: "Der Patient ___ gestern gestürzt.",
        options: ["hat", "ist", "habe"],
        answer: 1,
        explanation: "stürzen (to fall) is a movement, so it takes sein: ist gestürzt.",
      },
      {
        prompt: "Der Elektriker hat die Lampe ___.",
        options: ["gerepariert", "repariert", "reparieren"],
        answer: 1,
        explanation: "Verbs ending in -ieren take no ge-: repariert.",
      },
      {
        prompt: "Ich habe den Chef ___.",
        options: ["geanrufen", "anrufen", "angerufen"],
        answer: 2,
        explanation: "anrufen is separable, so ge goes in the middle: angerufen.",
      },
      {
        prompt: "Wir haben heute viel ___.",
        options: ["gearbeitet", "arbeitet", "gearbeiten"],
        answer: 0,
        explanation: "arbeiten is regular: ge- + arbeit + -et = gearbeitet.",
      },
    ],
  },
];

/** All lessons, ordered A1 → C1 so each lesson's "next" link stays at or just above its level. */
export const GRAMMAR_TOPICS: GrammarTopic[] = [
  ...CORE_TOPICS,
  ...A1_TOPICS,
  ...A2_TOPICS,
  ...B1_TOPICS,
  ...B2_TOPICS,
  ...C1_TOPICS,
].sort((a, b) => GRAMMAR_LEVELS.indexOf(a.level) - GRAMMAR_LEVELS.indexOf(b.level));

export function grammarTopicPath(slug: string): string {
  return `${GRAMMAR_PATH}/${slug}`;
}

export function getGrammarTopic(slug: string): { topic: GrammarTopic; next: GrammarTopic | null } | null {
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
