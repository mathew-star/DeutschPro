import "server-only";
import * as q from "@/db/queries/daily";
import { AUTHORED_PER_DAY, itemKey, parseNoun } from "@/lib/daily/compose";
import { getOrCreateDailySet, setQuestions } from "@/lib/daily/daily-service";
import { addDays, DEFAULT_TIME_ZONE, localDay } from "@/lib/daily/day";
import { dailyWordSnapshotSchema, DAILY_SET_SIZE, type DailyQuestionKind } from "@/lib/daily/schemas";
import type { DailyQuestionInput } from "@/lib/admin/validation/schemas";
import { AdminServiceError } from "@/lib/admin/services/admin-service";

/**
 * Admin view of daily practice: pool health per track, the schedule around
 * today, and the question bank. Admins plan in German time, so "today" here
 * is Berlin's day. Callers (server actions) authorize first.
 */

/** User-safe message; the admin action wrapper shows it as is. */
export class DailyAdminError extends AdminServiceError {}

const PAST_DAYS = 7;
const FUTURE_DAYS = 14;

const adminToday = () => localDay(new Date(), DEFAULT_TIME_ZONE);

// ── Tracks and pool health ──────────────────────────────────────────────────

export interface DailyTrack {
  /** Null = General. */
  professionId: string | null;
  name: string;
  words: number;
  authored: number;
  grammar: number;
  /** Roughly how many days until the scarcest source has to repeat. */
  freshDays: number;
}

/**
 * Each day uses 1 word of the day and up to 3 vocab questions (separate
 * rotations), up to 2 admin questions and 1 grammar question.
 */
function freshDays(words: number, authored: number, grammar: number): number {
  const vocabQuestionsPerDay = DAILY_SET_SIZE - Math.min(AUTHORED_PER_DAY, authored) - (grammar > 0 ? 1 : 0);
  const limits = [Math.floor(words / Math.max(1, vocabQuestionsPerDay))];
  if (authored > 0) limits.push(Math.floor(authored / Math.min(AUTHORED_PER_DAY, authored)));
  if (grammar > 0) limits.push(grammar);
  return Math.max(0, Math.min(...limits));
}

export async function listTracks(): Promise<DailyTrack[]> {
  const [professions, stats] = await Promise.all([q.listActiveProfessionsLite(), q.dailyPoolStats()]);
  const generalWords = stats.words.get(null) ?? 0;
  const generalAuthored = stats.authored.get(null) ?? 0;

  const general: DailyTrack = {
    professionId: null,
    name: "General",
    words: generalWords,
    authored: generalAuthored,
    grammar: stats.grammar,
    freshDays: freshDays(generalWords, generalAuthored, stats.grammar),
  };
  return [
    general,
    ...professions.map((p) => {
      const own = stats.words.get(p.id) ?? 0;
      // Mirrors the service: small profession pools borrow General words.
      const words = own < 20 ? own + generalWords : own;
      const authored = (stats.authored.get(p.id) ?? 0) + generalAuthored;
      return { professionId: p.id, name: p.name, words, authored, grammar: stats.grammar, freshDays: freshDays(words, authored, stats.grammar) };
    }),
  ];
}

// ── Schedule ────────────────────────────────────────────────────────────────

export interface ScheduledDay {
  id: string;
  day: string;
  source: "auto" | "admin";
  word: { label: string; en: string } | null;
  questions: { kind: DailyQuestionKind; label: string; prompt: string; answer: string }[];
  /** Signed-in learners who started this set. */
  plays: number;
  /** Today or later and nobody signed in has played it. */
  editable: boolean;
}

export interface Schedule {
  today: string;
  days: { day: string; set: ScheduledDay | null }[];
}

export async function getSchedule(professionId: string | null): Promise<Schedule> {
  const today = adminToday();
  const from = addDays(today, -PAST_DAYS);
  const to = addDays(today, FUTURE_DAYS - 1);
  const sets = await q.listTrackSets(professionId, from, to);
  const plays = await q.countPlaysBySet(sets.map((s) => s.id));
  const byDay = new Map(sets.map((s) => [s.day, s]));

  const days: Schedule["days"] = [];
  for (let d = from; d <= to; d = addDays(d, 1)) {
    const row = byDay.get(d);
    if (!row) {
      days.push({ day: d, set: null });
      continue;
    }
    const word = dailyWordSnapshotSchema.safeParse(row.wordJson);
    const count = plays.get(row.id) ?? 0;
    days.push({
      day: d,
      set: {
        id: row.id,
        day: row.day,
        source: row.source,
        word: word.success ? { label: `${word.data.article} ${word.data.noun}`, en: word.data.en } : null,
        questions: setQuestions(row).map((qn) => ({
          kind: qn.kind,
          label: qn.label,
          prompt: qn.prompt,
          answer: qn.options[qn.correctIndex] ?? "",
        })),
        plays: count,
        editable: row.day >= today && count === 0,
      },
    });
  }
  return { today, days };
}

/** Builds every missing set from today on, in order, so each one sees the ones before it. */
export async function prepareSchedule(professionId: string | null, days = FUTURE_DAYS): Promise<number> {
  const today = adminToday();
  let created = 0;
  for (let i = 0; i < days; i++) {
    const day = addDays(today, i);
    if (await q.findDailySet(day, professionId)) continue;
    await getOrCreateDailySet(day, professionId);
    created++;
  }
  return created;
}

async function editableSet(setId: string) {
  const set = await q.findDailySetById(setId);
  if (!set) throw new DailyAdminError("That day's set no longer exists.");
  if (set.day < adminToday()) throw new DailyAdminError("Past days can't be changed.");
  const plays = (await q.countPlaysBySet([set.id])).get(set.id) ?? 0;
  if (plays > 0) throw new DailyAdminError("Learners have already played this day, so it can't be changed.");
  return set;
}

/** Replaces a day's set with a new one that avoids everything the old one used. */
export async function reshuffleSet(setId: string): Promise<void> {
  const set = await editableSet(setId);
  await q.deleteDailySet(set.id);
  await getOrCreateDailySet(set.day, set.professionId, { source: "admin", avoid: set.itemKeys });
}

export async function searchWords(professionId: string | null, search: string) {
  const rows = await q.searchWordCandidates(professionId, search.trim());
  return rows.flatMap((r) => {
    const noun = parseNoun(r.wordDe);
    return noun ? [{ id: r.id, label: r.wordDe, en: r.wordEn }] : [];
  });
}

export async function swapWord(setId: string, vocabItemId: string): Promise<void> {
  const set = await editableSet(setId);
  const word = await q.findWordCandidate(vocabItemId);
  const noun = word ? parseNoun(word.wordDe) : null;
  if (!word || !noun || !word.sentenceDe) throw new DailyAdminError("Pick an active noun with an article and an example sentence.");
  if (word.professionId !== set.professionId && word.professionId !== null) {
    throw new DailyAdminError("That word belongs to another profession.");
  }
  if (set.itemKeys.includes(itemKey.vocab(word.id))) throw new DailyAdminError("That word is already a question on this day.");

  const itemKeys = [...set.itemKeys.filter((k) => !k.startsWith("w:")), itemKey.word(word.id)];
  await q.updateDailySetWord(
    set.id,
    {
      vocabItemId: word.id,
      article: noun.article,
      noun: noun.noun,
      en: word.wordEn,
      sentenceDe: word.sentenceDe,
      sentenceEn: word.sentenceEn ?? "",
      ipa: word.ipa,
    },
    itemKeys
  );
}

// ── Question bank ───────────────────────────────────────────────────────────

export async function listQuestions(filter: { professionId: string | null; search: string; page: number; pageSize: number }) {
  const { rows, total } = await q.listDailyQuestionsPage({
    professionId: filter.professionId,
    search: filter.search,
    limit: filter.pageSize,
    offset: (filter.page - 1) * filter.pageSize,
  });
  return {
    items: rows.map((r) => ({ ...r, updatedAt: r.updatedAt.toISOString() })),
    total,
    page: filter.page,
    pageSize: filter.pageSize,
  };
}

async function assertTrack(professionId: string | null) {
  if (professionId && !(await q.findActiveProfessionLite(professionId))) {
    throw new DailyAdminError("That profession doesn't exist or isn't active.");
  }
}

function toRow(input: DailyQuestionInput) {
  return {
    professionId: input.professionId,
    kind: input.kind,
    level: input.level,
    prompt: input.prompt,
    hint: input.hint,
    optionsJson: input.options,
    correctIndex: input.correctIndex,
    explanation: input.explanation,
    scheduledFor: input.scheduledFor,
    isActive: input.isActive,
  };
}

export async function createQuestion(input: DailyQuestionInput) {
  await assertTrack(input.professionId);
  return q.insertDailyQuestion(toRow(input));
}

/** Edits apply to days not built yet; existing days keep their snapshot. */
export async function updateQuestion(id: string, input: DailyQuestionInput) {
  await assertTrack(input.professionId);
  const row = await q.updateDailyQuestion(id, toRow(input));
  if (!row) throw new DailyAdminError("That question no longer exists.");
  return row;
}

export async function deleteQuestion(id: string): Promise<void> {
  if (!(await q.deleteDailyQuestion(id))) throw new DailyAdminError("That question no longer exists.");
}
