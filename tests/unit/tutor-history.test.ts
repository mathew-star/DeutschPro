import { describe, expect, it } from "vitest";
import { readTutorHistory, signTutorHistory } from "@/lib/ai/tutor-history";
import { TUTOR_LIMITS, type TutorTurn } from "@/lib/public/tutor";

const secret = "a-secret-long-enough-for-test-only-123456789";
const now = 1_780_000_000_000;
const turns: TutorTurn[] = [
  { role: "user", content: "Was bedeutet die Nadel?" },
  { role: "assistant", content: "Die Nadel means needle." },
];

describe("signed tutor history", () => {
  it("restores an untampered conversation for the same profession", () => {
    const token = signTutorHistory(turns, "nurse", secret, now);
    expect(readTutorHistory(token, "nurse", secret, now + 1000)).toEqual(turns);
    expect(readTutorHistory(undefined, null, secret, now)).toEqual([]);
  });

  it("rejects tampering, a different profession, and expired tokens", () => {
    const token = signTutorHistory(turns, "nurse", secret, now);
    expect(readTutorHistory(`${token}x`, "nurse", secret, now)).toBeNull();
    expect(readTutorHistory(token, "electrician", secret, now)).toBeNull();
    expect(readTutorHistory(token, "nurse", secret, now + 6 * 60 * 60 * 1000)).toBeNull();
    expect(readTutorHistory("broken", "nurse", secret, now)).toBeNull();
  });

  it("rejects a correctly signed but invalid turn order", () => {
    const bad: TutorTurn[] = [turns[0], turns[0]];
    const token = signTutorHistory(bad, null, secret, now);
    expect(readTutorHistory(token, null, secret, now)).toBeNull();
  });

  it("drops oldest pairs when UTF-8 history would exceed the request cap", () => {
    const longTurns: TutorTurn[] = Array.from({ length: 12 }, (_, index) => ({
      role: index % 2 === 0 ? "user" : "assistant",
      content: "ü".repeat(index % 2 === 0 ? 800 : 1800),
    }));
    const token = signTutorHistory(longTurns, null, secret, now);
    expect(token.length).toBeLessThanOrEqual(TUTOR_LIMITS.maxHistoryTokenChars);
    const restored = readTutorHistory(token, null, secret, now);
    expect(restored?.length).toBeLessThan(longTurns.length);
    expect(restored?.at(-1)).toEqual(longTurns.at(-1));
  });
});
