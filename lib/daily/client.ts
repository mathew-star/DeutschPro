import { DEFAULT_TIME_ZONE } from "@/lib/daily/day";
import type {
  AnswerResponse,
  DailyActivityResponse,
  DailyStep,
  DailyTodayResponse,
} from "@/lib/daily/schemas";

/** Browser-side calls to /api/daily/*. The server works out the day from the timezone. */

export const dailyKeys = {
  all: ["daily"] as const,
  today: (viewer: string) => ["daily", "today", viewer] as const,
};

export class DailyApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
    this.name = "DailyApiError";
  }
}

export function browserTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || DEFAULT_TIME_ZONE;
  } catch {
    return DEFAULT_TIME_ZONE;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, { ...init, headers: { "Content-Type": "application/json" }, cache: "no-store" });
  } catch {
    throw new DailyApiError("No connection. Check your internet and try again.", 0);
  }
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      body && typeof body === "object" && "error" in body && typeof body.error === "string"
        ? body.error
        : "Something went wrong. Please try again.";
    throw new DailyApiError(message, response.status);
  }
  return body as T;
}

const tzQuery = () => `tz=${encodeURIComponent(browserTimeZone())}`;

export const fetchToday = () => request<DailyTodayResponse>(`/api/daily?${tzQuery()}`);

export const fetchActivity = () => request<DailyActivityResponse>(`/api/daily/me?${tzQuery()}`);

export const postAnswer = (setId: string, position: number, choice: number) =>
  request<AnswerResponse>("/api/daily/answer", {
    method: "POST",
    body: JSON.stringify({ setId, position, choice, tz: browserTimeZone() }),
  });

export const postStep = (step: DailyStep) =>
  request<{ ok: true }>("/api/daily/step", {
    method: "POST",
    // The review step fires as the learner follows a link; let it finish.
    keepalive: true,
    body: JSON.stringify({ step, tz: browserTimeZone() }),
  });

export const postImport = (days: { day: string; score: number }[]) =>
  request<{ imported: number }>("/api/daily/import", {
    method: "POST",
    body: JSON.stringify({ days, tz: browserTimeZone() }),
  });
