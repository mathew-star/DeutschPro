import { describe, expect, it } from "vitest";
import { TEST_TEXT, levelBoundText, shareText, testText, type TestKey } from "@/lib/public/test-text";
import { CEFR_ORDER, SKILL_LABEL, levelBoundNote } from "@/lib/public/test-config";
import { shareResultText } from "@/lib/public/share-result";

const LANGS = ["ml", "tr", "bs", "hi"] as const;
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

  it("gives the same English level notes and share text as before", () => {
    for (const level of CEFR_ORDER) {
      for (const bound of ["exact", "atLeast", "atMost", undefined] as const) {
        expect(levelBoundText(level, bound, "en"), `${level} ${bound}`).toEqual(levelBoundNote(level, bound));
      }
    }
    for (const professionName of ["Nurse", null]) {
      const opts = { cefr: "B1", scorePercent: 64, professionName, levelSuffix: "or higher" };
      expect(shareText(opts, "en")).toBe(shareResultText(opts));
    }
  });

  it("writes level notes in the learner's language", () => {
    expect(levelBoundText("A2", "atLeast", "tr")?.hint).toContain(TEST_TEXT["diff.intermediate"].tr);
    expect(levelBoundText("C1", "atMost", "bs")?.hint).toContain("C1");
    expect(shareText({ cefr: "B1", scorePercent: 64, professionName: null }, "ml")).toContain("B1");
  });
});
