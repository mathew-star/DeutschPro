import { describe, expect, it } from "vitest";
import { profileSchema, signUpSchema } from "@/lib/account/profile";
import { describeUserAgent } from "@/lib/account/user-agent";

describe("profileSchema", () => {
  it("normalises handle, trims and nulls empty optional fields", () => {
    expect(
      profileSchema.parse({ name: " Priya ", username: "Priya_N", bio: "  ", professionId: "" })
    ).toEqual({ name: "Priya", username: "priya_n", bio: null, professionId: null });
  });

  it("rejects an over-long bio and a non-uuid profession", () => {
    expect(
      profileSchema.safeParse({ name: "Priya", username: "priya", bio: "x".repeat(281), professionId: "" }).success
    ).toBe(false);
    expect(
      profileSchema.safeParse({ name: "Priya", username: "priya", bio: "", professionId: "nurse" }).success
    ).toBe(false);
  });
});

describe("signUpSchema", () => {
  it("requires a 10+ character password and a valid email", () => {
    const base = { name: "Priya", username: "priya", email: "p@example.com", password: "long-enough-pw" };
    expect(signUpSchema.safeParse(base).success).toBe(true);
    expect(signUpSchema.safeParse({ ...base, password: "short" }).success).toBe(false);
    expect(signUpSchema.safeParse({ ...base, email: "nope" }).success).toBe(false);
  });
});

describe("describeUserAgent", () => {
  it.each([
    ["Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36", "Chrome on Android"],
    ["Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 Version/17.5 Mobile/15E148 Safari/604.1", "Safari on iOS"],
    ["Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0 Safari/537.36 Edg/126.0", "Edge on Windows"],
    ["Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0", "Firefox on Linux"],
    [null, "Unknown device"],
  ])("%s → %s", (ua, expected) => {
    expect(describeUserAgent(ua)).toBe(expected);
  });
});
