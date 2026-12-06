export type CefrLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type SkillTag = "grammar" | "vocabulary" | "reading" | "comprehension";

export type ProfessionCategory =
  | "healthcare"
  | "trades"
  | "engineering"
  | "services"
  | "other";

export type VocabCategoryTag =
  | "tool"
  | "action"
  | "safety"
  | "communication"
  | "other";

export type BlogStatus = "pending" | "approved" | "rejected" | "featured";

export type TestType = "general" | "profession";

export interface Question {
  id: string;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctOption: 0 | 1 | 2 | 3;
  explanation: string;
  cefrLevel: CefrLevel;
  skillTag: SkillTag;
  professionId: string | null;
  difficultyScore: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Profession {
  id: string;
  slug: string;
  nameEn: string;
  nameDe: string;
  category: ProfessionCategory;
  description: string;
  iconUrl: string | null;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface VocabularyItem {
  id: string;
  professionId: string | null;
  wordDe: string;
  wordEn: string;
  sentenceDe: string;
  sentenceEn: string;
  pronunciationIpa: string;
  imageUrl: string | null;
  categoryTag: VocabCategoryTag;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost {
  id: string;
  userId: string;
  authorName: string;
  title: string;
  slug: string;
  bodyMarkdown: string;
  professionTag: string;
  levelTag: string;
  status: BlogStatus;
  upvotes: number;
  rejectionReason: string | null;
  wordCount: number;
  createdAt: string;
  publishedAt: string | null;
  updatedAt: string;
}

export interface DashboardMetrics {
  testsToday: number;
  testsThisWeek: number;
  testsThisMonth: number;
  professionTests: number;
  generalTests: number;
  pendingBlogPosts: number;
  publishedPosts: number;
  activeProfessions: number;
}

export interface AnalyticsData {
  testsByDay: { date: string; general: number; profession: number }[];
  popularProfessions: { name: string; count: number }[];
  averageScoresByLevel: { level: CefrLevel; score: number }[];
  blogMetrics: {
    totalPosts: number;
    pendingPosts: number;
    approvedPosts: number;
    featuredPosts: number;
    totalUpvotes: number;
  };
}

export const GENERAL_PROFESSION_FILTER = "general" as const;

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface QuestionFilters {
  search?: string;
  cefrLevel?: CefrLevel | "all";
  skillTag?: SkillTag | "all";
  professionId?: string | "all";
  isActive?: boolean | "all";
  page?: number;
  pageSize?: number;
}

export interface VocabFilters {
  search?: string;
  categoryTag?: VocabCategoryTag | "all";
  isActive?: boolean | "all";
}

export interface BlogFilters {
  search?: string;
  status?: BlogStatus | "all";
  page?: number;
  pageSize?: number;
}

export type CreateQuestionInput = Omit<
  Question,
  "id" | "createdAt" | "updatedAt"
>;

export type UpdateQuestionInput = Partial<CreateQuestionInput>;

export type CreateProfessionInput = Omit<
  Profession,
  "id" | "createdAt" | "updatedAt"
>;

export type UpdateProfessionInput = Partial<CreateProfessionInput>;

export type CreateVocabInput = Omit<
  VocabularyItem,
  "id" | "createdAt" | "updatedAt"
>;

export type UpdateVocabInput = Partial<CreateVocabInput>;

export type LevelFeedbackRating = "accurate" | "too_high" | "too_low";

export interface LevelFeedbackData {
  counts: Record<LevelFeedbackRating, number>;
  recent: {
    rating: LevelFeedbackRating;
    comment: string | null;
    createdAt: string;
    cefr: CefrLevel | null;
    score: number | null;
    difficulty: string | null;
    profession: string | null;
  }[];
}
