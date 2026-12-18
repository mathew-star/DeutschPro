"use client";

import { useEffect, useSyncExternalStore } from "react";
import { fetchActivity } from "@/lib/daily/client";
import type { DailyActivityResponse } from "@/lib/daily/schemas";

/**
 * The signed-in learner's streak and calendar, shared by the header pill on
 * every page and the profile. A tiny store instead of TanStack Query so public
 * pages don't ship a query library just for the pill. One request per user
 * per 5 minutes; /today calls `refreshDailyActivity()` after progress.
 */

const TTL_MS = 5 * 60_000;

export interface ActivityState {
  userId: string | null;
  status: "idle" | "loading" | "ready" | "error";
  data: DailyActivityResponse | null;
  fetchedAt: number;
}

const IDLE: ActivityState = { userId: null, status: "idle", data: null, fetchedAt: 0 };
let state: ActivityState = IDLE;
let inflight: { userId: string; promise: Promise<void> } | null = null;
const listeners = new Set<() => void>();

function set(next: ActivityState) {
  state = next;
  for (const listener of listeners) listener();
}

function load(userId: string, force: boolean): Promise<void> {
  if (inflight?.userId === userId) {
    // A forced refresh must not reuse a request that started before the progress it should show.
    return force ? inflight.promise.then(() => load(userId, true)) : inflight.promise;
  }
  const fresh = state.userId === userId && state.status === "ready" && Date.now() - state.fetchedAt < TTL_MS;
  if (fresh && !force) return Promise.resolve();

  // Another account signed in on this tab: drop the old learner's data.
  if (state.userId !== userId) set({ ...IDLE, userId, status: "loading" });
  const promise = fetchActivity()
    .then((data) => set({ userId, status: "ready", data, fetchedAt: Date.now() }))
    .catch(() => set({ ...state, userId, status: "error" }))
    .finally(() => {
      inflight = null;
    });
  inflight = { userId, promise };
  return promise;
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const snapshot = () => state;
const serverSnapshot = () => IDLE;

/** Activity for `userId`, loading it when needed. Idle for anonymous visitors. */
export function useDailyActivity(userId: string | null): ActivityState {
  const current = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  useEffect(() => {
    if (userId) void load(userId, false);
  }, [userId]);
  return userId && current.userId === userId ? current : IDLE;
}

/** Re-fetch after the learner made progress (or changed a setting). */
export function refreshDailyActivity(userId: string): Promise<void> {
  return load(userId, true);
}
