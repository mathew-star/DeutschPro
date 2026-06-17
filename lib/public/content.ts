import "server-only";
import { createPublicClient } from "@/lib/supabase/public-client";
import type { CategoryKey } from "@/lib/design/tokens";

export interface PublicProfession {
  id: string;
  slug: string;
  nameEn: string;
  nameDe: string;
  category: CategoryKey;
  description: string;
  iconUrl: string | null;
  vocabCount: number;
}

export interface PublicVocabItem {
  id: string;
  wordDe: string;
  wordEn: string;
  sentenceDe: string;
  sentenceEn: string;
  pronunciationIpa: string;
  imageUrl: string | null;
  categoryTag: string;
}

export interface PublicVocabPreview extends PublicVocabItem {
  professionName: string;
  professionSlug: string;
  category: CategoryKey;
}

type ProfessionRow = {
  id: string;
  slug: string;
  name_en: string;
  name_de: string;
  category: CategoryKey;
  description: string | null;
  icon_url: string | null;
};

type VocabRow = {
  id: string;
  profession_id: string;
  word_de: string;
  word_en: string;
  sentence_de: string | null;
  sentence_en: string | null;
  pronunciation_ipa: string | null;
  image_url: string | null;
  category_tag: string;
};

function mapVocab(row: VocabRow): PublicVocabItem {
  return {
    id: row.id,
    wordDe: row.word_de,
    wordEn: row.word_en,
    sentenceDe: row.sentence_de ?? "",
    sentenceEn: row.sentence_en ?? "",
    pronunciationIpa: row.pronunciation_ipa ?? "",
    imageUrl: row.image_url,
    categoryTag: row.category_tag,
  };
}

/** All active professions with their active vocabulary counts. */
export async function getActiveProfessions(): Promise<PublicProfession[]> {
  const supabase = createPublicClient();

  const [{ data: profData, error: profError }, { data: vocabData, error: vocabError }] =
    await Promise.all([
      supabase
        .from("professions")
        .select("id, slug, name_en, name_de, category, description, icon_url")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("name_en", { ascending: true }),
      supabase.from("vocab_items").select("profession_id").eq("is_active", true),
    ]);

  if (profError) throw new Error(profError.message);
  if (vocabError) throw new Error(vocabError.message);

  const counts = new Map<string, number>();
  (vocabData ?? []).forEach((v) => {
    const id = (v as { profession_id: string }).profession_id;
    counts.set(id, (counts.get(id) ?? 0) + 1);
  });

  return (profData as ProfessionRow[]).map((row) => ({
    id: row.id,
    slug: row.slug,
    nameEn: row.name_en,
    nameDe: row.name_de,
    category: row.category,
    description: row.description ?? "",
    iconUrl: row.icon_url,
    vocabCount: counts.get(row.id) ?? 0,
  }));
}

/** Active profession by slug, or null when missing/inactive. */
export async function getProfessionBySlug(
  slug: string
): Promise<PublicProfession | null> {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("professions")
    .select("id, slug, name_en, name_de, category, description, icon_url")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!data) return null;

  const row = data as ProfessionRow;
  const { count } = await supabase
    .from("vocab_items")
    .select("*", { count: "exact", head: true })
    .eq("profession_id", row.id)
    .eq("is_active", true);

  return {
    id: row.id,
    slug: row.slug,
    nameEn: row.name_en,
    nameDe: row.name_de,
    category: row.category,
    description: row.description ?? "",
    iconUrl: row.icon_url,
    vocabCount: count ?? 0,
  };
}

/** Active vocabulary for a profession, ordered for display. */
export async function getVocabForProfession(
  professionId: string
): Promise<PublicVocabItem[]> {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("vocab_items")
    .select(
      "id, profession_id, word_de, word_en, sentence_de, sentence_en, pronunciation_ipa, image_url, category_tag"
    )
    .eq("profession_id", professionId)
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);
  return (data as VocabRow[]).map(mapVocab);
}

/** Slugs of active professions — for generateStaticParams. */
export async function getActiveProfessionSlugs(): Promise<string[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("professions")
    .select("slug")
    .eq("is_active", true);

  if (error) throw new Error(error.message);
  return (data ?? []).map((r) => (r as { slug: string }).slug);
}

/** A small cross-profession vocab sample for the landing preview. */
export async function getVocabPreview(limit = 5): Promise<PublicVocabPreview[]> {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("vocab_items")
    .select(
      "id, profession_id, word_de, word_en, sentence_de, sentence_en, pronunciation_ipa, image_url, category_tag, professions!inner(name_en, slug, category, is_active)"
    )
    .eq("is_active", true)
    .eq("professions.is_active", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error(error.message);

  type JoinedProfession = { name_en: string; slug: string; category: CategoryKey };

  return (data ?? []).map((row) => {
    const r = row as unknown as VocabRow & {
      professions: JoinedProfession | JoinedProfession[];
    };
    const prof = Array.isArray(r.professions) ? r.professions[0] : r.professions;
    return {
      ...mapVocab(r),
      professionName: prof.name_en,
      professionSlug: prof.slug,
      category: prof.category,
    };
  });
}
