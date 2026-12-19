import { describe, expect, it } from "vitest";
import { composeReminder, REMINDER_URL, type ReminderContext } from "@/lib/push/compose";
import { classifySendFailure } from "@/lib/push/fcm";
import { deviceSecretMatches, hashDeviceSecret, newDeviceSecret, secretsEqual } from "@/lib/push/device-secret";
import {
  clampReminderMinute,
  formatReminderMinute,
  parseReminderTime,
  suggestReminderMinute,
} from "@/lib/push/reminder-time";
import { registerDeviceSchema, updateDeviceSchema } from "@/lib/push/schemas";

const word = { article: "die", noun: "Schicht", en: "the shift" };

function ctx(overrides: Partial<ReminderContext> = {}): ReminderContext {
  return {
    day: "2026-12-19",
    lastPracticeDay: null,
    engagedDay: "2026-12-19",
    streak: 0,
    dueCount: 0,
    word,
    ...overrides,
  };
}

describe("composeReminder", () => {
  it("leads with the word of the day", () => {
    const message = composeReminder(ctx());
    expect(message.title).toBe("die Schicht");
    expect(message.body).toContain("the shift");
    expect(message.url).toBe(REMINDER_URL);
  });

  it("names a streak of three days or more that is still alive", () => {
    const message = composeReminder(ctx({ streak: 12, lastPracticeDay: "2026-12-18" }));
    expect(message.title).toBe("🔥 Keep your 12-day streak");
    expect(message.body).toContain("die Schicht");
  });

  it("doesn't name a broken or short streak", () => {
    expect(composeReminder(ctx({ streak: 12, lastPracticeDay: "2026-12-10" })).title).toBe("die Schicht");
    expect(composeReminder(ctx({ streak: 2, lastPracticeDay: "2026-12-18" })).title).toBe("die Schicht");
  });

  it("mentions reviews that are due", () => {
    expect(composeReminder(ctx({ dueCount: 1 })).body).toContain("1 word to review");
    expect(composeReminder(ctx({ dueCount: 14 })).body).toContain("14 words to review");
  });

  it("uses a gentle comeback after a week away", () => {
    const message = composeReminder(ctx({ engagedDay: "2026-12-05" }));
    expect(message.title).toBe("Your German is waiting");
  });

  it("still reads well without a word", () => {
    const message = composeReminder(ctx({ word: null }));
    expect(message.title).toBe("Your daily German is ready");
  });

  it("keeps the body short", () => {
    const long = { ...word, en: "x".repeat(400) };
    expect(composeReminder(ctx({ word: long })).body.length).toBeLessThanOrEqual(160);
  });
});

describe("reminder times", () => {
  it("formats and parses 24-hour times", () => {
    expect(formatReminderMinute(19 * 60)).toBe("19:00");
    expect(formatReminderMinute(7 * 60 + 5)).toBe("07:05");
    expect(parseReminderTime("18:30")).toBe(18 * 60 + 30);
    expect(parseReminderTime("25:00")).toBeNull();
    expect(parseReminderTime("")).toBeNull();
  });

  it("keeps reminders inside 07:00–21:30", () => {
    expect(clampReminderMinute(3 * 60)).toBe(7 * 60);
    expect(clampReminderMinute(23 * 60)).toBe(21 * 60 + 30);
  });

  it("suggests the next half hour after practising", () => {
    expect(suggestReminderMinute(new Date(2026, 11, 19, 18, 10))).toBe(18 * 60 + 30);
    expect(suggestReminderMinute(new Date(2026, 11, 19, 18, 30))).toBe(18 * 60 + 30);
    expect(suggestReminderMinute(new Date(2026, 11, 19, 23, 50))).toBe(21 * 60 + 30);
    expect(suggestReminderMinute(new Date(2026, 11, 19, 5, 0))).toBe(7 * 60);
  });
});

describe("request schemas", () => {
  const valid = {
    fid: "cXyZ_123-abcdefghijk",
    timeZone: "Europe/Berlin",
    reminderMinute: 19 * 60,
    status: { lastPracticeDay: "2026-12-19", streak: 3, dueCount: 0 },
  };

  it("accepts a registration and rejects night-time reminders", () => {
    expect(registerDeviceSchema.safeParse(valid).success).toBe(true);
    expect(registerDeviceSchema.safeParse({ ...valid, reminderMinute: 23 * 60 }).success).toBe(false);
    expect(registerDeviceSchema.safeParse({ ...valid, fid: "bad fid!" }).success).toBe(false);
  });

  it("rejects an update that changes nothing", () => {
    const auth = { deviceId: "7d0c9b52-55e5-4d3c-9b16-0e8d1f7f6a11", secret: "s".repeat(43) };
    expect(updateDeviceSchema.safeParse(auth).success).toBe(false);
    expect(updateDeviceSchema.safeParse({ ...auth, reminderMinute: 8 * 60 }).success).toBe(true);
  });
});

describe("device secrets", () => {
  it("matches only the secret that was handed out", () => {
    const secret = newDeviceSecret();
    const hash = hashDeviceSecret(secret);
    expect(deviceSecretMatches(secret, hash)).toBe(true);
    expect(deviceSecretMatches(newDeviceSecret(), hash)).toBe(false);
    expect(deviceSecretMatches(secret, "not-hex")).toBe(false);
  });

  it("compares bearer secrets of any length", () => {
    expect(secretsEqual("Bearer abc", "Bearer abc")).toBe(true);
    expect(secretsEqual("Bearer ab", "Bearer abc")).toBe(false);
  });
});

describe("classifySendFailure", () => {
  const fcmError = (status: number, errorCode: string) => ({ error: { code: status, details: [{ errorCode }] } });

  it("removes only devices FCM says are gone", () => {
    expect(classifySendFailure(404, fcmError(404, "UNREGISTERED"))).toBe("unregistered");
    expect(classifySendFailure(403, fcmError(403, "SENDER_ID_MISMATCH"))).toBe("unregistered");
    expect(classifySendFailure(400, fcmError(400, "INVALID_ARGUMENT"))).toBe("rejected");
  });

  it("treats auth problems as our config and overload as transient", () => {
    expect(classifySendFailure(401, fcmError(401, "THIRD_PARTY_AUTH_ERROR"))).toBe("config");
    expect(classifySendFailure(403, null)).toBe("config");
    expect(classifySendFailure(429, fcmError(429, "QUOTA_EXCEEDED"))).toBe("transient");
    expect(classifySendFailure(503, null)).toBe("transient");
  });
});
