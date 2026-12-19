import "server-only";
import { randomInt } from "node:crypto";
import * as q from "@/db/queries/daily";
import type { DailySetRow } from "@/db/queries/daily";
import {
  composeDailySet,
  parseNoun,
  seededRandom,
  usageDistances,
  type AuthoredCandidate,
  type GrammarCandidate,
  type WordCandidate,
} from "@/lib/daily/compose";
import { addDays, dayNumber, localDay } from "@/lib/daily/day";
import {
  dailyQuestionsSnapshotSchema,
  dailyWordSnapshotSchema,
  IMPORT_MAX_DAYS,
  type AnswerFeedback,
  type AnswerRequest,
  type AnswerResponse,
  type DailyActivityResponse,
  type DailyMeView,
  type DailyQuestionSnapshot,
  type DailySetView,
  type DailyStep,
  type DailyTodayResponse,
  type ImportRequest,
} from "@/lib/daily/schemas";
import { currentWeek, summarizeStreak } from "@/lib/daily/streak";

/** How far either side of a day the no-repeat rule looks. */
const USAGE_WINDOW_DAYS = 90;
/** Profession tracks with fewer nouns than this also draw from General vocabulary. */
const MIN_TRACK_WORDS = 20;
/** Activity calendar length: 53 weeks covers a full year in any column layout. */
const ACTIVITY_DAYS = 53 * 7;

export type DailyResult<T> = { ok: true; data: T } | { ok: false; status: 400 | 404 | 409 | 410; error: string };

const fail = (status: 400 | 404 | 409 | 410, error: string) => ({ ok: false as const, status, error });

// ── Sets ────────────────────────────────────────────────────────────────────

function toWordCandidates(rows: Awaited<ReturnType<typeof q.listWordCandidates>>): WordCandidate[] {
  return rows.flatMap((row) => {
    const noun = parseNoun(row.wordDe);
    if (!noun || !row.sentenceDe) return [];
    return [
      {
        id: row.id,
        ...noun,
        en: row.wordEn,
        sentenceDe: row.sentenceDe,
        sentenceEn: row.sentenceEn ?? "",
        ipa: row.ipa,
      },
    ];
  });
}

async function loadCandidates(professionId: string | null, day: string, avoid: readonly string[]) {
  const [trackWords, authoredRows, grammarRows, usage] = await Promise.all([
    q.listWordCandidates(professionId),
    q.listAuthoredCandidates(professionId),
    q.listGrammarCandidates(),
    q.listTrackUsage(professionId, addDays(day, -USAGE_WINDOW_DAYS), addDays(day, USAGE_WINDOW_DAYS)),
  ]);

  let words = toWordCandidates(trackWords);
  if (professionId && words.length < MIN_TRACK_WORDS) {
    words = [...words, ...toWordCandidates(await q.listWordCandidates(null))];
  }

  const authored: AuthoredCandidate[] = authoredRows.map((row) => ({
    id: row.id,
    kind: row.kind,
    prompt: row.prompt,
    hint: row.hint,
    options: row.options,
    correctIndex: row.correctIndex,
    explanation: row.explanation,
    scheduledFor: row.scheduledFor,
    trackSpecific: row.professionId !== null,
  }));

  const grammar: GrammarCandidate[] = grammarRows.flatMap((row) =>
    row.options.length >= 2 && row.correctIndex < row.options.length
      ? [
          {
            id: row.id,
            prompt: row.prompt,
            options: row.options,
            correctIndex: row.correctIndex,
            explanation: row.explanation ?? "",
            lessonSlug: row.lessonSlug,
            lessonTitle: row.lessonTitle,
          },
        ]
      : []
  );

  const distance = usageDistances(
    dayNumber(day),
    usage.map((u) => ({ day: dayNumber(u.day), itemKeys: u.itemKeys }))
  );
  // Items of a set being reshuffled rank last, so the new set really differs.
  for (const key of avoid) distance.set(key, 0);
  return { words, authored, grammar, distance };
}

/** Composes and stores a set for a track and day; a concurrent insert wins harmlessly. */
async function createDailySet(day: string, professionId: string | null, source: "auto" | "admin", avoid: readonly string[]) {
  const candidates = await loadCandidates(professionId, day, avoid);
  const composed = composeDailySet({ day, ...candidates }, seededRandom(randomInt(2 ** 31)));
  await q.insertDailySetIfMissing({ day, professionId, ...composed, source });
  const row = await q.findDailySet(day, professionId);
  if (!row) throw new Error(`daily set for ${day} was not created`);
  return row;
}

/** The track's set for a day, created on first request. Unknown or inactive professions fall back to General. */
export async function getOrCreateDailySet(
  day: string,
  professionId: string | null,
  options: { source?: "auto" | "admin"; avoid?: readonly string[] } = {}
) {
  const profession = professionId ? await q.findActiveProfessionLite(professionId) : null;
  const trackId = profession?.id ?? null;
  const row =
    (await q.findDailySet(day, trackId)) ??
    (await createDailySet(day, trackId, options.source ?? "auto", options.avoid ?? []));
  return { row, profession };
}

/** Parses the stored snapshot; a corrupt row is a bug, so it throws. */
export function setQuestions(row: DailySetRow): DailyQuestionSnapshot[] {
  return dailyQuestionsSnapshotSchema.parse(row.questionsJson);
}

function toSetView(row: DailySetRow, profession: DailySetView["profession"]): DailySetView {
  const word = row.wordJson ? dailyWordSnapshotSchema.safeParse(row.wordJson) : null;
  return {
    id: row.id,
    day: row.day,
    profession,
    word: word?.success ? word.data : null,
    // Answers, explanations and links stay on the server until the learner answers.
    questions: setQuestions(row).map(({ kind, label, prompt, hint, promptIsGerman, options }) => ({
      kind,
      label,
      prompt,
      hint,
      promptIsGerman,
      options,
    })),
  };
}

function feedbackFor(question: DailyQuestionSnapshot, choice: number): AnswerFeedback {
  return {
    correct: choice === question.correctIndex,
    correctIndex: question.correctIndex,
    explanation: question.explanation,
    learnMore: question.learnMore,
  };
}

// ── Today ───────────────────────────────────────────────────────────────────

export async function getToday(userId: string | null, timeZone: string, now = new Date()): Promise<DailyTodayResponse> {
  const day = localDay(now, timeZone);
  if (!userId) {
    const { row } = await getOrCreateDailySet(day, null);
    return { day, set: toSetView(row, null), me: null };
  }

  const [profile, activity, doneDays] = await Promise.all([
    q.findUserDailyProfile(userId),
    q.findActivity(userId, day),
    q.listDoneDays(userId),
  ]);

  // A learner who already started today keeps that set, even after changing profession.
  const started = activity?.setId ? await q.findDailySetById(activity.setId) : null;
  let row: DailySetRow;
  let profession: DailySetView["profession"];
  if (started) {
    row = started;
    profession = started.professionId ? await q.findActiveProfessionLite(started.professionId) : null;
  } else {
    ({ row, profession } = await getOrCreateDailySet(day, profile?.professionId ?? null));
  }

  const questions = setQuestions(row);
  const ownAnswers = activity?.setId === row.id ? (activity.answers ?? []) : [];
  const answers = questions.map((question, i) => {
    const choice = ownAnswers[i];
    return typeof choice === "number" ? { choice, ...feedbackFor(question, choice) } : null;
  });

  const me: DailyMeView = {
    professionId: profile?.professionId ?? null,
    streak: summarizeStreak(doneDays, day),
    week: currentWeek(doneDays, day),
    answers,
    score: activity?.score ?? null,
    wordLearned: activity?.wordLearned ?? false,
    reviewed: activity?.reviewed ?? false,
    imported: profile?.dailyImportedAt != null,
  };
  return { day, set: toSetView(row, profession), me };
}

// ── Answers ─────────────────────────────────────────────────────────────────

/**
 * Checks one answer. Anonymous learners just get feedback; signed-in learners
 * also have it recorded (first answer per question counts) and the score is
 * written once when the last question is answered.
 */
export async function answer(userId: string | null, input: AnswerRequest, now = new Date()): Promise<DailyResult<AnswerResponse>> {
  const set = await q.findDailySetById(input.setId);
  if (!set) return fail(404, "This set no longer exists. Reload the page.");

  const today = localDay(now, input.tz);
  const yesterday = addDays(today, -1);
  // Yesterday's set is still answerable just after midnight; older ones are over.
  if (set.day !== today && set.day !== yesterday) return fail(410, "That day is over. Reload for today's questions.");

  const questions = setQuestions(set);
  const question = questions[input.position];
  if (!question || input.choice >= question.options.length) return fail(400, "Invalid answer.");

  const feedback = feedbackFor(question, input.choice);
  if (!userId) return { ok: true, data: { feedback, completed: null } };

  if (set.day === yesterday) {
    // Only finishing a set started before midnight; never starting a past day.
    const existing = await q.findActivity(userId, set.day);
    if (existing?.setId !== set.id) return fail(410, "That day is over. Reload for today's questions.");
  }

  const attached = await q.attachSet(userId, set.day, set.id, questions.length);
  if (attached.setId !== set.id) return fail(409, "You already started today's questions in another set. Reload the page.");
  if (attached.score !== null) return { ok: true, data: { feedback, completed: null } };

  const answers = (await q.recordChoice(userId, set.day, set.id, input.position, input.choice)) ?? attached.answers;
  if (answers.length < questions.length || answers.some((a) => a === null)) {
    return { ok: true, data: { feedback, completed: null } };
  }

  const score = questions.reduce((sum, qn, i) => sum + (answers[i] === qn.correctIndex ? 1 : 0), 0);
  const firstToFinish = await q.completeActivity(userId, set.day, score, questions.length);
  if (!firstToFinish) return { ok: true, data: { feedback, completed: null } };

  const streak = summarizeStreak(await q.listDoneDays(userId), today);
  return { ok: true, data: { feedback, completed: { score, total: questions.length, streak } } };
}

export async function markStep(userId: string, step: DailyStep, timeZone: string, now = new Date()): Promise<void> {
  await q.markStep(userId, localDay(now, timeZone), step);
}

// ── Import from the browser ─────────────────────────────────────────────────

/**
 * One-time import of the streak a learner built before signing in. Only the
 * last 60 days, never the future, never over days already on the server.
 */
export async function importLocalDays(userId: string, input: ImportRequest, now = new Date()) {
  const today = localDay(now, input.tz);
  const oldest = dayNumber(addDays(today, -IMPORT_MAX_DAYS));
  const todayN = dayNumber(today);
  const seen = new Set<string>();
  const days = input.days.filter((d) => {
    const n = dayNumber(d.day);
    if (!Number.isFinite(n) || n < oldest || n > todayN || seen.has(d.day)) return false;
    seen.add(d.day);
    return true;
  });

  if (!(await q.claimDailyImport(userId))) return { imported: 0 };
  const imported = await q.insertImportedDays(
    userId,
    days.map((d) => ({ day: d.day, score: d.score, total: 5 }))
  );
  return { imported };
}

// ── Activity calendar ───────────────────────────────────────────────────────

export async function getActivity(userId: string, timeZone: string, now = new Date()): Promise<DailyActivityResponse> {
  const today = localDay(now, timeZone);
  const [days, doneDays] = await Promise.all([
    q.listActivitySince(userId, addDays(today, -ACTIVITY_DAYS)),
    q.listDoneDays(userId),
  ]);
  return { today, streak: summarizeStreak(doneDays, today), days };
}

export async function setShowActivity(userId: string, show: boolean) {
  return q.setShowActivity(userId, show);
}
