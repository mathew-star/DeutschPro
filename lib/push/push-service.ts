import "server-only";
import * as q from "@/db/queries/push";
import type { ClaimedDevice, DispatchOutcome } from "@/db/queries/push";
import { dayNumber, localDay } from "@/lib/daily/day";
import { getOrCreateDailySet } from "@/lib/daily/daily-service";
import { composeReminder, type ReminderContext } from "@/lib/push/compose";
import { deviceSecretMatches, hashDeviceSecret, newDeviceSecret } from "@/lib/push/device-secret";
import { fcmCredentials, sendWebPush, type FcmCredentials, type SendResult } from "@/lib/push/fcm";
import { decideDelivery, nextSendAt } from "@/lib/push/schedule";
import { isSiteLang } from "@/lib/public/site-langs";
import type {
  DeleteDeviceRequest,
  DeviceStatus,
  DeviceStatusRequest,
  RegisterDeviceRequest,
  RegisterDeviceResponse,
  UpdateDeviceRequest,
} from "@/lib/push/schemas";

/** Daily reminder devices: registration, settings, status and the dispatcher. */

export type PushResult<T> = { ok: true; data: T } | { ok: false; status: 404 | 409; error: string };

const NOT_FOUND = { ok: false as const, status: 404 as const, error: "Reminder not found. Turn reminders on again." };

/** Drops a practice day the browser can't know yet (clock skew of more than a day). */
function sanePracticeDay(day: string | null, today: string): string | null {
  if (day === null) return null;
  return dayNumber(day) <= dayNumber(today) + 1 ? day : null;
}

export async function registerDevice(
  input: RegisterDeviceRequest,
  userId: string | null,
  now = new Date()
): Promise<RegisterDeviceResponse> {
  const today = localDay(now, input.timeZone);
  const lastPracticeDay = sanePracticeDay(input.status.lastPracticeDay, today);
  const secret = newDeviceSecret();
  const deviceId = await q.upsertDevice({
    fid: input.fid,
    secretHash: hashDeviceSecret(secret),
    userId,
    timeZone: input.timeZone,
    reminderMinute: input.reminderMinute,
    lang: input.lang,
    lastPracticeDay,
    streak: input.status.streak,
    dueCount: input.status.dueCount,
    engagedDay: today,
    nextSendAt: nextSendAt(
      { timeZone: input.timeZone, reminderMinute: input.reminderMinute, lastPracticeDay, engagedDay: today, lastSentDay: null },
      now
    ),
  });
  return { deviceId, secret };
}

async function authorizedDevice(deviceId: string, secret: string) {
  const device = await q.findDevice(deviceId);
  // Same answer for "no such device" and "wrong secret": a device ID reveals nothing.
  if (!device || !deviceSecretMatches(secret, device.secretHash)) return null;
  return device;
}

export async function updateDeviceSettings(
  input: UpdateDeviceRequest,
  userId: string | null,
  now = new Date()
): Promise<PushResult<{ reminderMinute: number }>> {
  const device = await authorizedDevice(input.deviceId, input.secret);
  if (!device) return NOT_FOUND;
  if (input.fid && input.fid !== device.fid && (await q.fidTakenByOther(input.fid, device.id))) {
    return { ok: false, status: 409, error: "This browser is already registered. Turn reminders off and on again." };
  }

  const timeZone = input.timeZone ?? device.timeZone;
  const reminderMinute = input.reminderMinute ?? device.reminderMinute;
  const today = localDay(now, timeZone);
  await q.updateDevice(device.id, {
    fid: input.fid ?? device.fid,
    timeZone,
    reminderMinute,
    lang: input.lang ?? device.lang,
    engagedDay: today,
    userId: userId ?? device.userId,
    failureCount: 0,
    nextSendAt: nextSendAt(
      { timeZone, reminderMinute, lastPracticeDay: device.lastPracticeDay, engagedDay: today, lastSentDay: device.lastSentDay },
      now
    ),
  });
  return { ok: true, data: { reminderMinute } };
}

export async function deleteDevice(input: DeleteDeviceRequest): Promise<PushResult<null>> {
  const device = await authorizedDevice(input.deviceId, input.secret);
  if (!device) return NOT_FOUND;
  await q.deleteDevice(device.id);
  return { ok: true, data: null };
}

/** The browser reports progress (on each /today visit and after the challenge). */
export async function recordDeviceStatus(
  input: DeviceStatusRequest,
  userId: string | null,
  now = new Date()
): Promise<PushResult<null>> {
  const device = await authorizedDevice(input.deviceId, input.secret);
  if (!device) return NOT_FOUND;
  const today = localDay(now, input.timeZone);
  const status: DeviceStatus = { ...input.status, lastPracticeDay: sanePracticeDay(input.status.lastPracticeDay, today) };
  await q.updateDevice(device.id, {
    timeZone: input.timeZone,
    lang: input.lang ?? device.lang,
    lastPracticeDay: status.lastPracticeDay,
    streak: status.streak,
    dueCount: status.dueCount,
    engagedDay: today,
    userId: userId ?? device.userId,
    nextSendAt: nextSendAt(
      {
        timeZone: input.timeZone,
        reminderMinute: device.reminderMinute,
        lastPracticeDay: status.lastPracticeDay,
        engagedDay: today,
        lastSentDay: device.lastSentDay,
      },
      now
    ),
  });
  return { ok: true, data: null };
}

// ── Dispatch ────────────────────────────────────────────────────────────────

const BATCH_SIZE = 200;
const MAX_BATCHES = 10;
const LEASE_MINUTES = 15;
const SEND_CONCURRENCY = 10;
/** Stays under cron-job.org's 30 s request timeout; unfinished devices wait for the next tick. */
const RUN_BUDGET_MS = 20_000;
/** A reminder unread after 4 hours is stale; the push service drops it. */
const TTL_SEC = 4 * 60 * 60;
/** Transient failures retried within one day before moving on to tomorrow. */
const RETRIES_PER_DAY = 4;
/** Consecutive failed sends (several days' worth) before a device waits for its next visit. */
const MAX_FAILURES = 20;

export interface DispatchSummary {
  claimed: number;
  sent: number;
  skipped: number;
  removed: number;
  failed: number;
}

export type DispatchResult = { ok: true; summary: DispatchSummary } | { ok: false; reason: "not-configured" };

type Sender = (creds: FcmCredentials, fid: string, data: Record<string, string>, ttlSec: number) => Promise<SendResult>;

/** Runs `fn` over `items` with at most `limit` in flight; the workers share one iterator. */
async function forEachLimit<T>(items: T[], limit: number, fn: (item: T) => Promise<void>): Promise<void> {
  const iterator = items.values();
  const worker = async () => {
    for (const item of iterator) await fn(item);
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
}

const trackKey = (professionId: string | null, day: string) => `${professionId ?? "general"}|${day}`;

/** Today's word per (track, day) in the batch; a missing set just means a reminder without a word. */
async function loadWords(devices: { professionId: string | null; targetDay: string }[]) {
  const keys = new Map<string, { professionId: string | null; day: string }>();
  for (const d of devices) keys.set(trackKey(d.professionId, d.targetDay), { professionId: d.professionId, day: d.targetDay });
  const words = new Map<string, ReminderContext["word"]>();
  await Promise.all(
    [...keys].map(async ([key, { professionId, day }]) => {
      try {
        const { row } = await getOrCreateDailySet(day, professionId);
        const word = row.wordJson;
        words.set(key, word ? { article: word.article, noun: word.noun, en: word.en } : null);
      } catch (error) {
        console.error("[push] daily set for reminder failed", error);
        words.set(key, null);
      }
    })
  );
  return words;
}

function schedule(device: ClaimedDevice, lastSentDay: string | null, now: Date): Date | null {
  return nextSendAt(
    {
      timeZone: device.timeZone,
      reminderMinute: device.reminderMinute,
      lastPracticeDay: device.lastPracticeDay,
      engagedDay: device.engagedDay,
      lastSentDay,
    },
    now
  );
}

async function dispatchBatch(
  devices: ClaimedDevice[],
  creds: FcmCredentials,
  send: Sender,
  now: Date
): Promise<{ summary: DispatchSummary; configBroken: boolean }> {
  const summary: DispatchSummary = { claimed: devices.length, sent: 0, skipped: 0, removed: 0, failed: 0 };
  const withDay = devices.map((device) => ({ device, targetDay: localDay(device.scheduledAt, device.timeZone) }));

  const linked = withDay.flatMap(({ device, targetDay }) => (device.userId ? [{ userId: device.userId, targetDay }] : []));
  const practised = await q.listPractisedUserDays(
    [...new Set(linked.map((d) => d.userId))],
    [...new Set(linked.map((d) => d.targetDay))]
  );

  const toSend = withDay.filter(({ device, targetDay }) => {
    const onAccount = device.userId !== null && practised.has(`${device.userId}|${targetDay}`);
    return decideDelivery({ ...device, targetDay }, onAccount, now).send;
  });
  const sendable = new Set(toSend.map((d) => d.device.id));
  const words = await loadWords(toSend.map(({ device, targetDay }) => ({ professionId: device.professionId, targetDay })));

  let configBroken = false;
  const sendResults = new Map<string, SendResult>();
  await forEachLimit(toSend, SEND_CONCURRENCY, async ({ device, targetDay }) => {
    if (configBroken) return;
    const message = composeReminder({
      day: targetDay,
      lastPracticeDay: device.lastPracticeDay,
      engagedDay: device.engagedDay,
      streak: device.streak,
      dueCount: device.dueCount,
      word: words.get(trackKey(device.professionId, targetDay)) ?? null,
      lang: isSiteLang(device.lang) ? device.lang : "en",
    });
    const result = await send(creds, device.fid, { ...message }, TTL_SEC);
    if (!result.ok && result.reason === "config") configBroken = true;
    sendResults.set(device.id, result);
  });

  const outcomes: DispatchOutcome[] = [];
  const removed: string[] = [];
  const retryAt = new Date(now.getTime() + LEASE_MINUTES * 60_000);

  for (const { device, targetDay } of withDay) {
    const result = sendResults.get(device.id);
    if (!sendable.has(device.id)) {
      summary.skipped++;
      outcomes.push({ id: device.id, nextSendAt: schedule(device, targetDay, now), failureCount: device.failureCount, lastSentDay: targetDay });
      continue;
    }
    if (!result || (!result.ok && result.reason === "config")) {
      // Not attempted, or our credentials are broken: retry soon without counting it against the device.
      summary.failed++;
      outcomes.push({ id: device.id, nextSendAt: retryAt, failureCount: device.failureCount, lastSentDay: null });
      continue;
    }
    if (result.ok) {
      summary.sent++;
      outcomes.push({ id: device.id, nextSendAt: schedule(device, targetDay, now), failureCount: 0, lastSentDay: targetDay });
      continue;
    }
    if (result.reason === "unregistered") {
      summary.removed++;
      removed.push(device.id);
      continue;
    }
    summary.failed++;
    const failures = device.failureCount + 1;
    // A rejected payload won't succeed on retry, and transient errors get a few tries today; then tomorrow.
    const retryToday = result.reason === "transient" && failures % RETRIES_PER_DAY !== 0;
    outcomes.push({
      id: device.id,
      nextSendAt: failures >= MAX_FAILURES ? null : retryToday ? retryAt : schedule(device, targetDay, now),
      failureCount: failures,
      lastSentDay: retryToday ? null : targetDay,
    });
  }

  await Promise.all([q.saveDispatchOutcomes(outcomes), q.deleteDevices(removed)]);
  return { summary, configBroken };
}

/** One cron tick: sends every reminder that is due, in batches, within the time budget. */
export async function dispatchDueReminders(
  now = new Date(),
  deps: { send?: Sender; credentials?: FcmCredentials | null } = {}
): Promise<DispatchResult> {
  const creds = deps.credentials === undefined ? fcmCredentials() : deps.credentials;
  if (!creds) return { ok: false, reason: "not-configured" };
  const send = deps.send ?? sendWebPush;
  const startedAt = Date.now();
  const total: DispatchSummary = { claimed: 0, sent: 0, skipped: 0, removed: 0, failed: 0 };

  for (let batch = 0; batch < MAX_BATCHES && Date.now() - startedAt < RUN_BUDGET_MS; batch++) {
    const devices = await q.claimDueDevices(now, BATCH_SIZE, LEASE_MINUTES);
    if (devices.length === 0) break;
    const { summary, configBroken } = await dispatchBatch(devices, creds, send, now);
    total.claimed += summary.claimed;
    total.sent += summary.sent;
    total.skipped += summary.skipped;
    total.removed += summary.removed;
    total.failed += summary.failed;
    if (configBroken) {
      console.error("[push] FCM rejected our credentials; stopping this run");
      break;
    }
    if (devices.length < BATCH_SIZE) break;
  }
  return { ok: true, summary: total };
}
