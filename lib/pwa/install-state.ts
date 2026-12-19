/**
 * Whether, and how, this browser can install WortSchicht as an app.
 *
 * - `installed`: already running from the home screen; offer nothing.
 * - `promptable`: Chrome/Edge/Samsung handed us an install prompt to show.
 * - `ios`: iPhone/iPad, where install is manual (Share → Add to Home Screen).
 * - `unavailable`: anything else, including Chrome when the app is already
 *   installed but opened in a tab (Chrome then sends no prompt).
 */
export type InstallState = "installed" | "promptable" | "ios" | "unavailable";

export interface InstallSignals {
  standalone: boolean;
  hasPrompt: boolean;
  ios: boolean;
}

export function resolveInstallState({ standalone, hasPrompt, ios }: InstallSignals): InstallState {
  if (standalone) return "installed";
  if (hasPrompt) return "promptable";
  if (ios) return "ios";
  return "unavailable";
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
