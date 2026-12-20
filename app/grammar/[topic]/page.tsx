import type { Metadata } from "next";
import { allGrammarTopicParams } from "@/lib/public/grammar";
import { grammarTopicMetadata } from "@/lib/public/grammar-seo";
import { GrammarTopicView } from "@/components/public/grammar-topic-view";

export const dynamicParams = false;

export function generateStaticParams() {
  return allGrammarTopicParams();
}

type Props = { params: Promise<{ topic: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  return grammarTopicMetadata(topic);
}

export default async function GrammarTopicPage({ params }: Props) {
  const { topic } = await params;
  return <GrammarTopicView slug={topic} />;
}
