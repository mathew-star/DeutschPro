"use client";

import { GrammarQuiz } from "@/components/public/grammar-quiz";
import { basicsQuiz } from "@/lib/public/basics-quiz-i18n";
import { useSiteLang } from "@/lib/public/site-lang";

/** The basics quiz in the learner's language; remounts when the language changes. */
export function BasicsQuiz() {
  const lang = useSiteLang();
  return <GrammarQuiz key={lang} questions={basicsQuiz(lang)} lang={lang} />;
}
