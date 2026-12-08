"use client";

import { t } from "@/lib/design/tokens";
import { StoryAudioBar, useSentenceSpeech } from "@/components/public/story-audio";

/**
 * Plays a story with the text hidden, one sentence per utterance (browsers cut
 * off long speech). The learner can play, pause/resume, step between sentences,
 * repeat, jump via the progress bar, and adjust playback speed.
 */
export function ListeningPlayer({ sentences }: { sentences: string[] }) {
  const speech = useSentenceSpeech(sentences);

  if (!speech.supported) {
    return (
      <p className="text-[14px]" style={{ color: t.ink }}>
        Your browser can&apos;t play German audio. Try Chrome, Edge or Safari, or read the story instead.
      </p>
    );
  }

  return <StoryAudioBar speech={speech} total={sentences.length} />;
}
