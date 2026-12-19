import type { Metadata } from "next";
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
import { BASE_OPEN_GRAPH, SITE_DESCRIPTION, SITE_NAME } from "@/lib/public/seo";
import { serializeJsonLd } from "@/lib/security/json-ld";

export const revalidate = 3600;

export const metadata: Metadata = {
  // Absolute: the homepage title leads with the brand instead of using the template.
  title: { absolute: `${SITE_NAME} — German for Skilled Workers: Tests, B1 Mock Exam & Job Vocabulary` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: `${SITE_NAME} — Test Your German For The Job You're Moving To`,
    description:
      "German for skilled workers: a level test with AI feedback, reading and listening stories from real workplaces, and a full B1 mock exam. Free, no sign-up.",
    url: "/",
  },
};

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

export default async function LandingPage() {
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

  return (
    <div className={cn("lp", landingFontVariables)}>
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
        <FinalCTA wordCount={wordCount} professionCount={trades.length} />
      </main>
      <StickyTestCta />
      <LandingFooter />
    </div>
  );
}
