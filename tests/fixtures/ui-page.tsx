import { TestSetupCard } from "@/components/test/test-setup-card";
import { TestRunner } from "@/components/test/test-runner";
import { BlogEditor } from "@/components/blog/blog-editor";
import { PublicHeader } from "@/components/public/site-chrome";
import { PageHeader } from "@/components/public/page-header";
import { VocabFlashcards } from "@/components/public/vocab-flashcards";

export default async function ReviewHarness({ searchParams }: { searchParams: Promise<{ mode?: string }> }) {
  const { mode } = await searchParams;
  if (mode === "error") throw new Error("Deliberate local UI fixture error");
  if (mode === "runner") return <main className="lp min-h-dvh p-5" style={{ background: "#191919" }}><TestRunner token="00000000-0000-4000-8000-000000000001" testType="general" professionName={null} settings={{ testType: "general", professionSlug: null, difficulty: "mixed", questionCount: 2, timerMode: "none", timerSeconds: null, skillFocus: "all" }} questions={[1, 2].map(n => ({ id: `question-${n}`, questionText: `UI fixture question ${n}`, options: ["Option A", "Option B", "Option C", "Option D"], cefrLevel: "A1", skillTag: "grammar" }))} /></main>;
  if (mode === "editor") return <div><PublicHeader /><main className="mx-auto max-w-3xl px-5 py-8"><h1>Write a story</h1><BlogEditor professions={[]} /></main></div>;
  if (mode === "cards") return <div><PublicHeader /><main className="min-h-dvh bg-[#191919] p-5"><VocabFlashcards scope="review-fixture" accent="#2546E8" items={[{ id: "fixture-card", wordDe: "UI fixture word", wordEn: "Fixture meaning", sentenceDe: "A long example sentence verifies that the back of the card remains readable on small phones and can scroll when content needs more space.", sentenceEn: "", pronunciationIpa: "", imageUrl: null, categoryTag: "other" }]} /></main></div>;
  return <div><PublicHeader /><main><PageHeader width="narrow" back={{ href: "/test", label: "All tests" }} eyebrow="General German test" title="Set up your test" description="Choose a level and question count. Adjust the timer or skill focus if you need to." /><div className="mx-auto max-w-3xl px-5 py-8"><TestSetupCard testType="general" professionSlug={null} availabilityByDifficulty={{ mixed: 100, beginner: 40, intermediate: 40, advanced: 20 }} /></div></main></div>;
}
