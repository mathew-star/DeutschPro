import { describe, expect, it } from "vitest";
import { pickGermanVoice } from "@/lib/public/speech";
import { shareResultText } from "@/lib/public/share-result";

const voice = (lang: string, localService = false, name = lang) =>
  ({ lang, localService, name }) as SpeechSynthesisVoice;

describe("pickGermanVoice", () => {
  it("prefers a local de-DE voice", () => {
    const local = voice("de-DE", true, "local");
    expect(pickGermanVoice([voice("en-US"), voice("de-DE"), local])).toBe(local);
  });

  it("falls back to any German variant", () => {
    const at = voice("de_AT");
    expect(pickGermanVoice([voice("en-GB"), at])).toBe(at);
  });

  it("returns null without a German voice", () => {
    expect(pickGermanVoice([voice("en-US")])).toBeNull();
  });
});

describe("shareResultText", () => {
  it("names the profession test", () => {
    expect(shareResultText({ cefr: "B1", scorePercent: 64, professionName: "Nurse" })).toContain(
      "level B1 (64%) in the Nurse German test"
    );
  });

  it("falls back to the general test", () => {
    expect(shareResultText({ cefr: "A2", scorePercent: 40, professionName: null })).toContain(
      "the general German test"
    );
  });
});
