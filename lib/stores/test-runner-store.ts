import { create } from "zustand";

/**
 * Transient client-only state for an in-progress test run. The server session
 * (addressed by token in the URL) remains the source of truth; this store only
 * holds the learner's selections and cursor while they work through questions.
 */
interface RunnerStore {
  token: string | null;
  currentIndex: number;
  answers: Record<string, number | null>;
  status: "idle" | "running" | "submitting" | "submitted";
  startedAt: number;

  init: (token: string, questionIds: string[]) => void;
  select: (questionId: string, option: number) => void;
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
    set(() => ({
      token,
      currentIndex: 0,
      answers: Object.fromEntries(questionIds.map((id) => [id, null])),
      status: "running",
      startedAt: Date.now(),
    })),

  select: (questionId, option) =>
    set((state) => ({
      answers: { ...state.answers, [questionId]: option },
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
