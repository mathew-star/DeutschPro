import { browserTimeZone } from "@/lib/daily/client";
import { FIREBASE_CONFIG } from "@/lib/push/firebase-config";
import type { DeviceStatus, RegisterDeviceResponse } from "@/lib/push/schemas";
import { SITE_LANG_KEY, isSiteLang, type SiteLang } from "@/lib/public/site-langs";

/**
 * Browser side of the daily reminder. Firebase is imported only when a learner
 * turns reminders on (and about once a week afterwards to refresh the
 * installation), so no page pays for it up front. The device ID and secret
 * live in localStorage, like the streak of an anonymous learner.
 */

const DEVICE_KEY = "deutschpro:reminder";
const SNOOZE_KEY = "deutschpro:reminder-snooze";
const SNOOZE_MS = 14 * 24 * 60 * 60 * 1000;
const FID_CHECK_MS = 7 * 24 * 60 * 60 * 1000;
const REGISTER_TIMEOUT_MS = 20_000;

export interface StoredDevice {
  deviceId: string;
  secret: string;
  fid: string;
  reminderMinute: number;
  checkedAt: number;
}

export type ReminderSupport = "unsupported" | "needs-install" | "denied" | "available";

export class ReminderError extends Error {
  constructor(
    message: string,
    public code: "denied" | "unsupported" | "network" | "server" | "gone"
  ) {
    super(message);
    this.name = "ReminderError";
  }
}

function isIos(): boolean {
  const ua = navigator.userAgent;
  // iPadOS reports itself as a Mac; touch support gives it away.
  return /iPad|iPhone|iPod/.test(ua) || (ua.includes("Macintosh") && navigator.maxTouchPoints > 1);
}

function isInstalled(): boolean {
  const standalone = "standalone" in navigator && navigator.standalone === true;
  return standalone || window.matchMedia("(display-mode: standalone)").matches;
}

/** What the reminder UI can offer in this browser. Call after mount only. */
export function detectReminderSupport(): ReminderSupport {
  const hasApis = "Notification" in window && "serviceWorker" in navigator && "PushManager" in window;
  // iOS only offers web push to a site added to the Home Screen (iOS 16.4+).
  if (isIos() && !isInstalled()) return "needs-install";
  if (!hasApis) return "unsupported";
  if (Notification.permission === "denied") return "denied";
  return "available";
}

// ── Local storage ───────────────────────────────────────────────────────────

function isStoredDevice(value: unknown): value is StoredDevice {
  if (!value || typeof value !== "object") return false;
  return (
    "deviceId" in value &&
    typeof value.deviceId === "string" &&
    "secret" in value &&
    typeof value.secret === "string" &&
    "fid" in value &&
    typeof value.fid === "string" &&
    "reminderMinute" in value &&
    typeof value.reminderMinute === "number" &&
    "checkedAt" in value &&
    typeof value.checkedAt === "number"
  );
}

export function loadStoredDevice(): StoredDevice | null {
  try {
    const raw = window.localStorage.getItem(DEVICE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    return isStoredDevice(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function saveStoredDevice(device: StoredDevice | null) {
  try {
    if (device) window.localStorage.setItem(DEVICE_KEY, JSON.stringify(device));
    else window.localStorage.removeItem(DEVICE_KEY);
  } catch {
    // Private mode or full storage: the reminder still works until the tab closes.
  }
}

export function isReminderSnoozed(now = Date.now()): boolean {
  try {
    return Number(window.localStorage.getItem(SNOOZE_KEY) ?? 0) > now;
  } catch {
    return false;
  }
}

export function snoozeReminderOffer(now = Date.now()) {
  try {
    window.localStorage.setItem(SNOOZE_KEY, String(now + SNOOZE_MS));
  } catch {
    // Not saved: the offer just shows again next time.
  }
}

/** The language the learner chose on the site; reminders are written in it. */
function browserSiteLang(): SiteLang {
  try {
    const stored = window.localStorage.getItem(SITE_LANG_KEY);
    return isSiteLang(stored) ? stored : "en";
  } catch {
    return "en";
  }
}

// ── Server calls ────────────────────────────────────────────────────────────

async function call<T>(path: string, method: string, body: unknown, keepalive = false): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
      keepalive,
    });
  } catch {
    throw new ReminderError("No connection. Check your internet and try again.", "network");
  }
  const json: unknown = await response.json().catch(() => null);
  if (response.status === 404) throw new ReminderError("This reminder no longer exists.", "gone");
  if (!response.ok) {
    const message =
      json && typeof json === "object" && "error" in json && typeof json.error === "string"
        ? json.error
        : "Something went wrong. Please try again.";
    throw new ReminderError(message, "server");
  }
  return json as T;
}

// ── Firebase ────────────────────────────────────────────────────────────────

async function serviceWorker(): Promise<ServiceWorkerRegistration> {
  const existing = await navigator.serviceWorker.getRegistration("/");
  if (!existing) {
    // Development never registers the worker (stale shells); reminders need `pnpm build && pnpm start`.
    if (process.env.NODE_ENV !== "production") {
      throw new ReminderError("Reminders need the production build (pnpm build && pnpm start).", "unsupported");
    }
    await navigator.serviceWorker.register("/sw.js");
  }
  return navigator.serviceWorker.ready;
}

async function loadMessaging() {
  const [{ getApps, initializeApp }, messaging] = await Promise.all([import("firebase/app"), import("firebase/messaging")]);
  if (!(await messaging.isSupported())) {
    throw new ReminderError("This browser can't show reminders.", "unsupported");
  }
  const app = getApps()[0] ?? initializeApp(FIREBASE_CONFIG);
  return { api: messaging, instance: messaging.getMessaging(app) };
}

/** Registers this browser with FCM and resolves with its Firebase Installation ID. */
async function obtainFid(): Promise<string> {
  const vapidKey = process.env.NEXT_PUBLIC_FCM_VAPID_KEY;
  if (!vapidKey) throw new ReminderError("Reminders aren't available right now.", "unsupported");
  const [registration, { api, instance }] = await Promise.all([serviceWorker(), loadMessaging()]);

  return new Promise<string>((resolve, reject) => {
    let settled = false;
    // Filled in below; the callback can fire before onRegistered even returns.
    const handles: { timer?: ReturnType<typeof setTimeout>; unsubscribe?: () => void } = {};
    const finish = (fn: () => void) => {
      if (settled) return;
      settled = true;
      clearTimeout(handles.timer);
      queueMicrotask(() => handles.unsubscribe?.());
      fn();
    };
    handles.unsubscribe = api.onRegistered(instance, (fid) => finish(() => resolve(fid)));
    if (settled) return;
    handles.timer = setTimeout(
      () => finish(() => reject(new ReminderError("Couldn't reach the notification service. Try again.", "network"))),
      REGISTER_TIMEOUT_MS
    );
    api.register(instance, { vapidKey, serviceWorkerRegistration: registration }).catch(() =>
      finish(() => reject(new ReminderError("Couldn't turn on notifications. Try again.", "network")))
    );
  });
}

async function unregisterFirebase() {
  try {
    const { api, instance } = await loadMessaging();
    await api.unregister(instance);
  } catch {
    // The server row is gone either way; a leftover installation receives nothing.
  }
}

// ── Public actions ──────────────────────────────────────────────────────────

/**
 * Asks for permission and turns the reminder on. Call it straight from the
 * tap handler: Safari only shows the permission prompt inside a user gesture.
 */
export async function enableReminder(reminderMinute: number, status: DeviceStatus): Promise<StoredDevice> {
  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    throw new ReminderError("Notifications are blocked. Allow them in your browser settings.", "denied");
  }
  const fid = await obtainFid();
  const { deviceId, secret } = await call<RegisterDeviceResponse>("/api/push/devices", "POST", {
    fid,
    timeZone: browserTimeZone(),
    reminderMinute,
    lang: browserSiteLang(),
    status,
  });
  const device: StoredDevice = { deviceId, secret, fid, reminderMinute, checkedAt: Date.now() };
  saveStoredDevice(device);
  return device;
}

export async function changeReminderTime(device: StoredDevice, reminderMinute: number): Promise<StoredDevice> {
  try {
    await call("/api/push/devices", "PATCH", {
      deviceId: device.deviceId,
      secret: device.secret,
      reminderMinute,
      timeZone: browserTimeZone(),
      lang: browserSiteLang(),
    });
  } catch (error) {
    if (error instanceof ReminderError && error.code === "gone") saveStoredDevice(null);
    throw error;
  }
  const next = { ...device, reminderMinute };
  saveStoredDevice(next);
  return next;
}

export async function disableReminder(device: StoredDevice): Promise<void> {
  await call("/api/push/devices", "DELETE", { deviceId: device.deviceId, secret: device.secret });
  saveStoredDevice(null);
  void unregisterFirebase();
}

/**
 * Sends the practice snapshot and keeps the installation fresh. Returns the
 * device still in use, or null when it was turned off elsewhere (permission
 * revoked in browser settings, or removed by the server).
 */
export async function syncReminder(device: StoredDevice, status: DeviceStatus, now = Date.now()): Promise<StoredDevice | null> {
  if ("Notification" in window && Notification.permission !== "granted") {
    await call("/api/push/devices", "DELETE", { deviceId: device.deviceId, secret: device.secret }).catch(() => undefined);
    saveStoredDevice(null);
    return null;
  }
  try {
    await call(
      "/api/push/devices/status",
      "POST",
      { deviceId: device.deviceId, secret: device.secret, timeZone: browserTimeZone(), lang: browserSiteLang(), status },
      true
    );
  } catch (error) {
    if (error instanceof ReminderError && error.code === "gone") {
      saveStoredDevice(null);
      return null;
    }
    return device;
  }

  if (now - device.checkedAt < FID_CHECK_MS) return device;
  try {
    const fid = await obtainFid();
    if (fid !== device.fid) {
      await call("/api/push/devices", "PATCH", { deviceId: device.deviceId, secret: device.secret, fid });
    }
    const next = { ...device, fid, checkedAt: now };
    saveStoredDevice(next);
    return next;
  } catch {
    return device;
  }
}
