import { describe, expect, it } from "vitest";
import {
  canOfferInstall,
  INSTALL_CARD_SNOOZE_MS,
  isAndroidDevice,
  isInstallCardSnoozed,
  isIosDevice,
  parseDismissedAt,
  resolveInstallState,
} from "@/lib/pwa/install-state";

const none = { standalone: false, installedOnDevice: false, hasPrompt: false, ios: false, android: false };

describe("resolveInstallState", () => {
  it("offers nothing once the app runs from the home screen", () => {
    expect(resolveInstallState({ ...none, standalone: true, hasPrompt: true, ios: true })).toBe("installed");
  });

  it("treats an app the browser reports as installed as installed", () => {
    expect(resolveInstallState({ ...none, installedOnDevice: true, android: true })).toBe("installed");
  });

  it("uses the browser prompt when one is available", () => {
    expect(resolveInstallState({ ...none, hasPrompt: true, android: true })).toBe("promptable");
  });

  it("falls back to manual steps on iOS", () => {
    expect(resolveInstallState({ ...none, ios: true })).toBe("ios");
  });

  // Regression: Chrome withholds the prompt until the visitor engages, so the
  // button used to vanish on Android phones where the app was not installed.
  it("still offers install on Android when Chrome has sent no prompt", () => {
    expect(resolveInstallState({ ...none, android: true })).toBe("android-menu");
  });

  it("hides the offer on desktop browsers without a prompt", () => {
    expect(resolveInstallState(none)).toBe("unavailable");
  });

  it("offers a button exactly where install is possible", () => {
    expect(canOfferInstall("promptable")).toBe(true);
    expect(canOfferInstall("ios")).toBe(true);
    expect(canOfferInstall("android-menu")).toBe(true);
    expect(canOfferInstall("installed")).toBe(false);
    expect(canOfferInstall("unavailable")).toBe(false);
  });
});

describe("isAndroidDevice", () => {
  it("detects Android phones and ignores desktops", () => {
    expect(isAndroidDevice("Mozilla/5.0 (Linux; Android 14; SM-S918B) Chrome/131.0 Mobile")).toBe(true);
    expect(isAndroidDevice("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0")).toBe(false);
  });
});

describe("isIosDevice", () => {
  it("detects iPhone", () => {
    expect(isIosDevice("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)", "iPhone", 5)).toBe(true);
  });

  it("detects iPadOS posing as a Mac", () => {
    expect(isIosDevice("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", "MacIntel", 5)).toBe(true);
  });

  it("does not flag a desktop Mac or Android", () => {
    expect(isIosDevice("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", "MacIntel", 0)).toBe(false);
    expect(isIosDevice("Mozilla/5.0 (Linux; Android 14; Pixel 8)", "Linux armv8l", 5)).toBe(false);
  });
});

describe("install card snooze", () => {
  const now = 1_800_000_000_000;

  it("stays hidden within the snooze window and returns after it", () => {
    expect(isInstallCardSnoozed(now - 1000, now)).toBe(true);
    expect(isInstallCardSnoozed(now - INSTALL_CARD_SNOOZE_MS - 1, now)).toBe(false);
    expect(isInstallCardSnoozed(null, now)).toBe(false);
  });

  it("ignores corrupt stored values", () => {
    expect(parseDismissedAt("abc")).toBeNull();
    expect(parseDismissedAt("-5")).toBeNull();
    expect(parseDismissedAt(null)).toBeNull();
    expect(parseDismissedAt(String(now))).toBe(now);
  });
});
