"use client";

import { useState, useSyncExternalStore } from "react";
import { Download, EllipsisVertical, PlusSquare, Share, Smartphone } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { BottomSheet } from "@/components/landing/bottom-sheet";
import {
  getInstallState,
  getServerInstallState,
  promptInstall,
  subscribeInstall,
} from "@/lib/pwa/install-prompt";
import { canOfferInstall, isInstallCardSnoozed, parseDismissedAt } from "@/lib/pwa/install-state";

// ── State ───────────────────────────────────────────────────────────────────

type GuidePlatform = "ios" | "android";

/** One guide for the whole page, so a button inside a closing sheet can still open it. */
const guideListeners = new Set<() => void>();
let guide: GuidePlatform | null = null;
/** Kept after closing so the sheet doesn't swap its text while it animates out. */
let lastGuide: GuidePlatform = "ios";

function setGuide(next: GuidePlatform | null) {
  guide = next;
  if (next) lastGuide = next;
  for (const listener of guideListeners) listener();
}

function subscribeGuide(listener: () => void) {
  guideListeners.add(listener);
  return () => guideListeners.delete(listener);
}

function useInstallApp() {
  const state = useSyncExternalStore(subscribeInstall, getInstallState, getServerInstallState);
  const [pending, setPending] = useState(false);

  async function install() {
    if (state === "ios" || state === "android-menu") {
      setGuide(state === "ios" ? "ios" : "android");
      return;
    }
    if (state !== "promptable" || pending) return;
    setPending(true);
    try {
      await promptInstall();
    } finally {
      setPending(false);
    }
  }

  return { state, available: canOfferInstall(state), pending, install };
}

// ── Entry points ────────────────────────────────────────────────────────────

/** Always-visible header button; renders nothing where install isn't possible. */
export function InstallHeaderButton() {
  const { available, pending, install } = useInstallApp();
  if (!available) return null;

  return (
    <button type="button" className="lp-install" onClick={install} disabled={pending}>
      <Download size={16} aria-hidden />
      <span className="lp-install__label">Get app</span>
    </button>
  );
}

/** Row at the top of the phone "More" sheet. */
export function InstallSheetRow({ onNavigate }: { onNavigate: () => void }) {
  const { state, available, pending, install } = useInstallApp();
  if (!available) return null;

  function handleClick() {
    onNavigate();
    // Let the More sheet finish closing before the guide (or Chrome's dialog) opens.
    requestAnimationFrame(() => void install());
  }

  return (
    <div className="lp-sheet__group">
      <p className="lp-sheet__label">App</p>
      <div className="lp-sheet__nav">
        <button type="button" onClick={handleClick} disabled={pending} className="lp-sheet__link lp-sheet__link--sub">
          <Download size={18} className="lp-sheet__icon" aria-hidden />
          <span className="lp-sheet__link-copy">
            <strong>Install the app</strong>
            <span>{state === "promptable" ? "Free, opens full screen like an app" : "Add WortSchicht to your home screen"}</span>
          </span>
        </button>
      </div>
    </div>
  );
}

const CARD_DISMISSED_KEY = "wortschicht:install-card-dismissed";
const cardListeners = new Set<() => void>();

function subscribeCard(listener: () => void) {
  cardListeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    cardListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readCardSnoozed(): boolean {
  try {
    return isInstallCardSnoozed(parseDismissedAt(localStorage.getItem(CARD_DISMISSED_KEY)), Date.now());
  } catch {
    return false;
  }
}

function snoozeCard() {
  try {
    localStorage.setItem(CARD_DISMISSED_KEY, String(Date.now()));
  } catch {
    // Storage blocked: the card simply comes back next visit.
  }
  for (const listener of cardListeners) listener();
}

/** Dismissible card for habit pages (Today, results). Hidden for 30 days after "Not now". */
export function InstallAppCard() {
  const { state, available, pending, install } = useInstallApp();
  const snoozed = useSyncExternalStore(subscribeCard, readCardSnoozed, () => true);
  if (!available || snoozed) return null;

  return (
    <aside className="lp-install-card" aria-labelledby="install-card-title">
      <span className="lp-install-card__icon" aria-hidden>
        <Smartphone size={22} />
      </span>
      <div className="lp-install-card__copy">
        <h2 id="install-card-title" className="lp-install-card__title">
          Put WortSchicht on your home screen
        </h2>
        <p className="lp-install-card__text">
          One tap to today&apos;s practice. It opens full screen like any other app, with no app store and no
          sign-up.
        </p>
        <div className="lp-install-card__actions">
          <button type="button" className="lp-btn lp-btn--primary lp-btn--sm" onClick={install} disabled={pending}>
            <Download size={15} aria-hidden />
            {state === "promptable" ? "Install app" : "Show me how"}
          </button>
          <button type="button" className="lp-install-card__later" onClick={snoozeCard}>
            Not now
          </button>
        </div>
      </div>
    </aside>
  );
}

// ── Manual install guide ────────────────────────────────────────────────────

/**
 * Mounted once in the root layout. iPhone has no install prompt, and Android
 * browsers hold theirs back at times, so we show the taps instead.
 */
export function InstallGuide() {
  const open = useSyncExternalStore(subscribeGuide, () => guide !== null, () => false);
  const platform = useSyncExternalStore(subscribeGuide, () => lastGuide, () => "ios" as const);

  return (
    <Sheet open={open} onOpenChange={(next) => setGuide(next ? lastGuide : null)}>
      <BottomSheet title="Add to your home screen" description="The steps to install WortSchicht on this phone">
        <ol className="lp-install-steps">
          {platform === "ios" ? (
            <>
              <li>
                <span className="lp-install-steps__n" aria-hidden>1</span>
                <span>
                  Tap <strong>Share</strong>{" "}
                  <Share size={16} className="lp-install-steps__glyph" aria-label="(the square with an arrow)" /> in the
                  browser bar.
                </span>
              </li>
              <li>
                <span className="lp-install-steps__n" aria-hidden>2</span>
                <span>
                  Scroll down and tap <strong>Add to Home Screen</strong>{" "}
                  <PlusSquare size={16} className="lp-install-steps__glyph" aria-hidden />.
                </span>
              </li>
            </>
          ) : (
            <>
              <li>
                <span className="lp-install-steps__n" aria-hidden>1</span>
                <span>
                  Tap the browser menu{" "}
                  <EllipsisVertical size={16} className="lp-install-steps__glyph" aria-label="(three dots)" />, top right
                  or at the bottom of the screen.
                </span>
              </li>
              <li>
                <span className="lp-install-steps__n" aria-hidden>2</span>
                <span>
                  Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                </span>
              </li>
            </>
          )}
          <li>
            <span className="lp-install-steps__n" aria-hidden>3</span>
            <span>
              Tap <strong>{platform === "ios" ? "Add" : "Install"}</strong>. WortSchicht now opens from your home screen
              like an app.
            </span>
          </li>
        </ol>
        <p className="lp-install-steps__note">
          Already installed? Open WortSchicht from your home screen.
        </p>
        <button type="button" className="lp-btn lp-btn--primary" onClick={() => setGuide(null)}>
          Got it
        </button>
      </BottomSheet>
    </Sheet>
  );
}
