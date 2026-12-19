/**
 * Client-facing admin data API used by the TanStack Query managers. Each
 * function calls the matching server action (where authorization and
 * validation happen) and unwraps its typed result, throwing on failure so
 * queries/mutations surface the message as usual.
 */
import * as actions from "@/lib/admin/services/actions";
import type { ActionResult } from "@/lib/admin/services/actions";
import type {
  BlogPost,
  CreateProfessionInput,
  CreateQuestionInput,
  CreateVocabInput,
  UpdateProfessionInput,
  UpdateQuestionInput,
  UpdateVocabInput,
} from "@/lib/admin/types";
import type { DailyQuestionFormValues } from "@/lib/admin/validation/schemas";

// Filters stay loosely typed (UI select values are plain strings); the server
// action validates them against the real enums.
type LooseFilters = Record<string, string | number | boolean | undefined>;

async function unwrap<T>(pending: Promise<ActionResult<T>>): Promise<T> {
  const result = await pending;
  if (!result.ok) throw new Error(result.error);
  return result.data;
}

export const listProfessions = () => unwrap(actions.listProfessionsAction());
export const getProfession = (id: string) => unwrap(actions.getProfessionAction(id));
export const createProfession = (input: CreateProfessionInput) =>
  unwrap(actions.createProfessionAction(input));
export const updateProfession = (id: string, input: UpdateProfessionInput) =>
  unwrap(actions.updateProfessionAction(id, input));
export const deleteProfession = (id: string) => unwrap(actions.deleteProfessionAction(id));

export const listQuestions = (filters: LooseFilters = {}) =>
  unwrap(actions.listQuestionsAction(filters));
export const getQuestion = (id: string) => unwrap(actions.getQuestionAction(id));
export const createQuestion = (input: CreateQuestionInput) =>
  unwrap(actions.createQuestionAction(input));
export const updateQuestion = (id: string, input: UpdateQuestionInput) =>
  unwrap(actions.updateQuestionAction(id, input));
export const deleteQuestion = (id: string) => unwrap(actions.deleteQuestionAction(id));
export const importQuestionsCsv = (csvText: string, commit: boolean) =>
  unwrap(actions.importQuestionsCsvAction(csvText, commit));

export const listVocab = (professionScope: string, filters: LooseFilters = {}) =>
  unwrap(actions.listVocabAction(professionScope, filters));
export const createVocab = (input: CreateVocabInput) => unwrap(actions.createVocabAction(input));
export const updateVocab = (id: string, input: UpdateVocabInput) =>
  unwrap(actions.updateVocabAction(id, input));
export const deleteVocab = (id: string) => unwrap(actions.deleteVocabAction(id));
export const importVocabCsv = (csvText: string, commit: boolean) =>
  unwrap(actions.importVocabCsvAction(csvText, commit));
export const reorderVocab = (professionScope: string, orderedIds: string[]) =>
  unwrap(actions.reorderVocabAction(professionScope, orderedIds));

export const listBlogPosts = (filters: LooseFilters = {}) =>
  unwrap(actions.listBlogPostsAction(filters));
export const getBlogPost = (id: string) => unwrap(actions.getBlogPostAction(id));
export const updateBlogPost = (
  id: string,
  input: Partial<Pick<BlogPost, "title" | "bodyMarkdown" | "professionTag" | "levelTag">>
) => unwrap(actions.updateBlogPostAction(id, input));
/** Moderation calls take the reviewed post, so the server can refuse a changed one. */
type ReviewedPost = Pick<BlogPost, "id" | "updatedAt">;
export const approveBlogPost = (post: ReviewedPost) =>
  unwrap(actions.approveBlogPostAction(post.id, post.updatedAt));
export const rejectBlogPost = (post: ReviewedPost, reason: string) =>
  unwrap(actions.rejectBlogPostAction(post.id, post.updatedAt, reason));
export const featureBlogPost = (post: ReviewedPost) =>
  unwrap(actions.featureBlogPostAction(post.id, post.updatedAt));

export const getDashboardMetrics = () => unwrap(actions.getDashboardMetricsAction());
export const getAnalytics = () => unwrap(actions.getAnalyticsAction());
export const getLevelFeedback = () => unwrap(actions.getLevelFeedbackAction());

// Daily practice: `track` is "general" or a profession id.
export const listDailyTracks = () => unwrap(actions.listDailyTracksAction());
export const getDailySchedule = (track: string) => unwrap(actions.getDailyScheduleAction(track));
export const prepareDailySchedule = (track: string) => unwrap(actions.prepareDailyScheduleAction(track));
export const reshuffleDailySet = (setId: string) => unwrap(actions.reshuffleDailySetAction(setId));
export const searchDailyWords = (track: string, query: string) =>
  unwrap(actions.searchDailyWordsAction(track, query));
export const swapDailyWord = (setId: string, vocabItemId: string) =>
  unwrap(actions.swapDailyWordAction(setId, vocabItemId));
export const listDailyQuestions = (track: string, filters: LooseFilters = {}) =>
  unwrap(actions.listDailyQuestionsAction(track, filters));
export const createDailyQuestion = (input: DailyQuestionFormValues) =>
  unwrap(actions.createDailyQuestionAction(input));
export const updateDailyQuestion = (id: string, input: DailyQuestionFormValues) =>
  unwrap(actions.updateDailyQuestionAction(id, input));
export const deleteDailyQuestion = (id: string) => unwrap(actions.deleteDailyQuestionAction(id));
