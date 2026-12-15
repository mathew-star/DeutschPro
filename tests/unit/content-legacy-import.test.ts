import { describe, expect, it } from "vitest";
import { buildLegacyContent } from "../../scripts/content/legacy";
import { GRAMMAR_TOPICS } from "@/lib/public/grammar";
import { LISTENING_PROFESSIONS, READING_PROFESSIONS } from "@/lib/public/reading";
import { CHALLENGES } from "@/lib/public/challenge";
import { allRoadmapItemIds } from "@/lib/public/roadmap";
import { MOCK_EXAMS, sectionQuestions } from "@/lib/public/exam";

const seed = buildLegacyContent();
const storyCount = (list: typeof READING_PROFESSIONS) => list.reduce((n, p) => n + p.stories.length, 0);

describe("legacy content import", () => {
  it("carries every item across, nothing more", () => {
    expect(seed.lessons).toHaveLength(GRAMMAR_TOPICS.length);
    expect(seed.stories).toHaveLength(storyCount(READING_PROFESSIONS) + storyCount(LISTENING_PROFESSIONS));
    expect(seed.storyIntros).toHaveLength(READING_PROFESSIONS.length + LISTENING_PROFESSIONS.length);
    expect(seed.challenges).toHaveLength(CHALLENGES.length);
    expect(seed.roadmap.flatMap((l) => l.items).map((i) => i.key)).toEqual(allRoadmapItemIds());
    expect(seed.mockExams).toHaveLength(MOCK_EXAMS.length);
  });

  it("keeps every slug unique where URLs depend on it", () => {
    const unique = (values: string[]) => new Set(values).size === values.length;
    expect(unique(seed.lessons.map((l) => l.slug))).toBe(true);
    expect(unique(seed.challenges.map((c) => c.slug))).toBe(true);
    expect(unique(seed.stories.map((s) => `${s.kind}/${s.professionSlug}/${s.slug}`))).toBe(true);
  });

  it("keeps each lesson's questions and answers in order", () => {
    const source = GRAMMAR_TOPICS[0];
    const lesson = seed.lessons[0];
    expect(lesson.slug).toBe(source.slug);
    expect(lesson.exercises.map((e) => e.correctIndex)).toEqual(source.questions.map((q) => q.answer));
    expect(lesson.exercises.map((e) => e.explanation)).toEqual(source.questions.map((q) => q.explanation));
  });

  it("links grammar roadmap items to lessons that exist", () => {
    const slugs = new Set(seed.lessons.map((l) => l.slug));
    const linked = seed.roadmap.flatMap((l) => l.items).filter((i) => i.lessonSlug !== null);
    expect(linked.length).toBeGreaterThan(0);
    for (const item of linked) expect(slugs.has(item.lessonSlug ?? "")).toBe(true);
  });

  it("moves exam answers out of the public material", () => {
    const [mock] = seed.mockExams;
    const source = MOCK_EXAMS[0];
    for (const section of mock.sections) {
      const original = source.sections.find((s) => s.id === section.section);
      if (!original) throw new Error(`missing section ${section.section}`);
      const exercises = section.parts.flatMap((p) => p.exercises);
      expect(exercises.map((e) => e.correctIndex)).toEqual(sectionQuestions(original).map((q) => q.answer));
      expect(JSON.stringify(section.parts.map((p) => p.groups))).not.toMatch(/"answer"|"questions"/);
    }
  });
});
