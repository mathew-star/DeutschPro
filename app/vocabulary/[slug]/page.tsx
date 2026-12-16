import type { Metadata } from "next";
import { getActiveProfessionSlugs } from "@/lib/public/content";
import {
  ProfessionVocabRoute,
  professionVocabMetadata,
} from "@/app/vocabulary/_lib/vocab-routes";

// Content only changes through the admin panel, whose actions revalidate these
// pages on demand; the hourly window is just a safety net.
export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const slugs = await getActiveProfessionSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    // DB unreachable at build time — pages still render on demand via ISR.
    return [];
  }
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return professionVocabMetadata(slug, 1);
}

export default async function VocabularyDetailPage({ params }: Props) {
  const { slug } = await params;
  return <ProfessionVocabRoute slug={slug} page={1} />;
}
