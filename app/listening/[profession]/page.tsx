import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPracticeProfession } from "@/lib/public/reading";
import {
  PracticeProfessionPage,
  practiceProfessionMetadata,
  practiceProfessionParams,
} from "@/components/public/practice-pages";

export const dynamicParams = false;
export const generateStaticParams = practiceProfessionParams;

type Props = { params: Promise<{ profession: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { profession } = await params;
  return practiceProfessionMetadata("listening", profession);
}

export default async function ListeningProfessionPage({ params }: Props) {
  const { profession } = await params;
  const p = getPracticeProfession("listening", profession);
  if (!p) notFound();
  return <PracticeProfessionPage mode="listening" profession={p} />;
}
