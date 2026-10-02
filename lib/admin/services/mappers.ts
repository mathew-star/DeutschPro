import type {
  AdminBlogPostRow,
  ProfessionRow,
  QuestionRow,
  VocabRow,
} from "@/db/queries/admin";
import type {
  BlogPost,
  Profession,
  Question,
  VocabularyItem,
} from "@/lib/admin/types";

function wordCount(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function mapQuestion(row: QuestionRow): Question {
  return {
    id: row.id,
    questionText: row.questionText,
    optionA: row.optionA,
    optionB: row.optionB,
    optionC: row.optionC,
    optionD: row.optionD,
    correctOption: row.correctOption as Question["correctOption"],
    explanation: row.explanation ?? "",
    cefrLevel: row.cefrLevel,
    skillTag: row.skillTag,
    professionId: row.professionId,
    difficultyScore: row.difficultyScore,
    isActive: row.isActive,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export function mapProfession(row: ProfessionRow): Profession {
  return {
    id: row.id,
    slug: row.slug,
    nameEn: row.nameEn,
    nameDe: row.nameDe,
    category: row.category,
    description: row.description ?? "",
    iconUrl: row.iconUrl,
    isActive: row.isActive,
    sortOrder: row.sortOrder,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export function mapVocab(row: VocabRow): VocabularyItem {
  return {
    id: row.id,
    professionId: row.professionId,
    wordDe: row.wordDe,
    wordEn: row.wordEn,
    sentenceDe: row.sentenceDe ?? "",
    sentenceEn: row.sentenceEn ?? "",
    pronunciationIpa: row.pronunciationIpa ?? "",
    imageUrl: row.imageUrl,
    categoryTag: row.categoryTag,
    sortOrder: row.sortOrder,
    isActive: row.isActive,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

export function mapBlogPost(row: AdminBlogPostRow): BlogPost {
  return {
    id: row.id,
    userId: row.userId,
    authorName: row.authorName ?? "Unknown author",
    title: row.title,
    slug: row.slug,
    bodyMarkdown: row.bodyMarkdown,
    professionTag: row.professionTag ?? "",
    levelTag: row.levelTag ?? "",
    status: row.status,
    upvotes: row.upvotes,
    rejectionReason: row.rejectionReason,
    wordCount: wordCount(row.bodyMarkdown),
    createdAt: row.createdAt.toISOString(),
    publishedAt: row.publishedAt?.toISOString() ?? null,
    updatedAt: row.updatedAt.toISOString(),
  };
}
