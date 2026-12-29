import Link from "next/link";
import { GRAMMAR_TOPICS } from "@/lib/public/grammar";
import {
  GRAMMAR_PAGE_TEXT,
  GRAMMAR_TITLES,
  grammarTopicLangPath,
  type TranslatedLang,
} from "@/lib/public/grammar-titles";

const LEVELS = ["A1", "A2", "B1", "B2", "C1"] as const;

/** Homepage section on /tr, /bs, /ml and /hi: every grammar topic, linked to its page in that language. */
export function LocalizedGrammarList({ lang }: { lang: TranslatedLang }) {
  const text = GRAMMAR_PAGE_TEXT[lang];
  return (
    <section id="grammar" aria-labelledby="grammar-list-title" className="lp-section">
      <div className="lp-container">
        <div className="lp-head">
          <h2 id="grammar-list-title" className="lp-h2">
            {text.listTitle}
          </h2>
          <p className="lp-body">{text.listLead}</p>
        </div>
        <div className="lp-gramlist">
          {LEVELS.map((level) => (
            <div key={level} className="lp-gramlist__level">
              <h3 className="lp-h3">{level}</h3>
              <ul>
                {GRAMMAR_TOPICS.filter((t) => t.level === level).map((t) => (
                  <li key={t.slug}>
                    <Link href={grammarTopicLangPath(t.slug, lang)} className="lp-link">
                      {GRAMMAR_TITLES[t.slug]?.[lang] ?? t.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
