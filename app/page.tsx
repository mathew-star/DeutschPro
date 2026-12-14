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
import { getActiveProfessions, getGeneralVocabCount, getVocabSampleAcrossProfessions } from "@/lib/public/content";
import { getFeaturedBlogPosts } from "@/lib/public/blog";
import { cn } from "@/lib/utils";

export const revalidate = 3600;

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
      <LandingHeader />
      <main>
        <Hero professionCount={trades.length} words={deck} />
        <Pillars />
        <ProfessionsSection items={trades} generalWordCount={generalVocabCount} />
        <HowItWorks />
        <VocabPreview items={deck} />
        <PracticePreview />
        <BlogTeaser posts={notes} />
        <FoundersTeaser />
        <FinalCTA wordCount={wordCount} professionCount={trades.length} />
      </main>
      <LandingFooter />
    </div>
  );
}
