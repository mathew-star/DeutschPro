import { describe, expect, it } from "vitest";
import {
  LISTENING_PROFESSIONS,
  READING_PROFESSIONS,
  PRACTICE_PATH,
  allPracticeStoryParams,
  allReadingStoryParams,
  getPracticeStory,
  getReadingStory,
  practiceProfessionPath,
  practiceStoryPath,
  readingStoryPath,
  scoreReading,
  splitSentences,
} from "@/lib/public/reading";

describe("reading stories content", () => {
  const stories = READING_PROFESSIONS.flatMap((p) => p.stories);

  it("has 15 stories across 3 professions", () => {
    expect(READING_PROFESSIONS).toHaveLength(3);
    expect(stories).toHaveLength(15);
  });

  it("uses unique profession and story slugs", () => {
    const pSlugs = READING_PROFESSIONS.map((p) => p.slug);
    expect(new Set(pSlugs).size).toBe(pSlugs.length);
    for (const p of READING_PROFESSIONS) {
      const sSlugs = p.stories.map((s) => s.slug);
      expect(new Set(sSlugs).size).toBe(sSlugs.length);
      for (const slug of sSlugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it.each(stories.map((s) => [s.slug, s] as const))("%s is well formed", (_slug, s) => {
    expect(["A2", "B1"]).toContain(s.level);
    expect(s.text.length).toBeGreaterThan(200);
    expect(s.textEn.length).toBeGreaterThan(200);
    expect(s.keyWords.length).toBeGreaterThan(0);
    expect(s.questions).toHaveLength(5);
    for (const q of s.questions) {
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      expect(q.options.length).toBeLessThanOrEqual(3);
      expect(Number.isInteger(q.answer)).toBe(true);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
    }
  });

  it("lists every story for static params", () => {
    expect(allReadingStoryParams()).toHaveLength(15);
  });
});

describe("getReadingStory", () => {
  it("finds a story and its next story", () => {
    const first = READING_PROFESSIONS[0];
    const found = getReadingStory(first.slug, first.stories[0].slug);
    expect(found?.story.slug).toBe(first.stories[0].slug);
    expect(found?.next?.slug).toBe(first.stories[1].slug);
  });

  it("has no next story after the last one", () => {
    const first = READING_PROFESSIONS[0];
    const last = first.stories[first.stories.length - 1];
    expect(getReadingStory(first.slug, last.slug)?.next).toBeNull();
  });

  it("returns null for unknown slugs", () => {
    expect(getReadingStory("nope", "nope")).toBeNull();
    expect(getReadingStory(READING_PROFESSIONS[0].slug, "nope")).toBeNull();
  });
});

describe("scoreReading", () => {
  const questions = [
    { prompt: "a", options: ["x", "y"], answer: 0 },
    { prompt: "b", options: ["x", "y", "z"], answer: 2 },
    { prompt: "c", options: ["x", "y"], answer: 1 },
  ];

  it("counts correct answers", () => {
    expect(scoreReading(questions, [0, 2, 0])).toEqual({ correct: 2, total: 3, results: [true, true, false] });
  });

  it("treats unanswered questions as wrong", () => {
    expect(scoreReading(questions, [null, null, null]).correct).toBe(0);
  });
});

describe("splitSentences", () => {
  it("splits on sentence ends", () => {
    expect(splitSentences("Ich bin hier. Bist du da? Ja!")).toEqual(["Ich bin hier.", "Bist du da?", "Ja!"]);
  });

  it("keeps a closing quote with its sentence", () => {
    expect(splitSentences("Sie sagt: „Gut gemacht.“ Dann geht sie.")).toEqual([
      "Sie sagt: „Gut gemacht.“",
      "Dann geht sie.",
    ]);
  });

  it("does not split before a lowercase word", () => {
    expect(splitSentences("Um 6 Uhr beginnt der Dienst. um")).toHaveLength(1);
  });
});

describe("practice paths", () => {
  it("builds reading and listening URLs", () => {
    expect(practiceProfessionPath("listening", "nurse")).toBe("/listening/nurse");
    expect(practiceStoryPath("listening", "nurse", "ein-neuer-patient")).toBe("/listening/nurse/ein-neuer-patient");
    expect(practiceStoryPath("reading", "chef", "x")).toBe(readingStoryPath("chef", "x"));
    expect(PRACTICE_PATH).toEqual({ reading: "/reading", listening: "/listening" });
  });

  it("splits every story into several sentences for the player", () => {
    for (const s of [...READING_PROFESSIONS, ...LISTENING_PROFESSIONS].flatMap((p) => p.stories)) {
      const sentences = splitSentences(s.text);
      expect(sentences.length).toBeGreaterThanOrEqual(4);
      expect(sentences.join(" ").replace(/\s+/g, " ")).toBe(s.text.replace(/\s+/g, " ").trim());
    }
  });
});

describe("listening stories content", () => {
  const stories = LISTENING_PROFESSIONS.flatMap((p) => p.stories);
  const readingStories = READING_PROFESSIONS.flatMap((p) => p.stories);

  it("has 5 stories for each reading profession", () => {
    expect(LISTENING_PROFESSIONS.map((p) => p.slug)).toEqual(READING_PROFESSIONS.map((p) => p.slug));
    for (const p of LISTENING_PROFESSIONS) expect(p.stories).toHaveLength(5);
    expect(allPracticeStoryParams("listening")).toHaveLength(15);
  });

  it("never reuses a reading story", () => {
    const readingSlugs = new Set(readingStories.map((s) => s.slug));
    const readingTitles = new Set(readingStories.map((s) => s.title));
    const readingTexts = new Set(readingStories.map((s) => s.text));
    for (const s of stories) {
      expect(readingSlugs.has(s.slug)).toBe(false);
      expect(readingTitles.has(s.title)).toBe(false);
      expect(readingTexts.has(s.text)).toBe(false);
    }
  });

  it("uses unique story slugs", () => {
    const slugs = stories.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
  });

  it.each(stories.map((s) => [s.slug, s] as const))("%s is well formed", (_slug, s) => {
    expect(["A2", "B1"]).toContain(s.level);
    expect(s.text.length).toBeGreaterThan(200);
    expect(s.textEn.length).toBeGreaterThan(200);
    expect(s.keyWords.length).toBeGreaterThan(0);
    expect(s.questions).toHaveLength(5);
    for (const q of s.questions) {
      expect(q.options.length).toBeGreaterThanOrEqual(2);
      expect(q.options.length).toBeLessThanOrEqual(3);
      expect(Number.isInteger(q.answer)).toBe(true);
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
    }
  });

  it("looks stories up by mode", () => {
    const first = LISTENING_PROFESSIONS[0];
    expect(getPracticeStory("listening", first.slug, first.stories[0].slug)?.story).toBe(first.stories[0]);
    expect(getPracticeStory("reading", first.slug, first.stories[0].slug)).toBeNull();
    const readingFirst = READING_PROFESSIONS[0].stories[0];
    expect(getPracticeStory("listening", first.slug, readingFirst.slug)).toBeNull();
  });
});
