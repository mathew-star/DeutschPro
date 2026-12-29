import "@/components/landing/landing.css";
import {
  Hero,
  Pillars,
  ProfessionsSection,
  HowItWorks,
  VocabPreview,
  PracticePreview,
  BlogTeaser,
  FoundersTeaser,
  FinalCTA,
  LandingHeader,
  LandingFooter,
} from "@/components/landing";
import type { TradeRow } from "@/components/landing/professions";
import type { DeckWord } from "@/components/landing/vocab-preview";
import type { FieldNote } from "@/components/landing/blog-teaser";
import { landingFontVariables } from "@/components/landing/fonts";
import { StickyTestCta } from "@/components/landing/sticky-test-cta";
import { getActiveProfessions, getGeneralVocabCount, getVocabSampleAcrossProfessions } from "@/lib/public/content";
import { getFeaturedBlogPosts } from "@/lib/public/blog";
import { cn } from "@/lib/utils";
import { SITE_URL } from "@/lib/public/site-url";
import { SITE_NAME } from "@/lib/public/seo";
import { serializeJsonLd } from "@/lib/security/json-ld";

import { SiteLangProvider } from "@/lib/public/site-lang";
import { LocalizedGrammarList } from "@/components/landing/localized-grammar-list";
import { TRANSLATED_LANGS } from "@/lib/public/grammar-seo";
import type { TranslatedLang } from "@/lib/public/grammar-titles";

// Lets search engines tie the brand name, logo and site together (sitelinks, knowledge panel).
const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icons/512`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

// The landing renders statically from live content. If the database is
// unreachable at build time every section has an honest empty state, so the
// page still ships instead of failing the build.
async function loadLandingData() {
  try {
    const [professions, vocab, blogPosts, generalVocabCount] = await Promise.all([
      getActiveProfessions(),
      getVocabSampleAcrossProfessions(5),
      getFeaturedBlogPosts(3),
      getGeneralVocabCount(),
    ]);
    return { professions, vocab, blogPosts, generalVocabCount };
  } catch {
    return { professions: [], vocab: [], blogPosts: [], generalVocabCount: 0 };
  }
}

/**
 * The homepage. Without `lang` it is the English page at /; with `lang` it is /tr, /bs, /ml or /hi,
 * rendered in that language on the server so search engines index it.
 */
export async function LandingView({ lang }: { lang?: TranslatedLang }) {
  const { professions, vocab, blogPosts, generalVocabCount } = await loadLandingData();

  const trades: TradeRow[] = professions.map((p) => ({
    slug: p.slug,
    en: p.nameEn,
    de: p.nameDe,
    category: p.category,
    wordCount: p.vocabCount,
  }));

  const deck: DeckWord[] = vocab.map((v) => ({
    de: v.wordDe,
    en: v.wordEn,
    ipa: v.pronunciationIpa,
    sentenceDe: v.sentenceDe,
    sentenceEn: v.sentenceEn,
    profession: v.professionName,
    professionSlug: v.professionSlug,
    category: v.category,
  }));

  const notes: FieldNote[] = blogPosts.map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    authorName: post.authorName,
    authorUsername: post.authorUsername,
    professionTag: post.professionTag,
    readTimeMinutes: post.readTimeMinutes,
  }));

  const wordCount = trades.reduce((sum, p) => sum + p.wordCount, 0) + generalVocabCount;

  const page = (
    <div className={cn("lp", landingFontVariables)} lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(SITE_JSON_LD) }} />
      <LandingHeader />
      <main>
        <Hero professionCount={trades.length} words={deck} />
        <Pillars />
        <ProfessionsSection items={trades} generalWordCount={generalVocabCount} />
        <HowItWorks professions={trades.map(({ slug, en, de }) => ({ slug, en, de }))} />
        <VocabPreview items={deck} />
        <PracticePreview />
        <BlogTeaser posts={notes} />
        <FoundersTeaser />
        {lang && TRANSLATED_LANGS.includes(lang) ? <LocalizedGrammarList lang={lang} /> : null}
        <FinalCTA wordCount={wordCount} professionCount={trades.length} />
      </main>
      <StickyTestCta />
      <LandingFooter />
    </div>
  );

  if (!lang) return page;
  return (
    <SiteLangProvider lang={lang} hrefs={LANDING_HREFS}>
      {page}
    </SiteLangProvider>
  );
}

export const LANDING_HREFS = { en: "/", ml: "/ml", tr: "/tr", bs: "/bs", hi: "/hi" } as const;
