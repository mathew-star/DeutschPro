import { describe, expect, it } from "vitest";
import {
  CHALLENGES,
  bestAttempt,
  findChallenge,
  normalizeSpeech,
  scoreVerdict,
  shareChallengeText,
  speechScore,
  stepPieces,
  wordPieces,
} from "@/lib/public/challenge";

describe("normalizeSpeech", () => {
  it("ignores case, spaces, hyphens and punctuation", () => {
    expect(normalizeSpeech("Krankenversicherungs-Karte.")).toBe(normalizeSpeech("krankenversicherungs karte"));
  });

  it("folds umlauts and ß", () => {
    expect(normalizeSpeech("Händedesinfektion")).toBe("haendedesinfektion");
    expect(normalizeSpeech("Straße")).toBe("strasse");
  });
});

describe("speechScore", () => {
  it("gives 100 for an exact match, however it was spelled", () => {
    expect(speechScore("Krankenversicherungskarte", "Krankenversicherungs Karte")).toBe(100);
  });

  it("drops with mistakes and is 0 for nothing heard", () => {
    const close = speechScore("Krankenversicherungskarte", "Krankenversicherungkarte");
    expect(close).toBeGreaterThan(90);
    expect(close).toBeLessThan(100);
    expect(speechScore("Krankenversicherungskarte", "Hallo")).toBeLessThan(30);
    expect(speechScore("Krankenversicherungskarte", "")).toBe(0);
  });
});

describe("bestAttempt", () => {
  it("picks the alternative closest to the target", () => {
    const result = bestAttempt("Blutdruckmessgerät", ["Blut druck mess", "Blutdruckmessgerät"]);
    expect(result).toEqual({ score: 100, heard: "Blutdruckmessgerät" });
  });
});

describe("challenges", () => {
  it("have unique slugs and chains that end on the word", () => {
    expect(new Set(CHALLENGES.map((c) => c.slug)).size).toBe(CHALLENGES.length);
    for (const c of CHALLENGES) {
      expect(c.steps.at(-1)?.de).toBe(c.word);
      expect(c.sentenceDe).toContain(c.word);
      expect(c.slug).toMatch(/^[a-z]+$/);
    }
    expect(findChallenge("krankenversicherungskarte")?.word).toBe("Krankenversicherungskarte");
  });

  it("verdicts and share text", () => {
    expect(scoreVerdict(95).title).toContain("Perfekt");
    expect(scoreVerdict(10).title).toContain("Noch einmal");
    expect(shareChallengeText(CHALLENGES[0], 88, "https://x.test/c")).toContain("88%");
  });
});

describe("stepPieces", () => {
  it("skips side branches like Krankenhaus", () => {
    const c = CHALLENGES[0];
    expect(stepPieces(c.steps, 2).map((p) => p.text)).toEqual(["Kranken", "versicherung"]);
    expect(stepPieces(c.steps, 1).map((p) => p.text)).toEqual(["Kranken", "haus"]);
    expect(wordPieces(c)).toEqual(["Kranken", "versicherung", "skarte"]);
  });

  it("joins back to every challenge word", () => {
    for (const c of CHALLENGES) expect(wordPieces(c).join("")).toBe(c.word);
  });
});
