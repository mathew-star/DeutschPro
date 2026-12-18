import type { GrammarTopic } from "@/lib/public/grammar";

/** Extra A2 topics. Bold markers (**…**) highlight the grammar point. */
export const A2_TOPICS: GrammarTopic[] = [
  {
    slug: "two-way-prepositions",
    seoTitle: "in, an, auf: Dativ oder Akkusativ? Two-way prepositions (A2)",
    seoDescription:
      "in, an, auf, über, unter…: Dativ or Akkusativ? Akkusativ for movement (wohin?), Dativ for position (wo?). Simple rules, examples and a short quiz. Free.",
    title: "in, an, auf: Akkusativ or Dativ?",
    question: "Wohin or wo: which case do I use?",
    level: "A2",
    summary:
      "Nine prepositions take the Akkusativ for movement to a place (wohin?) and the Dativ for a position (wo?).",
    sections: [
      {
        heading: "The nine two-way prepositions",
        body: [
          "**in, an, auf, über, unter, vor, hinter, neben, zwischen** can take two cases.",
          "Ask **wohin?** (where to? movement) → **Akkusativ**. Ask **wo?** (where? position) → **Dativ**.",
        ],
        table: {
          head: ["", "wohin? → Akkusativ", "wo? → Dativ"],
          rows: [
            ["der Schrank", "Ich lege es in den Schrank.", "Es liegt im (in dem) Schrank."],
            ["die Station", "Ich gehe auf die Station.", "Ich bin auf der Station."],
            ["das Bett", "Ich lege den Patienten ins Bett.", "Der Patient liegt im Bett."],
            ["die Wand (an)", "Ich hänge das Bild an die Wand.", "Das Bild hängt an der Wand."],
          ],
        },
      },
      {
        heading: "Verb pairs help",
        body: [
          "Movement verbs (Akkusativ): **legen, stellen, setzen, hängen** (to put). Position verbs (Dativ): **liegen, stehen, sitzen, hängen** (to be somewhere).",
          "Short forms: in dem → **im**, an dem → **am**, in das → **ins**, an das → **ans**.",
        ],
        examples: [
          { de: "Stellen Sie die Flasche **auf den** Tisch.", en: "Put the bottle on the table." },
          { de: "Die Flasche steht **auf dem** Tisch.", en: "The bottle is on the table." },
        ],
        tip: "Movement with a destination = Akkusativ. Being in a place, or moving around inside it = Dativ.",
      },
    ],
    questions: [
      {
        prompt: "Ich lege die Handschuhe in ___ Schrank.",
        options: ["den", "dem", "der"],
        answer: 0,
        explanation: "legen = movement (wohin?), so Akkusativ: in den Schrank.",
      },
      {
        prompt: "Die Handschuhe liegen in ___ Schrank.",
        options: ["den", "dem", "die"],
        answer: 1,
        explanation: "liegen = position (wo?), so Dativ: in dem (im) Schrank.",
      },
      {
        prompt: "Ich arbeite heute auf ___ Station 3.",
        options: ["die", "der", "den"],
        answer: 1,
        explanation: "wo arbeite ich? Dativ, feminine: auf der Station.",
      },
      {
        prompt: "Wir gehen jetzt ___ Kantine.",
        options: ["in der", "in die", "im"],
        answer: 1,
        explanation: "wohin? Akkusativ, feminine: in die Kantine.",
      },
      {
        prompt: "Das Kabel hängt ___ Wand.",
        options: ["an die", "an der", "an den"],
        answer: 1,
        explanation: "Position: Dativ, feminine: an der Wand.",
      },
    ],
  },
  {
    slug: "praeteritum-basics",
    title: "Präteritum of sein, haben and modal verbs",
    question: "How do I say was, had, could, had to?",
    level: "A2",
    summary:
      "When speaking about the past, Germans use the Präteritum for sein, haben and modal verbs: ich war, ich hatte, ich musste.",
    sections: [
      {
        heading: "war and hatte",
        body: [
          "For most verbs you use the Perfekt in speech. But **sein** and **haben** are almost always used in the Präteritum.",
        ],
        table: {
          head: ["Person", "sein", "haben"],
          rows: [
            ["ich", "war", "hatte"],
            ["du", "warst", "hattest"],
            ["er / sie / es", "war", "hatte"],
            ["wir", "waren", "hatten"],
            ["ihr", "wart", "hattet"],
            ["sie / Sie", "waren", "hatten"],
          ],
        },
        examples: [
          { de: "Gestern **war** ich krank.", en: "I was ill yesterday." },
          { de: "Wir **hatten** viel Arbeit.", en: "We had a lot of work." },
        ],
      },
      {
        heading: "Modal verbs: -te endings, no umlaut",
        body: [
          "Modal verbs lose their umlaut and add **-te**: können → **konnte**, müssen → **musste**, dürfen → **durfte**, wollen → **wollte**, sollen → **sollte**, mögen → **mochte**.",
          "ich and er/sie/es have the same form: ich musste, er musste.",
        ],
        examples: [
          { de: "Ich **konnte** nicht kommen.", en: "I couldn't come." },
          { de: "Sie **musste** lange warten.", en: "She had to wait a long time." },
          { de: "Wir **durften** früher gehen.", en: "We were allowed to leave earlier." },
        ],
        tip: "In speech: Ich bin gestern gekommen (Perfekt), but Ich war gestern da (Präteritum).",
      },
    ],
    questions: [
      {
        prompt: "Letzte Woche ___ ich Urlaub.",
        options: ["hatte", "habte", "hat"],
        answer: 0,
        explanation: "haben in the Präteritum: ich hatte.",
      },
      {
        prompt: "Wo ___ du gestern?",
        options: ["warst", "wart", "war"],
        answer: 0,
        explanation: "sein, du-form: du warst.",
      },
      {
        prompt: "Er ___ am Wochenende arbeiten.",
        options: ["müsste", "musste", "muss"],
        answer: 1,
        explanation: "müssen in the Präteritum loses the umlaut: er musste.",
      },
      {
        prompt: "Wir ___ den Bus nicht finden.",
        options: ["konnten", "könnten", "können"],
        answer: 0,
        explanation: "können → konnten (past). könnten is Konjunktiv II.",
      },
      {
        prompt: "Die Patienten ___ sehr zufrieden.",
        options: ["war", "waren", "wart"],
        answer: 1,
        explanation: "sein, plural: sie waren.",
      },
    ],
  },
  {
    slug: "reflexive-verbs",
    title: "Reflexive verbs: sich",
    question: "Why do Germans say ich freue mich?",
    level: "A2",
    summary: "Verbs like sich waschen, sich freuen and sich beeilen need a reflexive pronoun that matches the subject.",
    sections: [
      {
        heading: "The reflexive pronoun",
        body: [
          "The pronoun refers back to the subject. It is the same as the Akkusativ pronoun, except **sich** for er, sie, es and Sie.",
        ],
        table: {
          head: ["Person", "Pronoun", "Example"],
          rows: [
            ["ich", "mich", "Ich wasche mich."],
            ["du", "dich", "Du beeilst dich."],
            ["er / sie / es", "sich", "Sie freut sich."],
            ["wir", "uns", "Wir treffen uns um 8."],
            ["ihr", "euch", "Ihr setzt euch."],
            ["sie / Sie", "sich", "Setzen Sie sich bitte."],
          ],
        },
      },
      {
        heading: "Common reflexive verbs",
        body: [
          "Learn these with **sich**: sich anziehen (get dressed), sich beeilen (hurry), sich erinnern an (remember), sich freuen auf/über (look forward to / be happy about), sich fühlen (feel), sich melden (get in touch), sich vorstellen (introduce oneself).",
        ],
        examples: [
          { de: "Wie **fühlen Sie sich** heute?", en: "How are you feeling today?" },
          { de: "Ich **stelle mich** kurz **vor**.", en: "Let me briefly introduce myself." },
          { de: "Bitte **melden Sie sich**, wenn Sie Schmerzen haben.", en: "Please let us know if you are in pain." },
        ],
        tip: "When the sentence also has an object, use the Dativ pronoun: Ich wasche mir die Hände.",
      },
    ],
    questions: [
      {
        prompt: "Ich freue ___ auf das Wochenende.",
        options: ["mich", "mir", "sich"],
        answer: 0,
        explanation: "ich → mich.",
      },
      {
        prompt: "Wie fühlt ___ der Patient?",
        options: ["ihn", "sich", "ihm"],
        answer: 1,
        explanation: "er (der Patient) → sich.",
      },
      {
        prompt: "Wir müssen ___ beeilen.",
        options: ["euch", "sich", "uns"],
        answer: 2,
        explanation: "The reflexive pronoun for wir is uns.",
      },
      {
        prompt: "Setzen Sie ___ bitte.",
        options: ["sich", "Sie", "ihnen"],
        answer: 0,
        explanation: "Formal Sie → sich.",
      },
      {
        prompt: "Ich wasche ___ die Hände.",
        options: ["mich", "mir", "mein"],
        answer: 1,
        explanation: "With another object (die Hände), use the Dativ: mir.",
      },
    ],
  },
  {
    slug: "weil-dass-wenn",
    title: "weil, dass, wenn",
    question: "Why does the verb go to the end?",
    level: "A2",
    summary:
      "After weil, dass, wenn, ob and other subordinating words, the conjugated verb moves to the end of the clause.",
    sections: [
      {
        heading: "Verb at the end",
        body: [
          "A subordinate clause starts with a word like **weil** (because), **dass** (that), **wenn** (if/when), **ob** (whether) or **als** (when, in the past). The **conjugated verb goes to the end**, and there is a comma before it.",
        ],
        examples: [
          {
            de: "Ich komme später, **weil** der Bus Verspätung **hat**.",
            en: "I'm coming later because the bus is late.",
          },
          { de: "Ich glaube, **dass** sie heute frei **hat**.", en: "I think that she's off today." },
          { de: "**Wenn** Sie Fragen **haben**, rufen Sie mich an.", en: "If you have questions, call me." },
          { de: "Ich weiß nicht, **ob** er Zeit **hat**.", en: "I don't know whether he has time." },
        ],
      },
      {
        heading: "Separable and modal verbs",
        body: [
          "A separable verb joins up again at the end: …, weil ich früh **aufstehe**.",
          "With a modal or a Perfekt, the conjugated verb is the very last word: …, weil ich arbeiten **muss**. …, weil ich krank gewesen **bin**.",
          "If the subordinate clause comes first, the main clause starts with the verb: **Wenn** es regnet, **nehme** ich den Bus.",
        ],
        tip: "weil and denn both mean because, but after denn the word order stays normal: …, denn ich bin krank.",
      },
    ],
    questions: [
      {
        prompt: "Ich bleibe zu Hause, weil ich krank ___.",
        options: ["bin", "bin ich", "ich bin"],
        answer: 0,
        explanation: "After weil, the verb goes to the end: weil ich krank bin.",
      },
      {
        prompt: "Ich hoffe, dass du morgen ___.",
        options: ["kommst", "kommen", "kommst du"],
        answer: 0,
        explanation: "dass sends the conjugated verb to the end: dass du morgen kommst.",
      },
      {
        prompt: "Wenn ich Zeit habe, ___ ich dich an.",
        options: ["ich rufe", "rufe", "rufe ich"],
        answer: 1,
        explanation: "The subordinate clause is position 1, so the verb follows straight after: rufe ich dich an.",
      },
      {
        prompt: "Sie fragt, ___ der Arzt heute kommt.",
        options: ["dass", "ob", "wenn"],
        answer: 1,
        explanation: "For a yes/no question in a subordinate clause, use ob (whether).",
      },
      {
        prompt: "…, weil ich heute länger arbeiten ___.",
        options: ["muss", "müssen", "musst"],
        answer: 0,
        explanation: "The modal verb is conjugated and goes last: arbeiten muss.",
      },
    ],
  },
  {
    slug: "comparison",
    title: "Comparison: größer, am größten",
    question: "How do I say bigger, the biggest?",
    level: "A2",
    summary: "Comparative with -er and als, superlative with am -sten, and the irregular forms gut, viel and gern.",
    sections: [
      {
        heading: "Comparative and superlative",
        body: [
          "Comparative: add **-er** and use **als** (than). Superlative: **am** + adjective + **-sten**.",
          "Many short adjectives add an umlaut: alt → **ä**lter, groß → gr**ö**ßer, jung → j**ü**nger, warm → w**ä**rmer.",
          "For equal things, use **so … wie**: Sie ist so alt wie ich.",
        ],
        table: {
          head: ["Base", "Comparative", "Superlative"],
          rows: [
            ["schnell", "schneller", "am schnellsten"],
            ["alt", "älter", "am ältesten"],
            ["groß", "größer", "am größten"],
            ["gut", "besser", "am besten"],
            ["viel", "mehr", "am meisten"],
            ["gern", "lieber", "am liebsten"],
          ],
        },
      },
      {
        heading: "At work",
        body: ["Adjectives ending in -t, -d, -z or -s add **-esten**: am ältesten, am kürzesten."],
        examples: [
          {
            de: "Der Frühdienst ist **anstrengender als** der Spätdienst.",
            en: "The early shift is more tiring than the late shift.",
          },
          { de: "Ich arbeite **lieber** im Team.", en: "I prefer working in a team." },
          { de: "Dieses Gerät ist **am sichersten**.", en: "This device is the safest." },
        ],
        tip: "Never say mehr schnell. German always adds -er: schneller, interessanter.",
      },
    ],
    questions: [
      {
        prompt: "Berlin ist ___ als München.",
        options: ["großer", "größer", "mehr groß"],
        answer: 1,
        explanation: "groß → größer (with umlaut).",
      },
      {
        prompt: "Ich trinke ___ Tee als Kaffee.",
        options: ["gerner", "lieber", "mehr gern"],
        answer: 1,
        explanation: "gern → lieber → am liebsten.",
      },
      {
        prompt: "Sie spricht ___ Deutsch von uns allen.",
        options: ["am besten", "am gutesten", "besser"],
        answer: 0,
        explanation: "gut → besser → am besten.",
      },
      {
        prompt: "Mein Bruder ist so alt ___ ich.",
        options: ["als", "wie", "wenn"],
        answer: 1,
        explanation: "Equal: so … wie.",
      },
      {
        prompt: "Heute haben wir ___ Patienten als gestern.",
        options: ["mehr", "vieler", "meister"],
        answer: 0,
        explanation: "viel → mehr → am meisten.",
      },
    ],
  },
  {
    slug: "adjective-endings",
    title: "Adjective endings (basics)",
    question: "Why is it der neue Kollege but ein neuer Kollege?",
    level: "A2",
    summary:
      "Adjectives before a noun take an ending. Start with the two most common patterns: after der/die/das and after ein/eine.",
    sections: [
      {
        heading: "No ending after the noun",
        body: [
          "If the adjective comes after sein or werden, it has **no ending**: Der Kollege ist **neu**.",
          "Before a noun, it needs an ending: der **neue** Kollege.",
        ],
      },
      {
        heading: "After der, die, das: mostly -e or -en",
        body: ["After the definite article, the ending is **-e** in the five forms below and **-en** everywhere else."],
        table: {
          head: ["", "Masculine", "Feminine", "Neuter", "Plural"],
          rows: [
            ["Nominativ", "der neue Kollege", "die neue Kollegin", "das neue Bett", "die neuen Betten"],
            ["Akkusativ", "den neuen Kollegen", "die neue Kollegin", "das neue Bett", "die neuen Betten"],
            ["Dativ", "dem neuen Kollegen", "der neuen Kollegin", "dem neuen Bett", "den neuen Betten"],
          ],
        },
      },
      {
        heading: "After ein, eine: the adjective shows the gender",
        body: [
          "ein has no ending in three places, so the **adjective** takes over the job: ein neu**er** Kollege (der), ein neu**es** Bett (das).",
        ],
        table: {
          head: ["", "Masculine", "Feminine", "Neuter"],
          rows: [
            ["Nominativ", "ein neuer Kollege", "eine neue Kollegin", "ein neues Bett"],
            ["Akkusativ", "einen neuen Kollegen", "eine neue Kollegin", "ein neues Bett"],
            ["Dativ", "einem neuen Kollegen", "einer neuen Kollegin", "einem neuen Bett"],
          ],
        },
        tip: "Somebody has to show the gender: if the article doesn't (ein), the adjective does (neuer, neues).",
      },
    ],
    questions: [
      {
        prompt: "Das ist der ___ Dienstplan.",
        options: ["neue", "neuer", "neuen"],
        answer: 0,
        explanation: "der + Nominativ masculine: der neue Dienstplan.",
      },
      {
        prompt: "Wir haben einen ___ Kollegen.",
        options: ["neue", "neuen", "neuer"],
        answer: 1,
        explanation: "Akkusativ masculine: einen neuen Kollegen.",
      },
      {
        prompt: "Das ist ein ___ Gerät.",
        options: ["modernes", "moderne", "modernen"],
        answer: 0,
        explanation: "ein + neuter: the adjective shows the gender with -es: ein modernes Gerät.",
      },
      {
        prompt: "Ich arbeite mit dem ___ Team.",
        options: ["jungen", "junge", "junges"],
        answer: 0,
        explanation: "After dem (Dativ), the ending is -en.",
      },
      {
        prompt: "Die Station ist ___.",
        options: ["groß", "große", "großen"],
        answer: 0,
        explanation: "After sein, the adjective has no ending.",
      },
    ],
  },
];
