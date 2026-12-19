"use server";

/**
 * Admin server actions — the real security boundary for the admin panel.
 * Every action authorizes with `requireAdmin()` and validates its input with
 * Zod before touching the database, then revalidates affected public pages.
 *
 * Results are typed (`ActionResult`) instead of thrown, because Next.js
 * redacts thrown server-action errors in production.
 */

import { revalidatePath } from "next/cache";
import { z } from "zod";
import * as svc from "@/lib/admin/services/admin-service";
import { AdminServiceError } from "@/lib/admin/services/admin-service";
import {
  blogRejectSchema,
  dailyQuestionInputSchema,
  professionSchema,
  questionSchema,
  vocabSchema,
} from "@/lib/admin/validation/schemas";
import { GENERAL_PROFESSION_FILTER } from "@/lib/admin/types";
import { MAX_IMPORT_BYTES } from "@/lib/admin/import/shared";
import { AuthorizationError, requireAdmin } from "@/lib/auth/session";
import * as daily from "@/lib/daily/admin-service";

export type ActionResult<T> = { ok: true; data: T } | { ok: false; error: string };

const id = z.uuid();
/** The `updatedAt` of the post version the moderator reviewed. */
const reviewedVersion = z.iso.datetime().transform((value) => new Date(value));
const nullableUuid = z.uuid().nullable();
const scope = z.union([z.literal(GENERAL_PROFESSION_FILTER), z.uuid()]);
const search = z.string().trim().max(200).default("");
const activeFilter = z.union([z.boolean(), z.literal("all")]).default("all");
/** Optional image/icon URL: empty input clears it; only http(s) is accepted. */
const optionalHttpUrl = z
  .union([z.url({ protocol: /^https?$/ }).max(2048), z.literal("")])
  .nullable()
  .transform((v) => v || null);

const questionInput = questionSchema.extend({
  questionText: questionSchema.shape.questionText.max(2000),
  explanation: z.string().max(4000),
  professionId: nullableUuid,
});
const professionInput = professionSchema.extend({
  slug: professionSchema.shape.slug.max(80),
  iconUrl: optionalHttpUrl,
});
const dailyQuestionInput = dailyQuestionInputSchema;
const vocabInput = vocabSchema.extend({
  professionId: nullableUuid,
  imageUrl: optionalHttpUrl,
});

const questionFilters = z
  .object({
    search,
    cefrLevel: z.enum(["all", "A1", "A2", "B1", "B2", "C1", "C2"]).default("all"),
    skillTag: z.enum(["all", "grammar", "vocabulary", "reading", "comprehension"]).default("all"),
    professionId: z.union([z.literal("all"), scope]).default("all"),
    isActive: activeFilter,
    page: z.number().int().min(1).max(10_000).default(1),
    pageSize: z.number().int().min(1).max(100).default(10),
  })
  .default({
    search: "",
    cefrLevel: "all",
    skillTag: "all",
    professionId: "all",
    isActive: "all",
    page: 1,
    pageSize: 10,
  });

const vocabFilters = z
  .object({
    search,
    categoryTag: z
      .enum(["all", "tool", "action", "safety", "communication", "other"])
      .default("all"),
    isActive: activeFilter,
  })
  .default({ search: "", categoryTag: "all", isActive: "all" });

const blogFilters = z
  .object({
    search,
    status: z.enum(["all", "pending", "approved", "rejected", "featured"]).default("all"),
    page: z.number().int().min(1).max(10_000).default(1),
    pageSize: z.number().int().min(1).max(100).default(10),
  })
  .default({ search: "", status: "all", page: 1, pageSize: 10 });

const csvText = z
  .string()
  .max(MAX_IMPORT_BYTES, "File is too large (max 900 KB). Split it into smaller files.");
const commitFlag = z.boolean();

const blogEdit = z.object({
  title: z.string().trim().min(8).max(120).optional(),
  bodyMarkdown: z.string().min(120).max(20_000).optional(),
  professionTag: z.string().max(80).optional(),
  levelTag: z.union([z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]), z.literal("")]).optional(),
});

async function run<T>(context: string, fn: () => Promise<T>): Promise<ActionResult<T>> {
  try {
    await requireAdmin();
    return { ok: true, data: await fn() };
  } catch (error) {
    if (error instanceof AuthorizationError) {
      return { ok: false, error: "You don't have admin access. Please sign in again." };
    }
    if (error instanceof z.ZodError) {
      const first = error.issues[0];
      return { ok: false, error: first ? `${first.path.join(".") || "input"}: ${first.message}` : "Invalid input." };
    }
    if (error instanceof AdminServiceError) return { ok: false, error: error.message };
    console.error(`[admin:${context}]`, error);
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}

/**
 * Professions, vocab and questions feed most public pages (ISR: vocabulary
 * lists, test hub, test setup availability counts); refresh them all.
 */
function revalidateContent() {
  revalidatePath("/", "layout");
}

function revalidateBlog() {
  revalidatePath("/blog", "layout");
  revalidatePath("/");
  // Author profiles list their published stories.
  revalidatePath("/u/[username]", "page");
}

// Professions ---------------------------------------------------------------

export async function listProfessionsAction() {
  return run("listProfessions", () => svc.listProfessions());
}

export async function getProfessionAction(professionId: unknown) {
  return run("getProfession", () => svc.getProfession(id.parse(professionId)));
}

export async function createProfessionAction(input: unknown) {
  return run("createProfession", async () => {
    const created = await svc.createProfession(professionInput.parse(input));
    revalidateContent();
    return created;
  });
}

export async function updateProfessionAction(professionId: unknown, input: unknown) {
  return run("updateProfession", async () => {
    const updated = await svc.updateProfession(
      id.parse(professionId),
      professionInput.partial().parse(input)
    );
    revalidateContent();
    return updated;
  });
}

export async function deleteProfessionAction(professionId: unknown) {
  return run("deleteProfession", async () => {
    await svc.deleteProfession(id.parse(professionId));
    revalidateContent();
  });
}

// Questions -----------------------------------------------------------------

export async function listQuestionsAction(filters: unknown) {
  return run("listQuestions", () => svc.listQuestions(questionFilters.parse(filters)));
}

export async function getQuestionAction(questionId: unknown) {
  return run("getQuestion", () => svc.getQuestion(id.parse(questionId)));
}

export async function createQuestionAction(input: unknown) {
  return run("createQuestion", async () => {
    const created = await svc.createQuestion(questionInput.parse(input));
    revalidateContent();
    return created;
  });
}

export async function updateQuestionAction(questionId: unknown, input: unknown) {
  return run("updateQuestion", async () => {
    const updated = await svc.updateQuestion(
      id.parse(questionId),
      questionInput.partial().parse(input)
    );
    revalidateContent();
    return updated;
  });
}

export async function deleteQuestionAction(questionId: unknown) {
  return run("deleteQuestion", async () => {
    await svc.deleteQuestion(id.parse(questionId));
    revalidateContent();
  });
}

/** `commit: false` validates and previews; `commit: true` inserts (all-or-nothing). */
export async function importQuestionsCsvAction(text: unknown, commit: unknown) {
  return run("importQuestionsCsv", async () => {
    const shouldCommit = commitFlag.parse(commit);
    const result = await svc.importQuestionsCsv(csvText.parse(text), shouldCommit);
    if (result.inserted > 0) revalidateContent();
    return result;
  });
}

// Vocabulary ----------------------------------------------------------------

export async function listVocabAction(professionScope: unknown, filters: unknown) {
  return run("listVocab", () =>
    svc.listVocab(scope.parse(professionScope), vocabFilters.parse(filters))
  );
}

export async function createVocabAction(input: unknown) {
  return run("createVocab", async () => {
    const created = await svc.createVocab(vocabInput.parse(input));
    revalidateContent();
    return created;
  });
}

export async function updateVocabAction(vocabId: unknown, input: unknown) {
  return run("updateVocab", async () => {
    const updated = await svc.updateVocab(id.parse(vocabId), vocabInput.partial().parse(input));
    revalidateContent();
    return updated;
  });
}

export async function deleteVocabAction(vocabId: unknown) {
  return run("deleteVocab", async () => {
    await svc.deleteVocab(id.parse(vocabId));
    revalidateContent();
  });
}

/** `commit: false` validates and previews; `commit: true` inserts (all-or-nothing). */
export async function importVocabCsvAction(text: unknown, commit: unknown) {
  return run("importVocabCsv", async () => {
    const shouldCommit = commitFlag.parse(commit);
    const result = await svc.importVocabCsv(csvText.parse(text), shouldCommit);
    if (result.inserted > 0) revalidateContent();
    return result;
  });
}

export async function reorderVocabAction(professionScope: unknown, orderedIds: unknown) {
  return run("reorderVocab", async () => {
    await svc.reorderVocab(scope.parse(professionScope), z.array(id).max(2000).parse(orderedIds));
    revalidateContent();
  });
}

// Blog moderation -----------------------------------------------------------

export async function listBlogPostsAction(filters: unknown) {
  return run("listBlogPosts", () => svc.listBlogPosts(blogFilters.parse(filters)));
}

export async function getBlogPostAction(postId: unknown) {
  return run("getBlogPost", () => svc.getBlogPost(id.parse(postId)));
}

export async function updateBlogPostAction(postId: unknown, input: unknown) {
  return run("updateBlogPost", async () => {
    const updated = await svc.updateBlogPost(id.parse(postId), blogEdit.parse(input));
    revalidateBlog();
    return updated;
  });
}

export async function approveBlogPostAction(postId: unknown, seenUpdatedAt: unknown) {
  return run("approveBlogPost", async () => {
    const post = await svc.approveBlogPost(id.parse(postId), reviewedVersion.parse(seenUpdatedAt));
    revalidateBlog();
    return post;
  });
}

export async function rejectBlogPostAction(postId: unknown, seenUpdatedAt: unknown, reason: unknown) {
  return run("rejectBlogPost", async () => {
    const { rejectionReason } = blogRejectSchema.parse({ rejectionReason: reason });
    const post = await svc.rejectBlogPost(
      id.parse(postId),
      reviewedVersion.parse(seenUpdatedAt),
      rejectionReason.slice(0, 1000)
    );
    revalidateBlog();
    return post;
  });
}

export async function featureBlogPostAction(postId: unknown, seenUpdatedAt: unknown) {
  return run("featureBlogPost", async () => {
    const post = await svc.featureBlogPost(id.parse(postId), reviewedVersion.parse(seenUpdatedAt));
    revalidateBlog();
    return post;
  });
}

// Dashboard + analytics -----------------------------------------------------

export async function getDashboardMetricsAction() {
  return run("getDashboardMetrics", () => svc.getDashboardMetrics());
}

export async function getAnalyticsAction() {
  return run("getAnalytics", () => svc.getAnalytics());
}

export async function getLevelFeedbackAction() {
  return run("getLevelFeedback", () => svc.getLevelFeedback());
}

// Daily practice ------------------------------------------------------------

/** "general" or a profession id; null means the General track. */
const dailyTrack = scope.transform((v) => (v === GENERAL_PROFESSION_FILTER ? null : v));

const dailyQuestionFilters = z
  .object({
    search,
    page: z.number().int().min(1).max(10_000).default(1),
    pageSize: z.number().int().min(1).max(100).default(20),
  })
  .default({ search: "", page: 1, pageSize: 20 });

/** The daily page is client-rendered from /api/daily; only the hub shell is cached. */
function revalidateDaily() {
  revalidatePath("/today");
}

export async function listDailyTracksAction() {
  return run("listDailyTracks", () => daily.listTracks());
}

export async function getDailyScheduleAction(track: unknown) {
  return run("getDailySchedule", () => daily.getSchedule(dailyTrack.parse(track)));
}

export async function prepareDailyScheduleAction(track: unknown) {
  return run("prepareDailySchedule", () => daily.prepareSchedule(dailyTrack.parse(track)));
}

export async function reshuffleDailySetAction(setId: unknown) {
  return run("reshuffleDailySet", async () => {
    await daily.reshuffleSet(id.parse(setId));
    revalidateDaily();
  });
}

export async function searchDailyWordsAction(track: unknown, query: unknown) {
  return run("searchDailyWords", () => daily.searchWords(dailyTrack.parse(track), search.parse(query)));
}

export async function swapDailyWordAction(setId: unknown, vocabItemId: unknown) {
  return run("swapDailyWord", async () => {
    await daily.swapWord(id.parse(setId), id.parse(vocabItemId));
    revalidateDaily();
  });
}

export async function listDailyQuestionsAction(track: unknown, filters: unknown) {
  return run("listDailyQuestions", () =>
    daily.listQuestions({ professionId: dailyTrack.parse(track), ...dailyQuestionFilters.parse(filters) })
  );
}

export async function createDailyQuestionAction(input: unknown) {
  return run("createDailyQuestion", () => daily.createQuestion(dailyQuestionInput.parse(input)));
}

export async function updateDailyQuestionAction(questionId: unknown, input: unknown) {
  return run("updateDailyQuestion", () => daily.updateQuestion(id.parse(questionId), dailyQuestionInput.parse(input)));
}

export async function deleteDailyQuestionAction(questionId: unknown) {
  return run("deleteDailyQuestion", () => daily.deleteQuestion(id.parse(questionId)));
}
