import {
  Nav,
  Hero,
  ProfessionsSection,
  HowItWorks,
  ResultPreview,
  VocabPreview,
  Testimonials,
  BlogTeaser,
  FinalCTA,
  Footer,
} from "@/components/landing";
import type { ProfessionCardData } from "@/components/landing/professions";
import type { VocabPreviewRow } from "@/components/landing/vocab-preview";
import SmoothScrollProvider from "@/components/smooth-scroll-provider";
import { getActiveProfessions, getVocabPreview } from "@/lib/public/content";

export const revalidate = 3600;

// ─── Landing page ─────────────────────────────────────────────────────────────
// Server component: pulls live professions + a vocab sample from Supabase and
// feeds them into the (client) landing sections. When the database is empty the
// sections fall back to their built-in static showcase so the page never looks
// broken pre-launch.
async function loadLandingData() {
  try {
    const [professions, vocab] = await Promise.all([
      getActiveProfessions(),
      getVocabPreview(5),
    ]);
    return { professions, vocab };
  } catch {
    // Never let a transient DB issue break the landing page — fall back to the
    // sections' built-in static showcase.
    return { professions: [], vocab: [] };
  }
}

export default async function LandingPage() {
  const { professions, vocab } = await loadLandingData();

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

  return (
    <SmoothScrollProvider>
      <main className="landing-base antialiased">
        <Nav />
        <Hero />
        <ProfessionsSection items={professionCards} />
        <HowItWorks />
        <ResultPreview />
        <VocabPreview items={vocabRows} />
        <Testimonials />
        <BlogTeaser />
        <FinalCTA />
        <Footer />
      </main>
    </SmoothScrollProvider>
  );
}
