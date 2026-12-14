import { describe, expect, it } from "vitest";
import { GRAMMAR_TOPICS, grammarTopicPath } from "@/lib/public/grammar";
import { ROADMAP, allRoadmapItemIds, parseDone, roadmapItemIds } from "@/lib/public/roadmap";
import { PRACTICE_NAV } from "@/components/site/nav-links";
import { FOOTER_COLUMNS } from "@/components/site/site-footer";

describe("roadmap", () => {
  it("covers A1 to C1 in order", () => {
    expect(ROADMAP.map((l) => l.id)).toEqual(["A1", "A2", "B1", "B2", "C1"]);
  });

  it("has unique checklist ids", () => {
    const ids = allRoadmapItemIds();
    expect(new Set(ids).size).toBe(ids.length);
    for (const level of ROADMAP) expect(roadmapItemIds(level).length).toBeGreaterThan(5);
  });

  it("links every existing grammar lesson from its level", () => {
    for (const topic of GRAMMAR_TOPICS) {
      const level = ROADMAP.find((l) => l.id === topic.level);
      expect(
        level?.grammar.some((i) => i.href === grammarTopicPath(topic.slug)),
        topic.slug,
      ).toBe(true);
    }
  });

  it("only links to internal pages", () => {
    for (const level of ROADMAP) {
      for (const href of [...level.grammar, ...level.vocabulary].flatMap((i) => (i.href ? [i.href] : []))) {
        expect(href.startsWith("/")).toBe(true);
      }
      for (const t of level.tools) expect(t.href.startsWith("/")).toBe(true);
    }
  });

  it("parses stored progress safely", () => {
    const [first] = allRoadmapItemIds();
    expect(parseDone(null).size).toBe(0);
    expect(parseDone("not json").size).toBe(0);
    expect(parseDone('{"a":1}').size).toBe(0);
    expect([...parseDone(JSON.stringify([first, "gone", 3]))]).toEqual([first]);
  });

  it("is linked from the practice menu and the footer", () => {
    expect(PRACTICE_NAV.some((n) => n.href === "/roadmap")).toBe(true);
    expect(FOOTER_COLUMNS.flatMap((c) => c.links.map((l) => l.href))).toContain("/roadmap");
  });
});
