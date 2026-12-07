import Link from "next/link";
import { PenLine } from "lucide-react";

export interface FieldNote {
  slug: string;
  title: string;
  excerpt: string;
  authorName: string;
  authorUsername: string | null;
  professionTag: string;
  readTimeMinutes: number;
}

const STORY_PROMPTS = [
  { title: "Your first week at work", hint: "What surprised you, and the words you didn't know." },
  { title: "Getting your qualification recognised", hint: "The Anerkennung steps, the papers, how long it took." },
  { title: "German they don't teach in class", hint: "Shift handovers, slang, phone calls with colleagues." },
] as const;

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? `${parts[0][0]}${parts[parts.length - 1][0]}` : name.slice(0, 2);
  return letters.toUpperCase() || "?";
}

export default function BlogTeaser({ posts }: { posts: FieldNote[] }) {
  return (
    <section id="stories" aria-labelledby="stories-title" className="lp-section">
      <div className="lp-container">
        <div className="lp-head">
          <h2 id="stories-title" className="lp-h2">Written by people who did it.</h2>
          <p className="lp-body">
            Stories from people who moved to Germany for work, checked by an editor before they go up.{" "}
            <Link href="/blog" className="lp-link">All stories</Link>
          </p>
        </div>

        {posts.length > 0 ? (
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
              <p className="lp-h3">No stories published yet. Yours could be the first.</p>
              <p className="lp-body">Moved to Germany for work? A few honest paragraphs help the next person more than any textbook.</p>
              <Link href="/blog/write" className="lp-btn lp-btn--primary">
                <PenLine size={16} aria-hidden /> Write a story
              </Link>
            </div>
            <ul className="lp-prompts" aria-label="Ideas to write about">
              {STORY_PROMPTS.map((prompt) => (
                <li key={prompt.title}>
                  <Link href="/blog/write" className="lp-prompt">
                    <strong>{prompt.title}</strong>
                    <span>{prompt.hint}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
