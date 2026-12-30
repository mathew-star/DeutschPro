import { describe, expect, it } from "vitest";
import { EXAM_GUIDES, examGuidePath, guideMocks } from "@/lib/public/exam/guides";
import { MOCK_EXAMS } from "@/lib/public/exam";

describe("exam guides", () => {
  it("has a guide for A2, B1, B2 and Pflege, each at /exam/<slug>", () => {
    expect(EXAM_GUIDES.map((g) => g.slug)).toEqual(["a2", "b1", "b2", "pflege"]);
    expect(examGuidePath("pflege")).toBe("/exam/pflege");
  });

  it("never uses a mock exam's slug as a guide slug", () => {
    const mockSlugs = new Set(MOCK_EXAMS.map((m) => m.slug));
    for (const g of EXAM_GUIDES) expect(mockSlugs.has(g.slug)).toBe(false);
  });

  it("lists at least one mock, one format and three FAQs per guide", () => {
    for (const g of EXAM_GUIDES) {
      expect(guideMocks(g).length, g.slug).toBeGreaterThan(0);
      expect(g.formats.length, g.slug).toBeGreaterThan(0);
      expect(g.faq.length, g.slug).toBeGreaterThanOrEqual(3);
      expect(g.intro, g.slug).toContain("{n}");
    }
  });

  it("keeps the Pflege mock out of the general B2 guide", () => {
    const b2 = EXAM_GUIDES.find((g) => g.slug === "b2")!;
    expect(guideMocks(b2).some((m) => m.slug.startsWith("pflege"))).toBe(false);
    const pflege = EXAM_GUIDES.find((g) => g.slug === "pflege")!;
    expect(guideMocks(pflege).map((m) => m.slug)).toEqual(["pflege-1"]);
  });
});
