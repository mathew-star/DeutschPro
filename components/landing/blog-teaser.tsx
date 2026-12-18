import Link from "next/link";
import { ArrowRight, PenLine } from "lucide-react";
import { STORY_PROMPTS, storyPromptHref } from "@/lib/blog/story-prompts";

export interface FieldNote {
  slug: string;
  title: string;
  excerpt: string;
  authorName: string;
  authorUsername: string | null;
  professionTag: string;
  readTimeMinutes: number;
}

// Said plainly so nobody is surprised by the review step or the account ask.
const HOW_IT_WORKS = [
  { title: "Write it your way", body: "Pick one of the topics or start blank. A few honest paragraphs are enough." },
  { title: "An editor reads it", body: "Every story is checked before it goes up, so the section stays useful." },
  { title: "It helps the next person", body: "It's published under your name, linked to your profile." },
] as const;

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? `${parts[0][0]}${parts[parts.length - 1][0]}` : name.slice(0, 2);
  return letters.toUpperCase() || "?";
}

export default function BlogTeaser({ posts }: { posts: FieldNote[] }) {
  const hasPosts = posts.length > 0;

  return (
    <section id="stories" aria-labelledby="stories-title" className="lp-section">
      <div className="lp-container">
        <div className="lp-head">
          <h2 id="stories-title" className="lp-h2">
            {hasPosts ? "Written by people who did it." : "Tell the next person what you wish you'd known."}
          </h2>
          {hasPosts ? (
            <p className="lp-body">
              Stories from people who moved to Germany for work, checked by an editor before they go up.{" "}
              <Link href="/blog" className="lp-link">All stories</Link>
            </p>
          ) : (
            <p className="lp-body">
              Moved to Germany for work? Your first weeks, the paperwork, the German nobody taught you. A few
              paragraphs help more than any textbook.
            </p>
          )}
        </div>

        {hasPosts ? (
          <ul className="lp-stories">
            {posts.map((post) => (
              <li key={post.slug}>
                <article className="lp-tile lp-story">
                  {post.professionTag && <span className="lp-tag lp-tag--start">{post.professionTag}</span>}
                  <h3 className="lp-tile__name">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  {post.excerpt && <p className="lp-body">{post.excerpt}</p>}
                  <div className="lp-tile__foot">
                    <div className="lp-author">
                      <span className="lp-avatar" aria-hidden="true">{initials(post.authorName)}</span>
                      <p className="lp-author__name">
                        {post.authorUsername ? <Link href={`/u/${post.authorUsername}`}>{post.authorName}</Link> : post.authorName}
                      </p>
                    </div>
                    <span className="lp-num">{post.readTimeMinutes} min read</span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <div className="lp-invite">
            <div className="lp-invite__copy">
              <ol className="lp-flow" aria-label="How sharing a story works">
                {HOW_IT_WORKS.map((step, i) => (
                  <li key={step.title} className="lp-flow__step">
                    <span className="lp-flow__num lp-num" aria-hidden="true">{i + 1}</span>
                    <span className="lp-flow__title">{step.title}</span>
                    <span className="lp-flow__body">{step.body}</span>
                  </li>
                ))}
              </ol>
              <div className="lp-invite__cta">
                <Link href="/blog/write" className="lp-btn lp-btn--primary">
                  <PenLine size={16} aria-hidden /> Start a story
                </Link>
                <p className="lp-invite__note">Posting needs a free account. Reading never does.</p>
              </div>
            </div>

            <div className="lp-prompts-wrap">
              <p className="lp-prompts__label" id="story-prompts-label">Not sure where to start? Pick one.</p>
              <ul className="lp-prompts" aria-labelledby="story-prompts-label">
                {STORY_PROMPTS.map((prompt) => (
                  <li key={prompt.id}>
                    <Link href={storyPromptHref(prompt.id)} className="lp-prompt">
                      <span className="lp-prompt__text">
                        <strong>{prompt.title}</strong>
                        <span>{prompt.hint}</span>
                      </span>
                      <span className="lp-prompt__go" aria-hidden="true">
                        <ArrowRight size={18} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="lp-prompts__foot">Each one opens the editor with a short outline to fill in.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
