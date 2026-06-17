import { createClient } from "@/lib/supabase/client";
import { GENERAL_PROFESSION_FILTER } from "@/lib/admin/types";
import type {
  AnalyticsData,
  BlogPost,
  CefrLevel,
  DashboardMetrics,
  PaginatedResult,
  Profession,
  Question,
  VocabularyItem,
} from "@/lib/admin/types";
import {
  mapBlogPost,
  mapProfession,
  mapQuestion,
  mapVocab,
  type BlogPostRow,
  type ProfessionRow,
  type QuestionRow,
  type VocabRow,
} from "@/lib/admin/services/mappers";

function db() {
  return createClient();
}

function fail(context: string, message?: string): never {
  throw new Error(message ? `${context}: ${message}` : context);
}

// ---------------------------------------------------------------------------
// Professions
// ---------------------------------------------------------------------------

export async function listProfessions(): Promise<Profession[]> {
  const { data, error } = await db()
    .from("professions")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) fail("Failed to load professions", error.message);
  return (data as ProfessionRow[]).map(mapProfession);
}

export async function getProfession(id: string): Promise<Profession | null> {
  const { data, error } = await db()
    .from("professions")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) fail("Failed to load profession", error.message);
  return data ? mapProfession(data as ProfessionRow) : null;
}

export async function createProfession(
  input: Omit<Profession, "id" | "createdAt" | "updatedAt">
): Promise<Profession> {
  const { data, error } = await db()
    .from("professions")
    .insert({
      slug: input.slug,
      name_en: input.nameEn,
      name_de: input.nameDe,
      category: input.category,
      description: input.description || null,
      icon_url: input.iconUrl,
      is_active: input.isActive,
      sort_order: input.sortOrder,
    })
    .select("*")
    .single();

  if (error) fail("Failed to create profession", error.message);
  return mapProfession(data as ProfessionRow);
}

export async function updateProfession(
  id: string,
  input: Partial<Omit<Profession, "id" | "createdAt" | "updatedAt">>
): Promise<Profession> {
  const patch: Record<string, unknown> = {};
  if (input.slug !== undefined) patch.slug = input.slug;
  if (input.nameEn !== undefined) patch.name_en = input.nameEn;
  if (input.nameDe !== undefined) patch.name_de = input.nameDe;
  if (input.category !== undefined) patch.category = input.category;
  if (input.description !== undefined) patch.description = input.description || null;
  if (input.iconUrl !== undefined) patch.icon_url = input.iconUrl;
  if (input.isActive !== undefined) patch.is_active = input.isActive;
  if (input.sortOrder !== undefined) patch.sort_order = input.sortOrder;

  const { data, error } = await db()
    .from("professions")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();

  if (error) fail("Failed to update profession", error.message);
  return mapProfession(data as ProfessionRow);
}

export async function deleteProfession(id: string): Promise<void> {
  const { error } = await db().from("professions").delete().eq("id", id);
  if (error) fail("Failed to delete profession", error.message);
}

// ---------------------------------------------------------------------------
// Questions
// ---------------------------------------------------------------------------

export async function listQuestions(
  filters: {
    search?: string;
    cefrLevel?: string;
    skillTag?: string;
    professionId?: string;
    isActive?: boolean | "all";
    page?: number;
    pageSize?: number;
  } = {}
): Promise<PaginatedResult<Question>> {
  const {
    search = "",
    cefrLevel = "all",
    skillTag = "all",
    professionId = "all",
    isActive = "all",
    page = 1,
    pageSize = 10,
  } = filters;

  let query = db()
    .from("questions")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (search) query = query.ilike("question_text", `%${search}%`);
  if (cefrLevel !== "all") query = query.eq("cefr_level", cefrLevel);
  if (skillTag !== "all") query = query.eq("skill_tag", skillTag);
  if (professionId === GENERAL_PROFESSION_FILTER) {
    query = query.is("profession_id", null);
  } else if (professionId !== "all") {
    query = query.eq("profession_id", professionId);
  }
  if (isActive !== "all") query = query.eq("is_active", isActive);

  const start = (page - 1) * pageSize;
  query = query.range(start, start + pageSize - 1);

  const { data, error, count } = await query;
  if (error) fail("Failed to load questions", error.message);

  return {
    data: (data as QuestionRow[]).map(mapQuestion),
    total: count ?? 0,
    page,
    pageSize,
  };
}

export async function getQuestion(id: string): Promise<Question | null> {
  const { data, error } = await db()
    .from("questions")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) fail("Failed to load question", error.message);
  return data ? mapQuestion(data as QuestionRow) : null;
}

function questionToRow(
  input: Partial<Omit<Question, "id" | "createdAt" | "updatedAt">>
) {
  const patch: Record<string, unknown> = {};
  if (input.questionText !== undefined) patch.question_text = input.questionText;
  if (input.optionA !== undefined) patch.option_a = input.optionA;
  if (input.optionB !== undefined) patch.option_b = input.optionB;
  if (input.optionC !== undefined) patch.option_c = input.optionC;
  if (input.optionD !== undefined) patch.option_d = input.optionD;
  if (input.correctOption !== undefined) patch.correct_option = input.correctOption;
  if (input.explanation !== undefined) patch.explanation = input.explanation || null;
  if (input.cefrLevel !== undefined) patch.cefr_level = input.cefrLevel;
  if (input.skillTag !== undefined) patch.skill_tag = input.skillTag;
  if (input.professionId !== undefined) patch.profession_id = input.professionId;
  if (input.difficultyScore !== undefined) patch.difficulty_score = input.difficultyScore;
  if (input.isActive !== undefined) patch.is_active = input.isActive;
  return patch;
}

export async function createQuestion(
  input: Omit<Question, "id" | "createdAt" | "updatedAt">
): Promise<Question> {
  const { data, error } = await db()
    .from("questions")
    .insert(questionToRow(input))
    .select("*")
    .single();

  if (error) fail("Failed to create question", error.message);
  return mapQuestion(data as QuestionRow);
}

export async function updateQuestion(
  id: string,
  input: Partial<Omit<Question, "id" | "createdAt" | "updatedAt">>
): Promise<Question> {
  const { data, error } = await db()
    .from("questions")
    .update(questionToRow(input))
    .eq("id", id)
    .select("*")
    .single();

  if (error) fail("Failed to update question", error.message);
  return mapQuestion(data as QuestionRow);
}

export async function deleteQuestion(id: string): Promise<void> {
  const { error } = await db().from("questions").delete().eq("id", id);
  if (error) fail("Failed to delete question", error.message);
}

export async function bulkImportQuestions(
  items: Omit<Question, "id" | "createdAt" | "updatedAt">[]
): Promise<number> {
  if (items.length === 0) return 0;
  const { data, error } = await db()
    .from("questions")
    .insert(items.map(questionToRow))
    .select("id");

  if (error) fail("Failed to import questions", error.message);
  return data?.length ?? 0;
}

// ---------------------------------------------------------------------------
// Vocabulary
// ---------------------------------------------------------------------------

export async function listVocab(
  professionId: string,
  filters: { search?: string; categoryTag?: string; isActive?: boolean | "all" } = {}
): Promise<VocabularyItem[]> {
  const { search = "", categoryTag = "all", isActive = "all" } = filters;

  let query = db()
    .from("vocab_items")
    .select("*")
    .eq("profession_id", professionId)
    .order("sort_order", { ascending: true });

  if (categoryTag !== "all") query = query.eq("category_tag", categoryTag);
  if (isActive !== "all") query = query.eq("is_active", isActive);
  if (search) query = query.or(`word_de.ilike.%${search}%,word_en.ilike.%${search}%`);

  const { data, error } = await query;
  if (error) fail("Failed to load vocabulary", error.message);
  return (data as VocabRow[]).map(mapVocab);
}

function vocabToRow(
  input: Partial<Omit<VocabularyItem, "id" | "createdAt" | "updatedAt">>
) {
  const patch: Record<string, unknown> = {};
  if (input.professionId !== undefined) patch.profession_id = input.professionId;
  if (input.wordDe !== undefined) patch.word_de = input.wordDe;
  if (input.wordEn !== undefined) patch.word_en = input.wordEn;
  if (input.sentenceDe !== undefined) patch.sentence_de = input.sentenceDe || null;
  if (input.sentenceEn !== undefined) patch.sentence_en = input.sentenceEn || null;
  if (input.pronunciationIpa !== undefined)
    patch.pronunciation_ipa = input.pronunciationIpa || null;
  if (input.imageUrl !== undefined) patch.image_url = input.imageUrl;
  if (input.categoryTag !== undefined) patch.category_tag = input.categoryTag;
  if (input.sortOrder !== undefined) patch.sort_order = input.sortOrder;
  if (input.isActive !== undefined) patch.is_active = input.isActive;
  return patch;
}

export async function createVocab(
  input: Omit<VocabularyItem, "id" | "createdAt" | "updatedAt">
): Promise<VocabularyItem> {
  const { data, error } = await db()
    .from("vocab_items")
    .insert(vocabToRow(input))
    .select("*")
    .single();

  if (error) fail("Failed to create vocabulary item", error.message);
  return mapVocab(data as VocabRow);
}

export async function updateVocab(
  id: string,
  input: Partial<Omit<VocabularyItem, "id" | "createdAt" | "updatedAt">>
): Promise<VocabularyItem> {
  const { data, error } = await db()
    .from("vocab_items")
    .update(vocabToRow(input))
    .eq("id", id)
    .select("*")
    .single();

  if (error) fail("Failed to update vocabulary item", error.message);
  return mapVocab(data as VocabRow);
}

export async function deleteVocab(id: string): Promise<void> {
  const { error } = await db().from("vocab_items").delete().eq("id", id);
  if (error) fail("Failed to delete vocabulary item", error.message);
}

export async function reorderVocab(
  _professionId: string,
  orderedIds: string[]
): Promise<void> {
  const client = db();
  const results = await Promise.all(
    orderedIds.map((id, index) =>
      client.from("vocab_items").update({ sort_order: index + 1 }).eq("id", id)
    )
  );
  const firstError = results.find((r) => r.error)?.error;
  if (firstError) fail("Failed to reorder vocabulary", firstError.message);
}

// ---------------------------------------------------------------------------
// Blog moderation
// ---------------------------------------------------------------------------

/**
 * blog_posts.user_id references auth.users (not profiles), so PostgREST cannot
 * embed the author directly. We resolve usernames in a second query.
 */
async function attachAuthors(rows: BlogPostRow[]): Promise<BlogPost[]> {
  const userIds = [...new Set(rows.map((r) => r.user_id))];
  if (userIds.length === 0) return [];

  const { data, error } = await db()
    .from("profiles")
    .select("id, username")
    .in("id", userIds);

  if (error) fail("Failed to load post authors", error.message);

  const usernames = new Map<string, string | null>();
  (data ?? []).forEach((p) =>
    usernames.set(p.id as string, p.username as string | null)
  );

  return rows.map((row) =>
    mapBlogPost({ ...row, author: { username: usernames.get(row.user_id) ?? null } })
  );
}

export async function listBlogPosts(
  filters: {
    search?: string;
    status?: string;
    page?: number;
    pageSize?: number;
  } = {}
): Promise<PaginatedResult<BlogPost>> {
  const { search = "", status = "all", page = 1, pageSize = 10 } = filters;

  let query = db()
    .from("blog_posts")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (status !== "all") query = query.eq("status", status);
  if (search) query = query.ilike("title", `%${search}%`);

  const start = (page - 1) * pageSize;
  query = query.range(start, start + pageSize - 1);

  const { data, error, count } = await query;
  if (error) fail("Failed to load blog posts", error.message);

  return {
    data: await attachAuthors(data as BlogPostRow[]),
    total: count ?? 0,
    page,
    pageSize,
  };
}

export async function getBlogPost(id: string): Promise<BlogPost | null> {
  const { data, error } = await db()
    .from("blog_posts")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) fail("Failed to load blog post", error.message);
  if (!data) return null;
  const [post] = await attachAuthors([data as BlogPostRow]);
  return post ?? null;
}

export async function updateBlogPost(
  id: string,
  input: Partial<Pick<BlogPost, "title" | "bodyMarkdown" | "professionTag" | "levelTag">>
): Promise<BlogPost> {
  const patch: Record<string, unknown> = {};
  if (input.title !== undefined) patch.title = input.title;
  if (input.bodyMarkdown !== undefined) patch.body_markdown = input.bodyMarkdown;
  if (input.professionTag !== undefined) patch.profession_tag = input.professionTag || null;
  if (input.levelTag !== undefined) patch.level_tag = input.levelTag || null;

  const { data, error } = await db()
    .from("blog_posts")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();

  if (error) fail("Failed to update blog post", error.message);
  const [post] = await attachAuthors([data as BlogPostRow]);
  return post;
}

export async function approveBlogPost(id: string): Promise<BlogPost> {
  const { data, error } = await db()
    .from("blog_posts")
    .update({
      status: "approved",
      rejection_reason: null,
      published_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) fail("Failed to approve blog post", error.message);
  const [post] = await attachAuthors([data as BlogPostRow]);
  return post;
}

export async function rejectBlogPost(
  id: string,
  rejectionReason: string
): Promise<BlogPost> {
  const { data, error } = await db()
    .from("blog_posts")
    .update({ status: "rejected", rejection_reason: rejectionReason })
    .eq("id", id)
    .select("*")
    .single();

  if (error) fail("Failed to reject blog post", error.message);
  const [post] = await attachAuthors([data as BlogPostRow]);
  return post;
}

export async function featureBlogPost(id: string): Promise<BlogPost> {
  const existing = await getBlogPost(id);
  const { data, error } = await db()
    .from("blog_posts")
    .update({
      status: "featured",
      published_at: existing?.publishedAt ?? new Date().toISOString(),
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) fail("Failed to feature blog post", error.message);
  const [post] = await attachAuthors([data as BlogPostRow]);
  return post;
}

// ---------------------------------------------------------------------------
// Dashboard + analytics
// ---------------------------------------------------------------------------

function startOfToday(): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

function daysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

async function resolveCount(
  builder: PromiseLike<{ count: number | null; error: { message: string } | null }>,
  context: string
): Promise<number> {
  const { count, error } = await builder;
  if (error) fail(context, error.message);
  return count ?? 0;
}

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  const client = db();
  const sessions = () =>
    client.from("test_sessions").select("*", { count: "exact", head: true });
  const blog = () =>
    client.from("blog_posts").select("*", { count: "exact", head: true });

  const [
    testsToday,
    testsThisWeek,
    testsThisMonth,
    generalTests,
    professionTests,
    pendingBlogPosts,
    publishedPosts,
    activeProfessions,
  ] = await Promise.all([
    resolveCount(sessions().gte("created_at", startOfToday()), "Failed to count tests"),
    resolveCount(sessions().gte("created_at", daysAgo(7)), "Failed to count tests"),
    resolveCount(sessions().gte("created_at", daysAgo(30)), "Failed to count tests"),
    resolveCount(sessions().eq("test_type", "general"), "Failed to count tests"),
    resolveCount(sessions().eq("test_type", "profession"), "Failed to count tests"),
    resolveCount(blog().eq("status", "pending"), "Failed to count posts"),
    resolveCount(blog().in("status", ["approved", "featured"]), "Failed to count posts"),
    resolveCount(
      client.from("professions").select("*", { count: "exact", head: true }).eq("is_active", true),
      "Failed to count professions"
    ),
  ]);

  return {
    testsToday,
    testsThisWeek,
    testsThisMonth,
    professionTests,
    generalTests,
    pendingBlogPosts,
    publishedPosts,
    activeProfessions,
  };
}

export async function getAnalytics(): Promise<AnalyticsData> {
  const client = db();

  const [sessionsRes, professionsRes, blogRes] = await Promise.all([
    client
      .from("test_sessions")
      .select("test_type, profession_id, cefr_estimate, score_percent, created_at")
      .gte("created_at", daysAgo(7)),
    client.from("professions").select("id, name_en"),
    client.from("blog_posts").select("status, upvotes"),
  ]);

  if (sessionsRes.error) fail("Failed to load analytics", sessionsRes.error.message);

  const sessions = (sessionsRes.data ?? []) as {
    test_type: "general" | "profession";
    profession_id: string | null;
    cefr_estimate: CefrLevel | null;
    score_percent: number | null;
    created_at: string;
  }[];

  const professionNames = new Map<string, string>();
  (professionsRes.data ?? []).forEach((p) =>
    professionNames.set(p.id as string, p.name_en as string)
  );

  // Tests by day (last 7 days, oldest → newest)
  const dayBuckets = new Map<string, { general: number; profession: number }>();
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toLocaleDateString("en-US", { weekday: "short" });
    dayBuckets.set(key, { general: 0, profession: 0 });
  }
  sessions.forEach((s) => {
    const key = new Date(s.created_at).toLocaleDateString("en-US", {
      weekday: "short",
    });
    const bucket = dayBuckets.get(key);
    if (bucket) bucket[s.test_type] += 1;
  });
  const testsByDay = Array.from(dayBuckets.entries()).map(([date, v]) => ({
    date,
    ...v,
  }));

  // Popular professions
  const professionCounts = new Map<string, number>();
  sessions.forEach((s) => {
    if (!s.profession_id) return;
    professionCounts.set(
      s.profession_id,
      (professionCounts.get(s.profession_id) ?? 0) + 1
    );
  });
  const popularProfessions = Array.from(professionCounts.entries())
    .map(([id, count]) => ({
      name: professionNames.get(id) ?? "Unknown",
      count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  // Average score by CEFR level
  const levelTotals = new Map<CefrLevel, { sum: number; n: number }>();
  sessions.forEach((s) => {
    if (!s.cefr_estimate || s.score_percent == null) return;
    const acc = levelTotals.get(s.cefr_estimate) ?? { sum: 0, n: 0 };
    acc.sum += Number(s.score_percent);
    acc.n += 1;
    levelTotals.set(s.cefr_estimate, acc);
  });
  const averageScoresByLevel = Array.from(levelTotals.entries()).map(
    ([level, { sum, n }]) => ({ level, score: Math.round(sum / n) })
  );

  const blog = (blogRes.data ?? []) as { status: string; upvotes: number }[];
  const blogMetrics = {
    totalPosts: blog.filter((b) => b.status !== "rejected").length,
    pendingPosts: blog.filter((b) => b.status === "pending").length,
    approvedPosts: blog.filter((b) => b.status === "approved").length,
    featuredPosts: blog.filter((b) => b.status === "featured").length,
    totalUpvotes: blog.reduce((sum, b) => sum + (b.upvotes ?? 0), 0),
  };

  return { testsByDay, popularProfessions, averageScoresByLevel, blogMetrics };
}
