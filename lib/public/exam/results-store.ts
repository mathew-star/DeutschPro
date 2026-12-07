import type { ExamSectionId } from "./types";

/** Finished section results, kept in this browser so a learner can do one part at a time. */
export interface StoredSectionResult {
  correct: number;
  total: number;
  finishedAt: string;
}

export type StoredMockResults = Partial<Record<ExamSectionId, StoredSectionResult>>;

const key = (mock: string) => `deutschpro.mock-exam.${mock}`;
const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; value: StoredMockResults }>();

function read(mock: string): StoredMockResults {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key(mock));
  } catch {
    raw = null;
  }
  const hit = cache.get(mock);
  if (hit && hit.raw === raw) return hit.value;
  let value: StoredMockResults = {};
  try {
    value = raw ? (JSON.parse(raw) as StoredMockResults) : {};
  } catch {
    value = {};
  }
  cache.set(mock, { raw, value });
  return value;
}

const EMPTY: StoredMockResults = {};

export const mockResultsStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = () => listener();
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
  get: (mock: string) => read(mock),
  getServer: (): StoredMockResults => EMPTY,
  save(mock: string, section: ExamSectionId, result: StoredSectionResult) {
    const next = { ...read(mock), [section]: result };
    try {
      window.localStorage.setItem(key(mock), JSON.stringify(next));
    } catch {
      // Private mode or full storage: the result still shows on screen.
    }
    listeners.forEach((l) => l());
  },
  clear(mock: string) {
    try {
      window.localStorage.removeItem(key(mock));
    } catch {
      // ignore
    }
    listeners.forEach((l) => l());
  },
};
