import { create } from "zustand";
import { loadProgress } from "@/lib/stores/test-progress";

/**
 * Transient client-only state for an in-progress test run. The server session
 * (addressed by token in the URL) remains the source of truth; this store only
 * holds the learner's selections and cursor while they work through questions.
 * `init` restores progress saved in localStorage (see test-progress.ts), so a
 * refresh mid-test keeps the learner's answers.
 */
interface RunnerStore {
  token: string | null;
  currentIndex: number;
  answers: Record<string, number | null>;
  status: "idle" | "running" | "submitting" | "submitted";
  startedAt: number;

  init: (token: string, questionIds: string[]) => void;
  select: (questionId: string, option: number) => void;
  /** Clears the answer, so the question counts as skipped again. */
  clear: (questionId: string) => void;
  setIndex: (index: number) => void;
  next: (max: number) => void;
  prev: () => void;
  setStatus: (status: RunnerStore["status"]) => void;
  reset: () => void;
}

export const useRunnerStore = create<RunnerStore>((set) => ({
  token: null,
  currentIndex: 0,
  answers: {},
  status: "idle",
  startedAt: Date.now(),

  init: (token, questionIds) =>
    set(() => {
      const saved = loadProgress(token, questionIds);
      return {
        token,
        currentIndex: saved?.currentIndex ?? 0,
        answers: saved?.answers ?? Object.fromEntries(questionIds.map((id) => [id, null])),
        status: "running",
        startedAt: saved?.startedAt ?? Date.now(),
      };
    }),

  select: (questionId, option) =>
    set((state) => ({
      answers: { ...state.answers, [questionId]: option },
    })),

  clear: (questionId) =>
    set((state) => ({
      answers: { ...state.answers, [questionId]: null },
    })),

  setIndex: (index) => set(() => ({ currentIndex: Math.max(0, index) })),

  next: (max) =>
    set((state) => ({
      currentIndex: Math.min(state.currentIndex + 1, max),
    })),

  prev: () =>
    set((state) => ({ currentIndex: Math.max(state.currentIndex - 1, 0) })),

  setStatus: (status) => set(() => ({ status })),

  reset: () =>
    set(() => ({
      token: null,
      currentIndex: 0,
      answers: {},
      status: "idle",
      startedAt: Date.now(),
    })),
}));
