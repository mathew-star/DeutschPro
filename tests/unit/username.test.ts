import { describe, expect, it } from "vitest";
import {
  displayNameSchema,
  suggestUsername,
  USERNAME_PATTERN,
  usernameSchema,
  withSuffix,
} from "@/lib/auth/username";

describe("usernameSchema", () => {
  it("normalises case and whitespace", () => {
    expect(usernameSchema.parse("  Priya_K9 ")).toBe("priya_k9");
  });

  it.each(["ab", "a".repeat(31), "priya.k", "pri ya", "prïya", "admin", "Support"])(
    "rejects %s",
    (value) => {
      expect(usernameSchema.safeParse(value).success).toBe(false);
    }
  );
});

describe("suggestUsername", () => {
  it.each([
    ["Merin", "merin"],
    ["Jürgen Groß", "jurgen_gross"],
    ["priya.k+news", "priya_k_news"],
    ["Li", "li_de"],
    ["", "user_de"],
    ["admin", "admin_1"],
  ])("%s → %s", (source, expected) => {
    expect(suggestUsername(source)).toBe(expected);
    expect(suggestUsername(source)).toMatch(USERNAME_PATTERN);
  });

  it("keeps suffixed handles within the length limit", () => {
    const long = suggestUsername("x".repeat(80));
    expect(withSuffix(long, 123)).toMatch(USERNAME_PATTERN);
  });
});

describe("displayNameSchema", () => {
  it("accepts unicode names and trims", () => {
    expect(displayNameSchema.parse("  Jürgen Groß ")).toBe("Jürgen Groß");
  });

  it("rejects invisible/bidi control characters", () => {
    expect(displayNameSchema.safeParse("ad\u202Emin").success).toBe(false);
  });
});
