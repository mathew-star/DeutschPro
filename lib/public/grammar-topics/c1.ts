import type { GrammarTopic } from "@/lib/public/grammar";

/** C1 topics. Bold markers (**…**) highlight the grammar point. */
export const C1_TOPICS: GrammarTopic[] = [
  {
    slug: "nominal-style",
    title: "Nominal style: formal written German",
    question: "Why do official texts sound so heavy?",
    level: "C1",
    summary:
      "Formal German packs information into nouns: Nach Abschluss der Untersuchung… Learn to read it, and to switch between verbal and nominal style.",
    sections: [
      {
        heading: "Verbal style vs nominal style",
        body: [
          "Speech uses **verbs and clauses**. Official letters, guidelines and reports use **nouns and prepositions**.",
          "At C1, you should be able to switch both ways: understand nominal style, and use it in formal writing.",
        ],
        table: {
          head: ["Verbal (spoken)", "Nominal (written)"],
          rows: [
            ["Wenn Sie den Antrag abgeben, …", "Bei Abgabe des Antrags …"],
            ["Nachdem die Untersuchung abgeschlossen ist, …", "Nach Abschluss der Untersuchung …"],
            ["Weil zu wenig Personal da ist, …", "Aufgrund des Personalmangels …"],
            ["Damit die Qualität gesichert wird, …", "Zur Sicherung der Qualität …"],
            ["Obwohl es Probleme gab, …", "Trotz der Probleme …"],
          ],
        },
      },
      {
        heading: "Prepositions that replace clauses",
        body: [
          "wenn → **bei**, nachdem → **nach**, bevor → **vor**, weil → **wegen / aufgrund**, obwohl → **trotz**, damit / um zu → **zur / zum**, während → **während**.",
        ],
        examples: [
          {
            de: "**Bei Rückfragen** wenden Sie sich an die Stationsleitung.",
            en: "If you have any questions, please contact the ward manager.",
          },
          {
            de: "**Zur Vermeidung** von Infektionen sind Handschuhe zu tragen.",
            en: "Gloves must be worn to avoid infections.",
          },
        ],
        tip: "To read a heavy sentence, turn each noun back into a verb: Abgabe → abgeben, Sicherung → sichern.",
      },
    ],
    questions: [
      {
        prompt: "„Nachdem der Patient entlassen wurde, …“ in nominal style:",
        options: [
          "Nach der Entlassung des Patienten …",
          "Nach dem Entlassen den Patienten …",
          "Bei Entlassung von Patient …",
        ],
        answer: 0,
        explanation: "nachdem → nach; entlassen → die Entlassung; object → genitive.",
      },
      {
        prompt: "„___ des schlechten Wetters fiel der Ausflug aus.“ (weil)",
        options: ["Aufgrund", "Bei", "Zur"],
        answer: 0,
        explanation: "weil → aufgrund / wegen + genitive.",
      },
      {
        prompt: "„Wenn Fragen auftreten, …“ in nominal style:",
        options: ["Bei Fragen …", "Zu Fragen …", "Nach Fragen …"],
        answer: 0,
        explanation: "wenn → bei.",
      },
      {
        prompt: "„Zur Verbesserung der Abläufe …“ means:",
        options: [
          "Because the processes improved…",
          "In order to improve the processes…",
          "After the processes were improved…",
        ],
        answer: 1,
        explanation: "zur + noun replaces um … zu / damit (purpose).",
      },
      {
        prompt: "„Trotz der Verspätung …“ in verbal style:",
        options: [
          "Weil es eine Verspätung gab, …",
          "Obwohl es eine Verspätung gab, …",
          "Nachdem es eine Verspätung gab, …",
        ],
        answer: 1,
        explanation: "trotz ↔ obwohl.",
      },
    ],
  },
  {
    slug: "passive-alternatives",
    title: "Passive alternatives: sich lassen, sein + zu",
    question: "What do Das lässt sich ändern and Das ist zu beachten mean?",
    level: "C1",
    summary:
      "Formal German often replaces passive with modal: sich lassen (can be done), sein + zu (must / can be done), and adjectives in -bar.",
    sections: [
      {
        heading: "Three alternatives",
        table: {
          head: ["Form", "Meaning", "Example", "Passive equivalent"],
          rows: [
            ["sich lassen + infinitive", "can be done", "Das Problem lässt sich lösen.", "kann gelöst werden"],
            ["sein + zu + infinitive", "must / can be done", "Die Regeln sind zu beachten.", "müssen beachtet werden"],
            ["-bar / -lich", "can be done", "Das Gerät ist reparierbar.", "kann repariert werden"],
          ],
        },
        body: ["You will meet these in instructions, guidelines and official letters."],
      },
      {
        heading: "sein + zu: must or can?",
        body: [
          "**sein + zu** usually means **must** in rules and instructions, and **can** in other contexts. The context decides.",
        ],
        examples: [
          {
            de: "Der Antrag **ist** bis Freitag **einzureichen**.",
            en: "The application must be submitted by Friday.",
          },
          { de: "Die Schmerzen **sind** gut **zu behandeln**.", en: "The pain can be treated well." },
          { de: "Der Fehler **lässt sich** leicht **beheben**.", en: "The error can be fixed easily." },
        ],
        tip: "In instructions, ist zu … = you must. Read it as a rule.",
      },
    ],
    questions: [
      {
        prompt: "„Die Tür lässt sich nicht öffnen“ means:",
        options: ["The door can't be opened.", "Don't let the door open.", "The door doesn't want to open."],
        answer: 0,
        explanation: "sich lassen + infinitive = can be done.",
      },
      {
        prompt: "„Die Hygieneregeln sind einzuhalten“ means:",
        options: ["The rules can be followed.", "The rules must be followed.", "The rules were followed."],
        answer: 1,
        explanation: "In rules, sein + zu means must.",
      },
      {
        prompt: "„Das Gerät ist nicht ___.“ (cannot be repaired)",
        options: ["reparierbar", "repariert", "zu reparierend"],
        answer: 0,
        explanation: "-bar = can be done: reparierbar.",
      },
      {
        prompt: "Passive equivalent of „Das lässt sich ändern“:",
        options: ["Das muss geändert werden.", "Das kann geändert werden.", "Das wurde geändert."],
        answer: 1,
        explanation: "sich lassen = kann … werden.",
      },
      {
        prompt: "„Die Formulare sind bis Montag ___.“",
        options: ["abzugeben", "abgegeben", "abgeben zu"],
        answer: 0,
        explanation: "Separable verb with zu: abzugeben.",
      },
    ],
  },
  {
    slug: "extended-attributes",
    title: "Long participle phrases",
    question: "How do I read die von der Klinik neu eingeführten Regeln?",
    level: "C1",
    summary:
      "Long attributes before a noun pack a whole relative clause between article and noun. Learn to unpack them, and to write simple ones.",
    sections: [
      {
        heading: "How they are built",
        body: [
          "Article … [extra information] … participle with ending … **noun**. The article and the noun can be far apart.",
          "Read it in this order: 1) article + noun, 2) the participle, 3) the rest.",
        ],
        examples: [
          { de: "die **von der Klinik neu eingeführten** Regeln", en: "the rules newly introduced by the clinic" },
          {
            de: "der **seit drei Tagen über Schmerzen klagende** Patient",
            en: "the patient who has been complaining of pain for three days",
          },
          { de: "eine **nur schwer zu lösende** Aufgabe", en: "a task that is very hard to solve" },
        ],
      },
      {
        heading: "Unpacking into a relative clause",
        table: {
          head: ["Attribute", "Relative clause"],
          rows: [
            ["die gestern gelieferten Geräte", "die Geräte, die gestern geliefert wurden"],
            ["der ständig steigende Bedarf", "der Bedarf, der ständig steigt"],
            ["die zu beachtenden Hinweise", "die Hinweise, die beachtet werden müssen"],
          ],
        },
        body: ["zu + Partizip I (zu beachtend) means must / can be done, like sein + zu."],
        tip: "In your own writing, one short attribute is fine. For anything longer, a relative clause is clearer.",
      },
    ],
    questions: [
      {
        prompt: "„die vom Arzt verordneten Medikamente“ =",
        options: [
          "die Medikamente, die der Arzt verordnet hat",
          "die Medikamente, die den Arzt verordnen",
          "der Arzt, der Medikamente verordnet",
        ],
        answer: 0,
        explanation: "Partizip II, passive: the medication prescribed by the doctor.",
      },
      {
        prompt: "„die noch zu erledigenden Aufgaben“ =",
        options: ["the tasks already done", "the tasks still to be done", "the tasks being done now"],
        answer: 1,
        explanation: "zu + Partizip I = must still be done.",
      },
      {
        prompt: "Which noun does the article belong to? „der im zweiten Stock arbeitende Techniker“",
        options: ["Stock", "Techniker", "arbeitende"],
        answer: 1,
        explanation: "der … Techniker; im zweiten Stock arbeitende is the attribute.",
      },
      {
        prompt: "„der seit Jahren wachsende Markt“ =",
        options: [
          "der Markt, der seit Jahren wächst",
          "der Markt, der seit Jahren gewachsen wurde",
          "der Markt wächst nicht",
        ],
        answer: 0,
        explanation: "Partizip I = ongoing, active: der seit Jahren wächst.",
      },
      {
        prompt: "Turn into an attribute: „die Proben, die heute entnommen wurden“",
        options: ["die heute entnommenen Proben", "die heute entnehmenden Proben", "die Proben heute entnommen"],
        answer: 0,
        explanation: "Passive, finished: Partizip II with ending: entnommenen.",
      },
    ],
  },
  {
    slug: "funktionsverbgefuege",
    title: "Noun-verb phrases",
    question: "What are zur Verfügung stellen and in Frage kommen?",
    level: "C1",
    summary:
      "Fixed phrases made of a noun and a weak verb (stellen, kommen, nehmen, bringen) replace simple verbs in formal German.",
    sections: [
      {
        heading: "Common phrases",
        body: ["The meaning is in the **noun**; the verb is almost empty. Learn them as fixed expressions."],
        table: {
          head: ["Phrase", "Simple verb", "Meaning"],
          rows: [
            ["zur Verfügung stellen", "bereitstellen", "to provide"],
            ["in Frage kommen", "möglich sein", "to be an option"],
            ["eine Entscheidung treffen", "entscheiden", "to make a decision"],
            ["in Anspruch nehmen", "nutzen", "to make use of"],
            ["zur Sprache bringen", "ansprechen", "to raise (a topic)"],
            ["Kritik üben", "kritisieren", "to criticise"],
            ["in Kraft treten", "gültig werden", "to come into force"],
            ["zum Ausdruck bringen", "ausdrücken", "to express"],
          ],
        },
      },
      {
        heading: "In context",
        body: ["They are typical for official letters, contracts, meetings and C1 writing tasks."],
        examples: [
          {
            de: "Die Klinik **stellt** Ihnen eine Wohnung **zur Verfügung**.",
            en: "The clinic provides you with a flat.",
          },
          { de: "Diese Stelle **kommt** für mich nicht **in Frage**.", en: "This job isn't an option for me." },
          {
            de: "Die neue Regelung **tritt** am 1. Januar **in Kraft**.",
            en: "The new rule comes into force on 1 January.",
          },
        ],
        tip: "Use them in formal emails and essays. In speech, the simple verb usually sounds more natural.",
      },
    ],
    questions: [
      {
        prompt: "Wir müssen bis Freitag eine Entscheidung ___.",
        options: ["treffen", "machen", "stellen"],
        answer: 0,
        explanation: "eine Entscheidung treffen.",
      },
      {
        prompt: "Der Arbeitgeber stellt die Arbeitskleidung zur ___.",
        options: ["Verfügung", "Sprache", "Frage"],
        answer: 0,
        explanation: "zur Verfügung stellen = to provide.",
      },
      {
        prompt: "„Das kommt nicht in Frage“ means:",
        options: ["That's out of the question.", "That's a good question.", "Please ask."],
        answer: 0,
        explanation: "in Frage kommen = to be an option; nicht → out of the question.",
      },
      {
        prompt: "Ich möchte ein Problem zur ___ bringen.",
        options: ["Sprache", "Verfügung", "Kraft"],
        answer: 0,
        explanation: "zur Sprache bringen = to raise a topic.",
      },
      {
        prompt: "Simple verb for „in Anspruch nehmen“:",
        options: ["nutzen", "anfragen", "nehmen"],
        answer: 0,
        explanation: "in Anspruch nehmen = to make use of, nutzen.",
      },
    ],
  },
  {
    slug: "cohesion",
    title: "Linking ideas across a text",
    question: "How do I make a long text flow?",
    level: "C1",
    summary:
      "C1 texts are judged on how well they connect: referring back, structuring arguments and choosing the right connector.",
    sections: [
      {
        heading: "Structure your argument",
        table: {
          head: ["Function", "Expressions"],
          rows: [
            ["Introduce", "Zunächst …, Einerseits …, Was … betrifft, …"],
            ["Add", "Darüber hinaus …, Außerdem …, Hinzu kommt, dass …"],
            ["Contrast", "Andererseits …, Dagegen …, Im Gegensatz dazu …"],
            ["Concede", "Zwar … , aber …, Dennoch …, Allerdings …"],
            ["Conclude", "Folglich …, Somit …, Zusammenfassend lässt sich sagen, dass …"],
          ],
        },
        body: ["Most of these take position 1, so the verb follows straight after: Darüber hinaus **ist** …"],
      },
      {
        heading: "Refer back instead of repeating",
        body: [
          "Use pronouns, **dies / diese**, and da-words to point back to what you said. Vary your nouns: der Patient → der 80-Jährige → er.",
        ],
        examples: [
          {
            de: "Viele Kliniken suchen Personal. **Dies** führt zu langen Wartezeiten.",
            en: "Many clinics are looking for staff. This leads to long waiting times.",
          },
          {
            de: "Die Digitalisierung spart Zeit. **Dagegen** steigen die Kosten.",
            en: "Digitalisation saves time. On the other hand, costs are rising.",
          },
          { de: "**Zusammenfassend lässt sich sagen, dass** …", en: "In summary, it can be said that…" },
        ],
        tip: "Plan your text in four steps: introduce, argue for, argue against, conclude. Give each step one connector.",
      },
    ],
    questions: [
      {
        prompt: "Which connector adds a point?",
        options: ["Darüber hinaus", "Dagegen", "Folglich"],
        answer: 0,
        explanation: "Darüber hinaus = furthermore.",
      },
      {
        prompt: "Darüber hinaus ___ die Arbeitszeiten flexibel.",
        options: ["sind", "die sind", "sie sind"],
        answer: 0,
        explanation: "The connector takes position 1, so the verb comes next.",
      },
      {
        prompt: "Which expression concludes a text?",
        options: ["Zusammenfassend lässt sich sagen", "Einerseits", "Hinzu kommt"],
        answer: 0,
        explanation: "Zusammenfassend lässt sich sagen = in summary.",
      },
      {
        prompt: "„Die Löhne steigen. ___ wird die Stelle attraktiver.“",
        options: ["Dadurch", "Obwohl", "Dennoch"],
        answer: 0,
        explanation: "dadurch = as a result of this.",
      },
      {
        prompt: "Which word refers back to the previous sentence?",
        options: ["Dies", "Zunächst", "Einerseits"],
        answer: 0,
        explanation: "dies points back to what was just said.",
      },
    ],
  },
];
