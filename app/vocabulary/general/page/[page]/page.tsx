import type { Metadata } from "next";
import {
  GENERAL_PATH,
  GeneralVocabRoute,
  generalVocabMetadata,
  resolvePagedParam,
} from "@/app/vocabulary/_lib/vocab-routes";
import { parsePageParam } from "@/lib/public/pagination";

export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  const n = parsePageParam(page);
  return n ? generalVocabMetadata(n) : { title: "Vocabulary not found | WortSchicht" };
}

export default async function GeneralVocabularyPagedPage({ params }: Props) {
  const { page } = await params;
  return <GeneralVocabRoute page={resolvePagedParam(page, GENERAL_PATH)} />;
}
