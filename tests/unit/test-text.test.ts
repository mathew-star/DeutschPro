import { describe, expect, it } from "vitest";
import { TEST_TEXT, testText, type TestKey } from "@/lib/public/test-text";
import { SKILL_LABEL } from "@/lib/public/test-config";

const LANGS = ["ml", "tr", "bs"] as const;
const keys = Object.keys(TEST_TEXT) as TestKey[];
const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("test pages text", () => {
  it("has every string in Malayalam, Turkish and Bosnian", () => {
    for (const key of keys) {
      for (const lang of LANGS) expect(TEST_TEXT[key][lang], `${key} ${lang}`).toBeTruthy();
    }
  });

  it("keeps the placeholders of the English text", () => {
    for (const key of keys) {
      const en = placeholders(TEST_TEXT[key].en);
      for (const lang of LANGS) expect(placeholders(TEST_TEXT[key][lang]), `${key} ${lang}`).toEqual(en);
    }
  });

  it("has a label for every skill", () => {
    for (const skill of Object.keys(SKILL_LABEL)) {
      expect(TEST_TEXT[`skill.${skill}` as TestKey], skill).toBeDefined();
      expect(testText(`skill.${skill}` as TestKey, "en")).toBe(SKILL_LABEL[skill as keyof typeof SKILL_LABEL]);
    }
  });

  it("fills the values into the text", () => {
    expect(testText("run.answered", "tr", { n: 3, total: 25 })).toBe("25 sorudan 3 tanesi cevaplandı");
    expect(testText("run.answered", "en", { n: 3, total: 25 })).toBe("3 of 25 answered");
    expect(testText("timer.left", "bs", { n: 40 })).toBe("Preostalo 40%");
  });
});
