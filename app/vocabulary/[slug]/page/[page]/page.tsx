import type { Metadata } from "next";
import {
  ProfessionVocabRoute,
  professionPath,
  professionVocabMetadata,
  resolvePagedParam,
} from "@/app/vocabulary/_lib/vocab-routes";
import { parsePageParam } from "@/lib/public/pagination";

// Pages 2+ are rendered on first request, then cached (ISR) like page 1.
export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string; page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, page } = await params;
  const n = parsePageParam(page);
  return n ? professionVocabMetadata(slug, n) : { title: "Vocabulary not found | WortSchicht" };
}

export default async function VocabularyPagedPage({ params }: Props) {
  const { slug, page } = await params;
  return <ProfessionVocabRoute slug={slug} page={resolvePagedParam(page, professionPath(slug))} />;
}
