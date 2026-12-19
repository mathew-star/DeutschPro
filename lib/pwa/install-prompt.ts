import { isIosDevice, resolveInstallState, type InstallState } from "@/lib/pwa/install-state";

/** Chromium's install prompt event; not in the DOM typings. */
export interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  readonly userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

declare global {
  interface Window {
    /** Set by the inline script in the root layout, which runs before hydration. */
    __wsInstallPrompt?: BeforeInstallPromptEvent | null;
  }
}

/**
 * Runs in <head> before any bundle loads: Chrome can fire the prompt before
 * React hydrates, and a missed event never comes back. preventDefault() also
 * stops Chrome's own install popup, so our buttons are the one way in.
 */
export const INSTALL_CAPTURE_SCRIPT =
  "window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__wsInstallPrompt=e;});";

const listeners = new Set<() => void>();
let installedThisVisit = false;
let attached = false;

function notify() {
  for (const listener of listeners) listener();
}

function attach() {
  if (attached || typeof window === "undefined") return;
  attached = true;
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    window.__wsInstallPrompt = event as BeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    installedThisVisit = true;
    window.__wsInstallPrompt = null;
    notify();
  });
  window.matchMedia("(display-mode: standalone)").addEventListener("change", notify);
}

function isStandalone(): boolean {
  const nav = navigator as Navigator & { standalone?: boolean };
  return window.matchMedia("(display-mode: standalone)").matches || nav.standalone === true;
}

export function subscribeInstall(listener: () => void): () => void {
  attach();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getInstallState(): InstallState {
  return resolveInstallState({
    standalone: installedThisVisit || isStandalone(),
    hasPrompt: Boolean(window.__wsInstallPrompt),
    ios: isIosDevice(navigator.userAgent, navigator.platform, navigator.maxTouchPoints),
  });
}

/** Server render and first paint: show nothing until the browser has answered. */
export function getServerInstallState(): InstallState {
  return "unavailable";
}

/** Shows Chrome's install dialog. A prompt can be used once, so it is cleared after. */
export async function promptInstall(): Promise<"accepted" | "dismissed" | "unavailable"> {
  const event = window.__wsInstallPrompt;
  if (!event) return "unavailable";
  window.__wsInstallPrompt = null;
  await event.prompt();
  const { outcome } = await event.userChoice;
  if (outcome === "accepted") installedThisVisit = true;
  notify();
  return outcome;
}
