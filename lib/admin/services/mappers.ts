import type {
  BlogPost,
  Profession,
  Question,
  VocabularyItem,
} from "@/lib/admin/types";

export type QuestionRow = {
  id: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option: number;
  explanation: string | null;
  cefr_level: Question["cefrLevel"];
  skill_tag: Question["skillTag"];
  profession_id: string | null;
  difficulty_score: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type ProfessionRow = {
  id: string;
  slug: string;
  name_en: string;
  name_de: string;
  category: Profession["category"];
  description: string | null;
  icon_url: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type VocabRow = {
  id: string;
  profession_id: string;
  word_de: string;
  word_en: string;
  sentence_de: string | null;
  sentence_en: string | null;
  pronunciation_ipa: string | null;
  image_url: string | null;
  category_tag: VocabularyItem["categoryTag"];
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type BlogPostRow = {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  body_markdown: string;
  profession_tag: string | null;
  level_tag: string | null;
  status: BlogPost["status"];
  upvotes: number;
  rejection_reason: string | null;
  created_at: string;
  published_at: string | null;
  updated_at: string;
  author?: { username: string | null } | null;
};

function wordCount(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function mapQuestion(row: QuestionRow): Question {
  return {
    id: row.id,
    questionText: row.question_text,
    optionA: row.option_a,
    optionB: row.option_b,
    optionC: row.option_c,
    optionD: row.option_d,
    correctOption: row.correct_option as Question["correctOption"],
    explanation: row.explanation ?? "",
    cefrLevel: row.cefr_level,
    skillTag: row.skill_tag,
    professionId: row.profession_id,
    difficultyScore: row.difficulty_score,
    isActive: row.is_active,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapProfession(row: ProfessionRow): Profession {
  return {
    id: row.id,
    slug: row.slug,
    nameEn: row.name_en,
    nameDe: row.name_de,
    category: row.category,
    description: row.description ?? "",
    iconUrl: row.icon_url,
    isActive: row.is_active,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapVocab(row: VocabRow): VocabularyItem {
  return {
    id: row.id,
    professionId: row.profession_id,
    wordDe: row.word_de,
    wordEn: row.word_en,
    sentenceDe: row.sentence_de ?? "",
    sentenceEn: row.sentence_en ?? "",
    pronunciationIpa: row.pronunciation_ipa ?? "",
    imageUrl: row.image_url,
    categoryTag: row.category_tag,
    sortOrder: row.sort_order,
    isActive: row.is_active,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapBlogPost(row: BlogPostRow): BlogPost {
  return {
    id: row.id,
    userId: row.user_id,
    authorName: row.author?.username ?? "Unknown author",
    title: row.title,
    slug: row.slug,
    bodyMarkdown: row.body_markdown,
    professionTag: row.profession_tag ?? "",
    levelTag: row.level_tag ?? "",
    status: row.status,
    upvotes: row.upvotes,
    rejectionReason: row.rejection_reason,
    wordCount: wordCount(row.body_markdown),
    createdAt: row.created_at,
    publishedAt: row.published_at,
    updatedAt: row.updated_at,
  };
}
