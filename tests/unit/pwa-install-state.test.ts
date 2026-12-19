import { describe, expect, it } from "vitest";
import {
  INSTALL_CARD_SNOOZE_MS,
  isInstallCardSnoozed,
  isIosDevice,
  parseDismissedAt,
  resolveInstallState,
} from "@/lib/pwa/install-state";

describe("resolveInstallState", () => {
  it("offers nothing once the app runs from the home screen", () => {
    expect(resolveInstallState({ standalone: true, hasPrompt: true, ios: true })).toBe("installed");
  });

  it("uses the browser prompt when one is available", () => {
    expect(resolveInstallState({ standalone: false, hasPrompt: true, ios: false })).toBe("promptable");
  });

  it("falls back to manual steps on iOS", () => {
    expect(resolveInstallState({ standalone: false, hasPrompt: false, ios: true })).toBe("ios");
  });

  it("hides the offer where install is not possible", () => {
    expect(resolveInstallState({ standalone: false, hasPrompt: false, ios: false })).toBe("unavailable");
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
