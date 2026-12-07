import {
  Hero,
  ProfessionsSection,
  HowItWorks,
  ResultPreview,
  VocabPreview,
  PracticePreview,
  Testimonials,
  BlogTeaser,
  FinalCTA,
} from "@/components/landing";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import type { ProfessionCardData } from "@/components/landing/professions";
import type { VocabPreviewRow } from "@/components/landing/vocab-preview";
import SmoothScrollProvider from "@/components/smooth-scroll-provider";
import { getActiveProfessions, getVocabPreview } from "@/lib/public/content";
import { getFeaturedBlogPosts, professionCategoryHint } from "@/lib/public/blog";

export const revalidate = 3600;

// ─── Landing page ─────────────────────────────────────────────────────────────
// Server component: pulls live professions + a vocab sample from Supabase and
// feeds them into the (client) landing sections. When the database is empty the
// sections fall back to their built-in static showcase so the page never looks
// broken pre-launch.
async function loadLandingData() {
  try {
    const [professions, vocab, blogPosts] = await Promise.all([
      getActiveProfessions(),
      getVocabPreview(5),
      getFeaturedBlogPosts(3),
    ]);
    return { professions, vocab, blogPosts };
  } catch {
    return { professions: [], vocab: [], blogPosts: [] };
  }
}

export default async function LandingPage() {
  const { professions, vocab, blogPosts } = await loadLandingData();

  const professionCards: ProfessionCardData[] = professions.map((p, i) => ({
    slug: p.slug,
    en: p.nameEn,
    de: p.nameDe,
    category: p.category,
    desc: p.description,
    code: `PF-${String(i + 1).padStart(2, "0")}`,
  }));

  const vocabRows: VocabPreviewRow[] = vocab.map((v) => ({
    de: v.wordDe,
    en: v.wordEn,
    phonetic: v.pronunciationIpa,
    prof: v.professionName,
    category: v.category,
  }));

  const blogTeaserPosts = blogPosts.map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    authorName: post.authorName,
    professionTag: post.professionTag,
    readTimeMinutes: post.readTimeMinutes,
    category: professionCategoryHint(post.professionTag),
  }));

  return (
    <SmoothScrollProvider>
      <PublicHeader />
      <main className="landing-base antialiased">
        <Hero />
        <ProfessionsSection items={professionCards} />
        <HowItWorks />
        <ResultPreview />
        <VocabPreview items={vocabRows} />
        <PracticePreview />
        <Testimonials />
        <BlogTeaser posts={blogTeaserPosts} />
        <FinalCTA />
      </main>
      <PublicFooter />
    </SmoothScrollProvider>
  );
}
