import { HeroInteractive } from "./hero-interactive";
import { FALLBACK_WORDS, TRIAL_QUESTIONS, type DeckWord } from "./constants";

interface HeroProps {
  professionCount: number;
  words: DeckWord[];
}

export default function Hero({ professionCount, words }: HeroProps) {
  // Prefer a live word from the library for each trial job; the fallback list covers all three.
  const shiftWords = TRIAL_QUESTIONS.map(
    (q) => words.find((w) => w.professionSlug === q.slug) ?? FALLBACK_WORDS.find((w) => w.professionSlug === q.slug) ?? FALLBACK_WORDS[0],
  );

  return (
    <section id="hero" aria-labelledby="hero-title" className="lp-hero">
      <HeroInteractive words={shiftWords} professionCount={professionCount} />
    </section>
  );
}
