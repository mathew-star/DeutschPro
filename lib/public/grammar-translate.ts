import type { GrammarTopic } from "@/lib/public/grammar";

export interface GrammarSectionTranslation {
  heading: string;
  body: string[];
  /** Translations of the section's examples, in the same order. */
  examples?: string[];
  tip?: string;
}

/** One topic's explanations in another language, part for part with the English topic. */
export interface GrammarTranslation {
  sections: GrammarSectionTranslation[];
  /** Quiz explanations, in the same order as the questions. */
  explanations: string[];
}

/**
 * The topic with its explanations swapped for a translation. German parts
 * (examples, quiz prompts and options, tables) are kept as they are.
 */
export function applyTranslation(topic: GrammarTopic, tr: GrammarTranslation): GrammarTopic {
  return {
    ...topic,
    sections: topic.sections.map((s, i) => {
      const t = tr.sections[i];
      return {
        ...s,
        heading: t.heading,
        body: t.body,
        tip: s.tip ? t.tip : undefined,
        examples: s.examples?.map((ex, j) => ({ de: ex.de, en: t.examples?.[j] ?? ex.en })),
      };
    }),
    questions: topic.questions.map((q, i) => ({ ...q, explanation: tr.explanations[i] })),
  };
}
