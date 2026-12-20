"use client";

import { useState, useSyncExternalStore } from "react";
import { Download, PlusSquare, Share, Smartphone } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { BottomSheet } from "@/components/landing/bottom-sheet";
import {
  getInstallState,
  getServerInstallState,
  promptInstall,
  subscribeInstall,
} from "@/lib/pwa/install-prompt";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { withNodes } from "@/components/site/tx";
import { isInstallCardSnoozed, parseDismissedAt } from "@/lib/pwa/install-state";

// ── State ───────────────────────────────────────────────────────────────────

/** One iOS guide for the whole page, so a button inside a closing sheet can still open it. */
const guideListeners = new Set<() => void>();
let guideOpen = false;

function setGuideOpen(open: boolean) {
  guideOpen = open;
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
    if (state === "ios") {
      setGuideOpen(true);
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

  return { state, available: state === "promptable" || state === "ios", pending, install };
}

// ── Entry points ────────────────────────────────────────────────────────────

/** Always-visible header button; renders nothing where install isn't possible. */
export function InstallHeaderButton() {
  const { available, pending, install } = useInstallApp();
  const lang = useSiteLang();
  if (!available) return null;

  return (
    <button type="button" className="lp-install" onClick={install} disabled={pending}>
      <Download size={16} aria-hidden />
      <span className="lp-install__label" lang={lang === "en" ? undefined : lang}>{phrase("Get app", lang)}</span>
    </button>
  );
}

/** Row at the top of the phone "More" sheet. */
export function InstallSheetRow({ onNavigate }: { onNavigate: () => void }) {
  const { state, available, pending, install } = useInstallApp();
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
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
          <span className="lp-sheet__link-copy" lang={lang === "en" ? undefined : lang}>
            <strong>{tx("Install the app")}</strong>
            <span>{tx(state === "ios" ? "Add WortSchicht to your home screen" : "Free, opens full screen like an app")}</span>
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
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  if (!available || snoozed) return null;

  return (
    <aside className="lp-install-card" aria-labelledby="install-card-title" lang={lang === "en" ? undefined : lang}>
      <span className="lp-install-card__icon" aria-hidden>
        <Smartphone size={22} />
      </span>
      <div className="lp-install-card__copy">
        <h2 id="install-card-title" className="lp-install-card__title">
          {tx("Put WortSchicht on your home screen")}
        </h2>
        <p className="lp-install-card__text">
          {tx("One tap to today's practice. It opens full screen like any other app, with no app store and no sign-up.")}
        </p>
        <div className="lp-install-card__actions">
          <button type="button" className="lp-btn lp-btn--primary lp-btn--sm" onClick={install} disabled={pending}>
            <Download size={15} aria-hidden />
            {tx(state === "ios" ? "Show me how" : "Install app")}
          </button>
          <button type="button" className="lp-install-card__later" onClick={snoozeCard}>
            {tx("Not now")}
          </button>
        </div>
      </div>
    </aside>
  );
}

// ── iOS guide ───────────────────────────────────────────────────────────────

/** Mounted once in the root layout. Safari has no install prompt, so we show the three taps. */
export function IosInstallGuide() {
  const open = useSyncExternalStore(subscribeGuide, () => guideOpen, () => false);
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  return (
    <Sheet open={open} onOpenChange={setGuideOpen}>
      <BottomSheet title={tx("Add to your home screen")} description={tx("Three steps to install WortSchicht on iPhone or iPad")}>
        <ol className="lp-install-steps" lang={lang === "en" ? undefined : lang}>
          <li>
            <span className="lp-install-steps__n" aria-hidden>1</span>
            <span>
              {withNodes(tx("Tap {share} in the browser bar."), {
                share: (
                  <>
                    <strong>{tx("Share")}</strong>{" "}
                    <Share size={16} className="lp-install-steps__glyph" aria-label={tx("(the square with an arrow)")} />
                  </>
                ),
              })}
            </span>
          </li>
          <li>
            <span className="lp-install-steps__n" aria-hidden>2</span>
            <span>
              {withNodes(tx("Scroll down and tap {add}."), {
                add: (
                  <>
                    <strong>{tx("Add to Home Screen")}</strong>{" "}
                    <PlusSquare size={16} className="lp-install-steps__glyph" aria-hidden />
                  </>
                ),
              })}
            </span>
          </li>
          <li>
            <span className="lp-install-steps__n" aria-hidden>3</span>
            <span>
              {withNodes(tx("Tap {add}. WortSchicht now opens from your home screen like an app."), {
                add: <strong>{tx("Add")}</strong>,
              })}
            </span>
          </li>
        </ol>
        <button type="button" className="lp-btn lp-btn--primary" onClick={() => setGuideOpen(false)}>
          {tx("Got it")}
        </button>
      </BottomSheet>
    </Sheet>
  );
}
