/**
 * Whether, and how, this browser can install WortSchicht as an app.
 *
 * - `installed`: already running from the home screen; offer nothing.
 * - `promptable`: Chrome/Edge/Samsung handed us an install prompt to show.
 * - `ios`: iPhone/iPad, where install is manual (Share → Add to Home Screen).
 * - `android-menu`: Android without a prompt. Chrome holds the prompt back
 *   until the visitor has engaged, after a dismissal, and in browsers that
 *   never send one, so we point to the browser menu's "Install app" instead.
 * - `unavailable`: desktop browsers without a prompt; offer nothing.
 */
export type InstallState = "installed" | "promptable" | "ios" | "android-menu" | "unavailable";

export interface InstallSignals {
  /** Running from the home screen. */
  standalone: boolean;
  /** The browser reports the app as installed on this device (getInstalledRelatedApps). */
  installedOnDevice: boolean;
  hasPrompt: boolean;
  ios: boolean;
  android: boolean;
}

export function resolveInstallState(signals: InstallSignals): InstallState {
  if (signals.standalone || signals.installedOnDevice) return "installed";
  if (signals.hasPrompt) return "promptable";
  if (signals.ios) return "ios";
  if (signals.android) return "android-menu";
  return "unavailable";
}

/** States in which we show an install button. */
export function canOfferInstall(state: InstallState): boolean {
  return state === "promptable" || state === "ios" || state === "android-menu";
}

export function isAndroidDevice(userAgent: string): boolean {
  return /Android/i.test(userAgent);
}

/** iPadOS reports itself as a Mac, so a touch-capable "Mac" counts as iOS. */
export function isIosDevice(userAgent: string, platform: string, maxTouchPoints: number): boolean {
  if (/iPad|iPhone|iPod/.test(userAgent)) return true;
  return platform === "MacIntel" && maxTouchPoints > 1;
}

/** How long a dismissed install card stays hidden. */
export const INSTALL_CARD_SNOOZE_MS = 30 * 24 * 60 * 60 * 1000;

export function isInstallCardSnoozed(dismissedAt: number | null, now: number): boolean {
  return dismissedAt !== null && now - dismissedAt < INSTALL_CARD_SNOOZE_MS;
}

export function parseDismissedAt(raw: string | null): number | null {
  if (!raw) return null;
  const value = Number(raw);
  return Number.isFinite(value) && value > 0 ? value : null;
}
