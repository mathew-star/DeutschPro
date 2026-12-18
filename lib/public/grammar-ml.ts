import type { GrammarTopic } from "@/lib/public/grammar";

/**
 * Malayalam explanations for grammar topics, for learners from Kerala.
 *
 * Each entry follows its English topic one to one: the same number of sections,
 * of examples in each section (Malayalam replaces the English translation) and
 * of quiz explanations. German words, examples and grammar terms stay in German.
 * Tables keep their English labels.
 */

export type GrammarLang = "en" | "ml";

export interface GrammarSectionMl {
  heading: string;
  body: string[];
  /** Malayalam translations of the section's examples, in the same order. */
  examples?: string[];
  tip?: string;
}

export interface GrammarTopicMl {
  sections: GrammarSectionMl[];
  /** Malayalam quiz explanations, in the same order as the questions. */
  explanations: string[];
}

export const GRAMMAR_ML: Record<string, GrammarTopicMl> = {
  "der-die-das": {
    sections: [
      {
        heading: "ഓരോ noun-നും ഒരു gender ഉണ്ട്",
        body: [
          "German-ൽ ഓരോ noun-ഉം **masculine**, **feminine** അല്ലെങ്കിൽ **neuter** ആണ്. ഏതാണെന്ന് article കാണിക്കും: masculine-ന് **der**, feminine-ന് **die**, neuter-ന് **das**.",
          "Gender വാക്കിനാണ്, വസ്തുവിനല്ല. മേശ masculine ആണ് (der Tisch), സിറിഞ്ച് feminine (die Spritze), കിടക്ക neuter (das Bett). Plural-ൽ article എപ്പോഴും **die** ആണ്.",
        ],
      },
      {
        heading: "Gender പറഞ്ഞുതരുന്ന endings",
        body: [
          "എല്ലാ gender-ഉം ഊഹിക്കാൻ പറ്റില്ല, പക്ഷേ പല endings-ഉം ഒരു നിയമം പാലിക്കുന്നു. ഇവ ആദ്യം പഠിക്കുന്നത് നല്ലതാണ്.",
        ],
      },
      {
        heading: "Compound words: അവസാനത്തെ വാക്ക് തീരുമാനിക്കും",
        body: [
          "German-ൽ വാക്കുകൾ ചേർത്ത് പുതിയ വാക്കുണ്ടാക്കുന്നു. മുഴുവൻ വാക്കിന്റെയും gender **അവസാനത്തെ** വാക്കിന്റേതാണ്.",
        ],
        examples: ["ആശുപത്രി", "രക്തസമ്മർദ്ദം (blood pressure)", "ജോലിവസ്ത്രം", "അളക്കുന്ന ഉപകരണം"],
        tip: 'പുതിയ noun എപ്പോഴും article-ഓടൊപ്പം ഒന്നായി പഠിക്കുക: "Spritze" അല്ല, "die Spritze".',
      },
    ],
    explanations: [
      "Spritze (സിറിഞ്ച്) feminine ആണ്: die Spritze.",
      "അവസാനത്തെ വാക്ക് തീരുമാനിക്കും: das Haus, അതുകൊണ്ട് das Krankenhaus.",
      "-ung-ൽ അവസാനിക്കുന്ന nouns feminine ആണ്: die Lagerung.",
      "-ment-ൽ അവസാനിക്കുന്ന മിക്ക nouns-ഉം neuter ആണ്: das Medikament.",
      "Plural-ൽ article എപ്പോഴും die ആണ്: die Betten.",
    ],
  },

  akkusativ: {
    sections: [
      {
        heading: "എന്താണ് Akkusativ?",
        body: [
          "Akkusativ **direct object**-നെ കാണിക്കുന്നു: പ്രവൃത്തി ആരിലാണോ എന്തിലാണോ നടക്കുന്നത്, ആ ആളോ വസ്തുവോ. കണ്ടുപിടിക്കാൻ **Wen?** (ആരെ?) അല്ലെങ്കിൽ **Was?** (എന്ത്?) എന്ന് ചോദിക്കുക.",
          '"Ich messe den Blutdruck" (ഞാൻ രക്തസമ്മർദ്ദം അളക്കുന്നു) എന്നതിൽ ചോദിക്കൂ: ഞാൻ എന്ത് അളക്കുന്നു? രക്തസമ്മർദ്ദം. അതുകൊണ്ട് **den Blutdruck** Akkusativ-ലാണ്.',
        ],
      },
      {
        heading: "Masculine മാത്രം മാറും",
        body: [
          "നല്ല വാർത്ത: feminine, neuter, plural എന്നിവ Nominativ-ലെ പോലെ തന്നെ. **Masculine** article മാത്രം മാറും: **der → den**, **ein → einen**. kein → keinen, mein → meinen എന്നിവയും ഇതുപോലെ.",
        ],
        examples: [
          "ഞാൻ രക്തസമ്മർദ്ദം അളക്കുന്നു.",
          "രോഗിക്ക് ഒരു വീൽചെയർ വേണം.",
          "ഇലക്ട്രീഷ്യൻ സർക്യൂട്ട് പരിശോധിക്കുന്നു.",
          "ഷെഫ് ഉള്ളി മുറിക്കുന്നു. (feminine: മാറ്റമില്ല)",
          "ഞാൻ പ്ലാസ്റ്റർ എടുത്തുകൊണ്ടുവരാം. (neuter: മാറ്റമില്ല)",
        ],
      },
      {
        heading: "Akkusativ എടുക്കുന്ന verbs",
        body: [
          "Object ഉള്ള മിക്ക verbs-ഉം Akkusativ ആണ് ഉപയോഗിക്കുന്നത്. ജോലിസ്ഥലത്ത് സാധാരണ കേൾക്കുന്നവ: **haben, brauchen, holen, nehmen, sehen, prüfen, messen, bestellen, reparieren**, പിന്നെ **es gibt**.",
        ],
        examples: ["റൂം 4-ൽ ഒരു എമർജൻസി ഉണ്ട്.", "വെള്ളിയാഴ്ചത്തേക്ക് ഞങ്ങൾ മീൻ ഓർഡർ ചെയ്യുന്നു."],
      },
      {
        heading: "Akkusativ എടുക്കുന്ന prepositions",
        body: [
          "ഈ അഞ്ച് prepositions-ന് ശേഷം എപ്പോഴും Akkusativ: **durch** (ഉള്ളിലൂടെ), **für** (വേണ്ടി), **gegen** (എതിരെ), **ohne** (ഇല്ലാതെ), **um** (ചുറ്റും, സമയം പറയുമ്പോൾ).",
        ],
        examples: [
          "കാപ്പി ബോസിനുള്ളതാണ്.",
          "ദയവായി ഇടതുവശത്തെ വാതിലിലൂടെ പോകൂ.",
          "ഹെൽമെറ്റ് ഇല്ലാതെ ഒരിക്കലും ജോലി ചെയ്യരുത്.",
        ],
      },
      {
        heading: "Akkusativ-ലെ pronouns",
        body: ["Pronouns-ഉം മാറും. എല്ലാ സംഭാഷണത്തിലും ഇവ വരും."],
        tip: '"Wen oder was?" എന്ന് ചോദിക്കുക. ഉത്തരം ഒരു masculine വാക്കാണെങ്കിൽ article den അല്ലെങ്കിൽ einen ആകും.',
      },
    ],
    explanations: [
      "brauchen Akkusativ എടുക്കും, der Hammer masculine ആണ്: den Hammer.",
      "haben Akkusativ എടുക്കും, der Termin masculine ആണ്: einen Termin.",
      "die Decke feminine ആണ്. Feminine Akkusativ-ൽ മാറില്ല: die Decke.",
      "für എപ്പോഴും Akkusativ എടുക്കും: für den Chef.",
      "zurückrufen ഒരു Akkusativ object എടുക്കും. ich-ന്റെ Akkusativ mich ആണ്.",
    ],
  },

  dativ: {
    sections: [
      {
        heading: "എന്താണ് Dativ?",
        body: [
          "Dativ സാധാരണയായി എന്തെങ്കിലും **സ്വീകരിക്കുന്ന ആളെ**, അല്ലെങ്കിൽ ആർക്കുവേണ്ടിയാണോ പ്രവൃത്തി ആ ആളെ, കാണിക്കുന്നു: indirect object. കണ്ടുപിടിക്കാൻ **Wem?** (ആർക്ക്?) എന്ന് ചോദിക്കുക.",
          '"Ich gebe dem Patienten die Tablette" (ഞാൻ രോഗിക്ക് ഗുളിക കൊടുക്കുന്നു) എന്നതിൽ ചോദിക്കൂ: ആർക്കാണ് കൊടുക്കുന്നത്? രോഗിക്ക്. അതുകൊണ്ട് **dem Patienten** Dativ-ലാണ്, **die Tablette** (എന്ത്?) Akkusativ-ലും.',
        ],
      },
      {
        heading: "Dativ endings",
        body: [
          "Dativ-ൽ എല്ലാ gender-ഉം മാറും. Masculine-ഉം neuter-ഉം **dem / einem** ആകും, feminine **der / einer** ആകും, plural **den** ആകും. Plural-ൽ noun -n-ലോ -s-ലോ അവസാനിക്കുന്നില്ലെങ്കിൽ ഒരു **-n** കൂടി ചേർക്കും.",
        ],
        examples: [
          "ഞാൻ രോഗിക്ക് ഗുളിക കൊടുക്കുന്നു.",
          "കെയറർ താമസക്കാരിയെ സഹായിക്കുന്നു.",
          "ഞാൻ ട്രെയിനിക്ക് അടുക്കള കാണിച്ചുകൊടുക്കുന്നു.",
          "ഞങ്ങൾ കുട്ടികൾക്ക് ഭക്ഷണം കൊണ്ടുവരുന്നു. (plural: Kinder → Kindern)",
        ],
        tip: "ആളുകളെ കുറിക്കുന്ന ചില masculine nouns Dativ-ലും Akkusativ-ലും -en ചേർക്കും: der Patient → dem Patienten, der Kollege → dem Kollegen.",
      },
      {
        heading: "Dativ എടുക്കുന്ന verbs",
        body: [
          "ചില സാധാരണ verbs ഒരു object മാത്രമുള്ളപ്പോഴും എപ്പോഴും Dativ എടുക്കും: **helfen, danken, antworten, gehören, gefallen, passen, schmecken**, **wehtun**.",
        ],
        examples: ["ഈ ഉപകരണം മാസ്റ്ററുടേതാണ്.", "ഭക്ഷണം ഇഷ്ടമായോ?", "എവിടെയാണ് വേദന?"],
      },
      {
        heading: "Dativ എടുക്കുന്ന prepositions",
        body: [
          "ഈ prepositions-ന് ശേഷം എപ്പോഴും Dativ: **aus, bei, mit, nach, seit, von, zu**. ചിലത് article-മായി ചേർന്ന് വരും: bei dem → **beim**, von dem → **vom**, zu dem → **zum**, zu der → **zur**.",
        ],
        examples: [
          "ഞാൻ ബസിൽ ജോലിക്ക് പോകുന്നു.",
          "ഒരു വർഷമായി ഞാൻ മ്യൂണിക്കിലെ ഒരു കമ്പനിയിൽ ജോലി ചെയ്യുന്നു.",
          "ഷിഫ്റ്റ് കഴിഞ്ഞ് ഞാൻ വീട്ടിലേക്ക് പോകുന്നു.",
          "ഇലക്ട്രീഷ്യൻ ഒരു അളക്കുന്ന ഉപകരണം ഉപയോഗിച്ച് ജോലി ചെയ്യുന്നു.",
        ],
      },
      {
        heading: "Dativ-ലെ pronouns",
        body: ["ജോലിസ്ഥലത്ത് ഏറ്റവും കൂടുതൽ കേൾക്കുന്ന രൂപങ്ങൾ ഇവയാണ്, പ്രത്യേകിച്ച് mir, Ihnen."],
        tip: 'ആളിനെ കണ്ടുപിടിക്കാൻ "Wem?" എന്ന് ചോദിക്കുക. വസ്തുവിന് "Wen oder was?" എന്ന് ചോദിക്കുക: അത് Akkusativ ആണ്.',
      },
    ],
    explanations: [
      "helfen Dativ എടുക്കും, die Kollegin feminine ആണ്: der Kollegin.",
      "mit എപ്പോഴും Dativ എടുക്കും, der Schraubenzieher masculine ആണ്: dem Schraubenzieher.",
      "helfen Dativ എടുക്കും. ich-ന്റെ Dativ mir ആണ്.",
      "പ്ലാസ്റ്റർ ആർക്കാണ് കിട്ടുന്നത്? കുട്ടിക്ക് (Wem?). das Kind neuter ആണ്: dem Kind.",
      "nach എപ്പോഴും Dativ എടുക്കും, die Arbeit feminine ആണ്: der Arbeit.",
    ],
  },

  "two-way-prepositions": {
    sections: [
      {
        heading: "ഒമ്പത് two-way prepositions",
        body: [
          "**in, an, auf, über, unter, vor, hinter, neben, zwischen** എന്നിവയ്ക്ക് രണ്ട് case-ഉം വരാം.",
          "**wohin?** (എങ്ങോട്ട്? ചലനം) എന്ന് ചോദിച്ചാൽ → **Akkusativ**. **wo?** (എവിടെ? സ്ഥാനം) എന്ന് ചോദിച്ചാൽ → **Dativ**.",
        ],
      },
      {
        heading: "Verb ജോഡികൾ സഹായിക്കും",
        body: [
          "ചലനത്തിന്റെ verbs (Akkusativ): **legen, stellen, setzen, hängen** (എവിടെയെങ്കിലും വെക്കുക). സ്ഥാനത്തിന്റെ verbs (Dativ): **liegen, stehen, sitzen, hängen** (ഒരിടത്ത് ഉണ്ടായിരിക്കുക).",
          "ചുരുക്കരൂപങ്ങൾ: in dem → **im**, an dem → **am**, in das → **ins**, an das → **ans**.",
        ],
        examples: ["കുപ്പി മേശപ്പുറത്ത് വെക്കൂ.", "കുപ്പി മേശപ്പുറത്ത് ഇരിക്കുന്നു."],
        tip: "ഒരു ലക്ഷ്യസ്ഥാനത്തേക്കുള്ള ചലനം = Akkusativ. ഒരിടത്ത് ഇരിക്കുക, അല്ലെങ്കിൽ അതിനുള്ളിൽ തന്നെ നീങ്ങുക = Dativ.",
      },
    ],
    explanations: [
      "legen = ചലനം (wohin?), അതുകൊണ്ട് Akkusativ: in den Schrank.",
      "liegen = സ്ഥാനം (wo?), അതുകൊണ്ട് Dativ: in dem (im) Schrank.",
      "Wo arbeite ich? സ്ഥാനം, അതുകൊണ്ട് Dativ, feminine: auf der Station.",
      "Wohin? ചലനം, അതുകൊണ്ട് Akkusativ, feminine: in die Kantine.",
      "സ്ഥാനം: Dativ, feminine: an der Wand.",
    ],
  },

  "modal-verbs": {
    sections: [
      {
        heading: "Modal verbs-ന്റെ അർത്ഥം",
        body: [
          "Modal verbs മറ്റൊരു verb-ന് ഒരു അർത്ഥം കൂട്ടിച്ചേർക്കുന്നു: കഴിവ്, ആവശ്യം, അനുവാദം അല്ലെങ്കിൽ ആഗ്രഹം. ജോലിസ്ഥലത്ത് ദിവസം മുഴുവൻ ഇവ കേൾക്കും.",
        ],
      },
      {
        heading: "രൂപങ്ങൾ",
        body: [
          'Singular-ൽ modal verbs irregular ആണ്. **ich**-നും **er/sie/es**-നും ഒരേ രൂപം, അവസാനം -t ഇല്ല. **wir**, **sie** (അവർ), **Sie** (ബഹുമാനത്തോടെയുള്ള "നിങ്ങൾ") എന്നിവ infinitive തന്നെ ഉപയോഗിക്കും.',
        ],
      },
      {
        heading: "രണ്ടാമത്തെ verb അവസാനത്തേക്ക് പോകും",
        body: ["Modal verb position 2-ൽ വരും. മറ്റേ verb infinitive-ൽ തന്നെ നിന്ന് വാക്യത്തിന്റെ **അവസാനം** പോകും."],
        examples: [
          "ഇന്ന് നിങ്ങൾക്ക് ഒന്നും കഴിക്കാൻ അനുവാദമില്ല.",
          "ക്ഷമിക്കണം, നാളെ എനിക്ക് വരാൻ പറ്റില്ല.",
          "ആദ്യം നമ്മൾ മെഷീൻ ഓഫ് ചെയ്യണം.",
          "ദയവായി എന്നെ സഹായിക്കാമോ?",
        ],
      },
      {
        heading: "müssen nicht അതോ nicht dürfen?",
        body: [
          "ശ്രദ്ധിക്കുക, സുരക്ഷയ്ക്ക് ഇത് വളരെ പ്രധാനമാണ്. **nicht müssen** എന്നാൽ ചെയ്യേണ്ടതില്ല: ആവശ്യമില്ല. **nicht dürfen** എന്നാൽ ചെയ്യാൻ പാടില്ല: നിരോധിച്ചിരിക്കുന്നു.",
        ],
        examples: ["നിങ്ങൾ കാത്തിരിക്കേണ്ടതില്ല.", "ഇവിടെ പുകവലിക്കാൻ പാടില്ല.", "കറന്റുള്ളപ്പോൾ കേബിൾ തൊടാൻ പാടില്ല."],
        tip: '"ചെയ്യാൻ പാടില്ല" എന്നതിന് German-ൽ "nicht dürfen" ആണ്, "nicht müssen" അല്ല.',
      },
    ],
    explanations: [
      "അദ്ദേഹത്തിന് കഴിക്കാൻ അനുവാദമില്ല: nicht dürfen (ഇവിടെ: darf nichts).",
      "അസുഖമായതുകൊണ്ട് എനിക്ക് വരാൻ കഴിയില്ല: können.",
      "müssen-ന്റെ du രൂപം musst ആണ്.",
      "kann position 2-ൽ ആണ്, രണ്ടാമത്തെ verb sprechen അവസാനം പോകുന്നു.",
      'ഇത് നിരോധിച്ചിരിക്കുന്നു, അതുകൊണ്ട് nicht dürfen. "Sie müssen nicht rauchen" എന്നാൽ നിങ്ങൾ പുകവലിക്കേണ്ടതില്ല എന്നാണ് അർത്ഥം.',
    ],
  },

  perfekt: {
    sections: [
      {
        heading: "എന്താണ് Perfekt?",
        body: [
          "German-കാർ ഭൂതകാലത്തെക്കുറിച്ച് **സംസാരിക്കുമ്പോൾ** കൂടുതലും Perfekt ആണ് ഉപയോഗിക്കുന്നത്. ഇതിന് രണ്ട് ഭാഗങ്ങളുണ്ട്: position 2-ൽ **haben** അല്ലെങ്കിൽ **sein**, അവസാനം **Partizip II**.",
          "ജോലിസ്ഥലത്ത് ദിവസവും ഇത് വേണം, ഉദാഹരണത്തിന് handover-ൽ: എന്ത് സംഭവിച്ചു, നിങ്ങൾ എന്ത് ചെയ്തു, രോഗിയോ customer-ഓ എന്ത് പറഞ്ഞു.",
        ],
        examples: ["ഞാൻ ഡ്രസ്സിംഗ് മാറ്റി.", "വെബർ സാർ നന്നായി ഉറങ്ങി.", "ഇന്നലെ രാത്രി രോഗി വീണു."],
      },
      {
        heading: "Partizip II എങ്ങനെ ഉണ്ടാക്കാം",
        body: [
          "Regular verbs-ന് **ge- … -t**. പല സാധാരണ irregular verbs-ഉം **ge- … -en** എടുക്കും, പലപ്പോഴും vowel മാറും, അതുകൊണ്ട് അവ verb-ഓടൊപ്പം പഠിക്കുക. Separable verbs-ൽ **ge** നടുക്ക് വരും. **-ieren**-ൽ അവസാനിക്കുന്ന verbs-ഉം **be-, ver-, er-** എന്നിവയിൽ തുടങ്ങുന്ന verbs-ഉം ge- എടുക്കില്ല.",
        ],
      },
      {
        heading: "haben അതോ sein?",
        body: [
          "മിക്ക verbs-ഉം **haben** ഉപയോഗിക്കും. **ഒരിടത്തുനിന്ന് മറ്റൊരിടത്തേക്കുള്ള ചലനം** (gehen, kommen, fahren, fallen), **അവസ്ഥാമാറ്റം** (aufstehen, aufwachen, einschlafen, sterben) എന്നിവയുടെ verbs-ന് **sein** ഉപയോഗിക്കുക. **sein**, **bleiben**, **passieren** എന്നിവയും sein എടുക്കും.",
        ],
        examples: [
          "ഞാൻ ബസിൽ വന്നു.",
          "എന്ത് സംഭവിച്ചു?",
          "താമസക്കാരി 3 മണിക്ക് ഉണർന്നു.",
          "ഇലക്ട്രീഷ്യൻ ലാമ്പ് നന്നാക്കി.",
        ],
        tip: "ചോദിക്കുക: ആരെങ്കിലും അല്ലെങ്കിൽ എന്തെങ്കിലും A-യിൽ നിന്ന് B-യിലേക്ക് നീങ്ങിയോ, അല്ലെങ്കിൽ അവസ്ഥ മാറിയോ? എങ്കിൽ sein. അല്ലെങ്കിൽ haben.",
      },
      {
        heading: "Perfekt-ൽ ഒരു handover",
        body: ["ഒരു ഷിഫ്റ്റിന്റെ അവസാനം ഒരു ചെറിയ റിപ്പോർട്ട് ഇങ്ങനെയാണ്."],
        examples: [
          "വെബർ സാർ നന്നായി ഉറങ്ങി. അദ്ദേഹം പ്രഭാതഭക്ഷണം കഴിച്ചു.",
          "10 മണിക്ക് അദ്ദേഹം തനിയെ ടോയ്‌ലറ്റിൽ പോയി.",
          "ഞാൻ രക്തസമ്മർദ്ദം അളന്ന് values രേഖപ്പെടുത്തി.",
        ],
      },
    ],
    explanations: [
      "wechseln haben എടുക്കും, ich രൂപം habe ആണ്.",
      "stürzen (വീഴുക) ഒരു ചലനമാണ്, അതുകൊണ്ട് sein: ist gestürzt.",
      "-ieren-ൽ അവസാനിക്കുന്ന verbs ge- എടുക്കില്ല: repariert.",
      "anrufen separable ആണ്, അതുകൊണ്ട് ge നടുക്ക്: angerufen.",
      "arbeiten regular ആണ്: ge- + arbeit + -et = gearbeitet.",
    ],
  },
};

/** Whether a topic has a Malayalam explanation. */
export function hasMalayalam(slug: string): boolean {
  return slug in GRAMMAR_ML;
}

/**
 * The topic with its explanations in Malayalam, or null when there is none.
 * German parts (examples, quiz prompts and options, tables) are kept as they are.
 */
export function malayalamTopic(topic: GrammarTopic): GrammarTopic | null {
  const ml = GRAMMAR_ML[topic.slug];
  if (!ml) return null;
  return {
    ...topic,
    sections: topic.sections.map((s, i) => {
      const m = ml.sections[i];
      return {
        ...s,
        heading: m.heading,
        body: m.body,
        tip: s.tip ? m.tip : undefined,
        examples: s.examples?.map((ex, j) => ({ de: ex.de, en: m.examples?.[j] ?? ex.en })),
      };
    }),
    questions: topic.questions.map((q, i) => ({ ...q, explanation: ml.explanations[i] })),
  };
}
