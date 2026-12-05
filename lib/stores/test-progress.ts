import { z } from "zod";

/**
 * Local persistence for an in-progress test run, so a page refresh does not
 * wipe the learner's answers. Keyed by the session token; answers are only
 * the learner's own selections (never correct answers), so storing them
 * client-side is safe. `startedAt` is persisted too, so a refresh cannot be
 * used to reset a whole-test timer.
 */

const STORAGE_PREFIX = "deutschpro:test-progress:";

const savedProgressSchema = z.object({
  v: z.literal(1),
  currentIndex: z.number().int().min(0),
  answers: z.record(z.string(), z.number().int().min(0).max(3).nullable()),
  startedAt: z.number().positive(),
});

export type SavedProgress = Omit<z.infer<typeof savedProgressSchema>, "v">;

export function progressKey(token: string): string {
  return `${STORAGE_PREFIX}${token}`;
}

/**
 * Parses stored progress and reconciles it with the session's question list:
 * unknown question ids are dropped, missing ones start unanswered, and the
 * cursor is clamped into range. Returns null for absent or malformed data.
 */
export function parseSavedProgress(
  raw: string | null,
  questionIds: readonly string[]
): SavedProgress | null {
  if (!raw || questionIds.length === 0) return null;

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return null;
  }

  const parsed = savedProgressSchema.safeParse(json);
  if (!parsed.success) return null;

  const answers = Object.fromEntries(
    questionIds.map((id) => [id, parsed.data.answers[id] ?? null])
  );

  return {
    currentIndex: Math.min(parsed.data.currentIndex, questionIds.length - 1),
    answers,
    startedAt: parsed.data.startedAt,
  };
}

/** localStorage can be missing or throw (SSR, private mode, quota). */
function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function loadProgress(
  token: string,
  questionIds: readonly string[]
): SavedProgress | null {
  try {
    return parseSavedProgress(storage()?.getItem(progressKey(token)) ?? null, questionIds);
  } catch {
    return null;
  }
}

export function saveProgress(token: string, progress: SavedProgress): void {
  try {
    storage()?.setItem(progressKey(token), JSON.stringify({ v: 1, ...progress }));
  } catch {
    // Persistence is best-effort; the run continues in memory.
  }
}

export function clearProgress(token: string): void {
  try {
    storage()?.removeItem(progressKey(token));
  } catch {
    // Best-effort cleanup.
  }
}
