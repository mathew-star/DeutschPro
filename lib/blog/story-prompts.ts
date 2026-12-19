/**
 * Writing prompts offered on the homepage when someone wants to share a story.
 * Picking one opens the editor with a short outline, so the idea that made the
 * visitor click isn't lost on a blank page. UI copy, not learning content.
 */
export interface StoryPrompt {
  id: string;
  title: string;
  hint: string;
  /** Markdown outline placed in the editor body; the writer replaces it. */
  outline: string;
}

export const STORY_PROMPTS = [
  {
    id: "first-week",
    title: "Your first week at work",
    hint: "What surprised you, and the words you didn't know.",
    outline: [
      "## Where I started",
      "My job, my city, and my German level when I arrived.",
      "",
      "## What surprised me",
      "",
      "## Words I didn't know yet",
      "- ",
      "",
      "## What I'd tell someone starting next month",
      "",
    ].join("\n"),
  },
  {
    id: "recognition",
    title: "Getting your qualification recognised",
    hint: "The Anerkennung steps, the papers, how long it took.",
    outline: [
      "## My profession and where I trained",
      "",
      "## The steps I went through",
      "1. ",
      "",
      "## Papers I needed",
      "- ",
      "",
      "## How long it took, and what I'd do differently",
      "",
    ].join("\n"),
  },
  {
    id: "real-german",
    title: "German they don't teach in class",
    hint: "Shift handovers, slang, phone calls with colleagues.",
    outline: [
      "## The situation",
      "A handover, a phone call, a break-room chat: where I first noticed it.",
      "",
      "## Phrases I hear every day",
      "- ",
      "",
      "## How I learned them",
      "",
    ].join("\n"),
  },
] as const satisfies readonly StoryPrompt[];

export type StoryPromptId = (typeof STORY_PROMPTS)[number]["id"];

/** Looks up a prompt from an untrusted query value; unknown ids give `undefined`. */
export function findStoryPrompt(id: string | null | undefined): StoryPrompt | undefined {
  if (!id) return undefined;
  return STORY_PROMPTS.find((p) => p.id === id);
}

/** Editor URL for a prompt, so the outline is waiting after sign-in too. */
export function storyPromptHref(id: StoryPromptId): string {
  return `/blog/write?prompt=${id}`;
}
