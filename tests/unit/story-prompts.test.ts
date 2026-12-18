import { describe, expect, it } from "vitest";
import { findStoryPrompt, STORY_PROMPTS, storyPromptHref } from "@/lib/blog/story-prompts";
import { safeRedirectPath } from "@/lib/security/safe-redirect";

describe("story prompts", () => {
  it("have unique, URL-safe ids", () => {
    const ids = STORY_PROMPTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
  });

  it("each come with an outline to start from", () => {
    for (const p of STORY_PROMPTS) expect(p.outline.trim().length).toBeGreaterThan(0);
  });

  it("finds a prompt by id and ignores anything else", () => {
    expect(findStoryPrompt("first-week")?.title).toBe("Your first week at work");
    expect(findStoryPrompt("nope")).toBeUndefined();
    expect(findStoryPrompt("")).toBeUndefined();
    expect(findStoryPrompt(undefined)).toBeUndefined();
    expect(findStoryPrompt("__proto__")).toBeUndefined();
  });

  it("builds an editor link that survives the sign-in redirect", () => {
    const href = storyPromptHref("recognition");
    expect(href).toBe("/blog/write?prompt=recognition");
    expect(safeRedirectPath(href, "/")).toBe(href);
  });
});
