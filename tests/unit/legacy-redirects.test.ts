import { describe, expect, it } from "vitest";
import { legacyListeningRedirects } from "@/lib/public/reading/legacy-redirects";
import { allPracticeStoryParams, getPracticeStory } from "@/lib/public/reading";

describe("legacyListeningRedirects", () => {
  const redirects = legacyListeningRedirects();

  it("sends old listening addresses of reading stories to the reading story", () => {
    expect(redirects).toContainEqual({
      source: "/listening/electrician/sicherheit-zuerst",
      destination: "/reading/electrician/sicherheit-zuerst",
      permanent: true,
    });
  });

  it("only points at reading stories that exist and never shadows a live listening page", () => {
    const listening = new Set(allPracticeStoryParams("listening").map((p) => `/listening/${p.profession}/${p.story}`));
    for (const r of redirects) {
      expect(listening.has(r.source)).toBe(false);
      const [, , profession, story] = r.destination.split("/");
      expect(getPracticeStory("reading", profession, story)).not.toBeNull();
    }
    expect(new Set(redirects.map((r) => r.source)).size).toBe(redirects.length);
  });
});
