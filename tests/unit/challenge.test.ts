import { describe, expect, it } from "vitest";
import {
  CHALLENGES,
  bestAttempt,
  recognitionCandidates,
  challengeOfTheDay,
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

describe("recognitionCandidates", () => {
  it("joins speech split by a pause, so the last word isn't lost", () => {
    const heard = recognitionCandidates([["Wo tut es"], ["weh"]]);
    expect(heard[0]).toBe("Wo tut es weh");
    expect(bestAttempt("Wo tut es weh?", heard).score).toBeGreaterThan(bestAttempt("Wo tut es weh?", ["Wo tut es"]).score);
  });

  it("keeps single results for browsers that repeat the whole utterance", () => {
    const heard = recognitionCandidates([["Blutdruck"], ["Blutdruckmessgerät", "Blutdruck messgerät"]]);
    expect(heard).toContain("Blutdruckmessgerät");
    expect(bestAttempt("Blutdruckmessgerät", heard).heard).toBe("Blutdruckmessgerät");
  });

  it("ignores empty results", () => {
    expect(recognitionCandidates([[" "], []])).toEqual([]);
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
    expect(wordPieces(c)).toEqual(["Kranken", "versicherungs", "karte"]);
  });

  it("keeps the linking s with the piece before", () => {
    const sv = CHALLENGES.find((c) => c.slug === "sozialversicherungsnummer")!;
    expect(wordPieces(sv)).toEqual(["Sozial", "versicherungs", "nummer"]);
    const inf = CHALLENGES.find((c) => c.slug === "infusionsstaender")!;
    expect(wordPieces(inf)).toEqual(["Infusions", "ständer"]);
  });

  it("joins back to every challenge word", () => {
    for (const c of CHALLENGES) expect(wordPieces(c).join("")).toBe(c.word);
  });
});

describe("challengeOfTheDay", () => {
  it("is the same all day and different the next day", () => {
    expect(challengeOfTheDay("2026-12-13").slug).toBe(challengeOfTheDay("2026-12-13").slug);
    expect(challengeOfTheDay("2026-12-13").slug).not.toBe(challengeOfTheDay("2026-12-14").slug);
  });

  it("goes through every word before repeating", () => {
    const start = Date.parse("2026-12-01T00:00:00Z");
    const seen = new Set(
      CHALLENGES.map((_, i) => challengeOfTheDay(new Date(start + i * 86_400_000).toISOString().slice(0, 10)).slug),
    );
    expect(seen.size).toBe(CHALLENGES.length);
  });
});
