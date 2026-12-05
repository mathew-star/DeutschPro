import { z } from "zod";

/**
 * Leitner-style spaced repetition for vocabulary flashcards, stored in the
 * learner's browser (no account needed). Each card sits in a box; "knew it"
 * moves it up a box and pushes the next review further out, "again" sends it
 * back to box 0 so it comes up again straight away.
 */

const DAY = 24 * 60 * 60 * 1000;

/** Days until the next review once a card reaches each box. */
export const BOX_INTERVAL_DAYS = [0, 1, 3, 7, 14, 30] as const;
export const MAX_BOX = BOX_INTERVAL_DAYS.length - 1;
/** Box at which a word counts as learned in the progress summary. */
export const LEARNED_BOX = 3;

const cardStateSchema = z.object({
  box: z.number().int().min(0).max(MAX_BOX),
  due: z.number().nonnegative(),
});
const savedSchema = z.object({ v: z.literal(1), cards: z.record(z.string(), cardStateSchema) });

export type CardState = z.infer<typeof cardStateSchema>;
export type ReviewStates = Record<string, CardState>;

export function grade(prev: CardState | undefined, knew: boolean, now: number): CardState {
  if (!knew) return { box: 0, due: now };
  const box = Math.min((prev?.box ?? 0) + 1, MAX_BOX);
  return { box, due: now + BOX_INTERVAL_DAYS[box] * DAY };
}

/**
 * Picks the next cards to study: due reviews first (most overdue, lowest box
 * first), then words never seen, in the list's own order. Cards scheduled for
 * later are left out, so a learner who has caught up only sees new words.
 */
export function buildDeck<T extends { id: string }>(
  items: readonly T[],
  states: ReviewStates,
  now: number,
  limit: number
): T[] {
  const due = items
    .filter((i) => states[i.id] && states[i.id].due <= now)
    .sort((a, b) => states[a.id].box - states[b.id].box || states[a.id].due - states[b.id].due);
  const fresh = items.filter((i) => !states[i.id]);
  return [...due, ...fresh].slice(0, limit);
}

export function summarize(itemIds: readonly string[], states: ReviewStates, now: number) {
  let due = 0;
  let learned = 0;
  let seen = 0;
  for (const id of itemIds) {
    const s = states[id];
    if (!s) continue;
    seen++;
    if (s.due <= now) due++;
    if (s.box >= LEARNED_BOX) learned++;
  }
  return { due, learned, seen, total: itemIds.length };
}

export function reviewKey(scope: string): string {
  return `deutschpro:review:${scope}`;
}

export function parseReviewStates(raw: string | null): ReviewStates {
  if (!raw) return {};
  try {
    const parsed = savedSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data.cards : {};
  } catch {
    return {};
  }
}

export function serializeReviewStates(cards: ReviewStates): string {
  return JSON.stringify({ v: 1, cards });
}

export function loadReviewStates(scope: string): ReviewStates {
  try {
    return parseReviewStates(window.localStorage.getItem(reviewKey(scope)));
  } catch {
    return {};
  }
}

export function saveReviewStates(scope: string, cards: ReviewStates): void {
  try {
    window.localStorage.setItem(reviewKey(scope), serializeReviewStates(cards));
  } catch {
    // Best-effort: private mode or full storage just means no persistence.
  }
}
