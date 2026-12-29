import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ClipboardCheck } from "lucide-react";
import { getGrammarTopic, grammarTopicPath, GRAMMAR_PATH } from "@/lib/public/grammar";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { ReadingChip, PageHeader } from "@/components/public/page-header";
import { GrammarLesson } from "@/components/public/grammar-lesson";
import { topicTranslations } from "@/lib/public/grammar-lang";
import {
  GRAMMAR_PAGE_TEXT,
  GRAMMAR_TITLES,
  grammarTopicLangPath,
  type TranslatedLang,
} from "@/lib/public/grammar-titles";
import { SITE_LANGS } from "@/lib/public/site-langs";
import { SiteLangProvider } from "@/lib/public/site-lang";
import { landingFontVariables } from "@/components/landing/fonts";
import { cn } from "@/lib/utils";

const cardLink =
  "group flex items-center justify-between gap-4 rounded-2xl border border-[#EAEAE5] bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(25,25,25,0.04)] transition-all hover:border-[#D6D6CF] hover:shadow-[0_10px_28px_-10px_rgba(25,25,25,0.12)]";

const langName = (value: string) =>
  value === "bs" ? "Bosanski" : (SITE_LANGS.find((l) => l.value === value)?.label ?? value);

/**
 * A grammar topic page. Without `lang` it is the English page; with `lang` it is the
 * topic's own page in that language, rendered in it on the server so search engines see it.
 */
export function GrammarTopicView({ slug, lang }: { slug: string; lang?: TranslatedLang }) {
  const found = getGrammarTopic(slug);
  if (!found) notFound();
  const { topic: t, next } = found;
  const translations = topicTranslations(t);
  const translatedLangs = SITE_LANGS.filter((l) => l.value !== "en" && translations[l.value]);
  const text = lang ? GRAMMAR_PAGE_TEXT[lang] : null;
  const titleIn = (s: string, l?: TranslatedLang) => (l ? (GRAMMAR_TITLES[s]?.[l] ?? s) : null);
  const nextHref = next ? (lang ? grammarTopicLangPath(next.slug, lang) : grammarTopicPath(next.slug)) : null;

  const page = (
    <div className={cn("lp flex min-h-screen flex-col", landingFontVariables)} lang={lang}>
      <PublicHeader />
      <main className="flex-1 bg-[#FCFCFA]">
        <PageHeader
          back={
            text
              ? { href: `/${lang}#grammar`, label: text.allTopics }
              : { href: GRAMMAR_PATH, label: "All grammar topics" }
          }
          eyebrow={`${text ? text.grammar : "Grammar"} · ${t.level}`}
          title={titleIn(t.slug, lang) ?? t.title}
          description={text ? text.lead : t.question}
        >
          <ReadingChip onInk>{t.level}</ReadingChip>
          <ReadingChip onInk>{text ? text.parts(t.sections.length) : `${t.sections.length} short parts`}</ReadingChip>
          <ReadingChip onInk>
            {text ? text.questions(t.questions.length) : `${t.questions.length} questions`}
          </ReadingChip>
          {translatedLangs.length > 0 ? (
            <ReadingChip onInk>
              {[{ value: "en", htmlLang: "en" }, ...translatedLangs]
                .filter((l) => l.value !== (lang ?? "en"))
                .map((l, i) => (
                  <span key={l.value} lang={l.htmlLang}>
                    {i > 0 ? " · " : ""}
                    <Link
                      href={
                        l.value === "en"
                          ? grammarTopicPath(t.slug)
                          : grammarTopicLangPath(t.slug, l.value as TranslatedLang)
                      }
                      hrefLang={l.htmlLang}
                      className="underline-offset-2 hover:underline"
                    >
                      {langName(l.value)}
                    </Link>
                  </span>
                ))}
            </ReadingChip>
          ) : null}
        </PageHeader>

        <GrammarLesson topic={t} translations={translations}>
          <div className="mt-10 flex flex-col gap-3">
            {next && nextHref ? (
              <Link href={nextHref} className={cardLink}>
                <div className="min-w-0">
                  <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#686863]">
                    {text ? text.nextTopic : "Next topic"}
                  </p>
                  <p className="text-[15px] font-semibold text-[#191919]">
                    {titleIn(next.slug, lang) ?? `${next.title}: ${next.question}`}
                  </p>
                </div>
                <ArrowRight
                  size={17}
                  className="shrink-0 text-[#2546E8] transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            ) : null}
            <Link href="/test" className={cardLink}>
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF2FE] text-[#2546E8]">
                  <ClipboardCheck size={18} aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#191919]">
                    {text ? text.testTitle : "Test your German for your job"}
                  </p>
                  <p className="text-[13px] text-[#4A4A46]">
                    {text ? text.testText : "A free level test in about 5 minutes, with grammar questions."}
                  </p>
                </div>
              </div>
              <ArrowRight
                size={17}
                className="shrink-0 text-[#2546E8] transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </div>
        </GrammarLesson>
      </main>
      <PublicFooter />
    </div>
  );

  if (!lang) return page;
  const hrefs = {
    en: grammarTopicPath(t.slug),
    ml: grammarTopicLangPath(t.slug, "ml"),
    tr: grammarTopicLangPath(t.slug, "tr"),
    bs: grammarTopicLangPath(t.slug, "bs"),
    // No Hindi lessons yet: Hindi readers get the English lesson.
    hi: grammarTopicPath(t.slug),
  };
  return (
    <SiteLangProvider lang={lang} hrefs={hrefs}>
      {page}
    </SiteLangProvider>
  );
}
