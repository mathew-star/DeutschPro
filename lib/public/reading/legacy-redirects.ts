import { LISTENING_PROFESSIONS } from "./listening-stories";
import { READING_PROFESSIONS } from "./stories";

/**
 * Listening practice used to play the reading stories, so Google still knows
 * /listening/<profession>/<reading story> addresses. Each one now goes to the
 * same story on the reading side. Imported by next.config.ts, so it only uses
 * relative imports.
 */
export function legacyListeningRedirects(): { source: string; destination: string; permanent: true }[] {
  return READING_PROFESSIONS.flatMap((profession) => {
    const listening = LISTENING_PROFESSIONS.find((p) => p.slug === profession.slug);
    const taken = new Set(listening?.stories.map((s) => s.slug) ?? []);
    return profession.stories
      .filter((story) => !taken.has(story.slug))
      .map((story) => ({
        source: `/listening/${profession.slug}/${story.slug}`,
        destination: `/reading/${profession.slug}/${story.slug}`,
        permanent: true as const,
      }));
  });
}
