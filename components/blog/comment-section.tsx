"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageSquare, Send } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import type { PublicBlogComment } from "@/lib/public/blog";
import { t } from "@/lib/design/tokens";

export function CommentSection({
  postId,
  postSlug,
  initialComments,
}: {
  postId: string;
  postSlug: string;
  initialComments: PublicBlogComment[];
}) {
  // Read client-side so the post page itself stays statically rendered.
  const { data: session, isPending } = authClient.useSession();
  const isAuthenticated = Boolean(session);
  const [comments, setComments] = useState(initialComments);
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim() || loading) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/blog/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId, body }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Could not post comment.");
        return;
      }

      setComments((prev) => [
        ...prev,
        {
          id: data.comment.id,
          postId,
          userId: session?.user.id ?? "self",
          authorName: session?.user.name ?? "You",
          authorUsername: session?.user.username ?? null,
          body: body.trim(),
          createdAt: data.comment.created_at,
        },
      ]);
      setBody("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-8">
      <div className="flex items-center gap-2">
        <MessageSquare size={18} style={{ color: t.signal }} />
        <h2
          className="text-xl font-bold"
          style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
        >
          Comments ({comments.length})
        </h2>
      </div>

      {isPending ? null : isAuthenticated ? (
        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            placeholder="Share your experience or ask a question…"
            className="w-full resize-y px-4 py-3 text-[14px] outline-none"
            style={{
              background: t.paperRaised,
              border: `1px solid ${t.line}`,
              color: t.ink,
            }}
          />
          {error ? (
            <p className="text-[13px]" style={{ color: t.signal }}>
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={loading || body.trim().length < 3}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold disabled:opacity-50"
            style={{ background: t.signal, color: t.prose }}
          >
            <Send size={14} />
            {loading ? "Posting…" : "Post comment"}
          </button>
        </form>
      ) : (
        <div
          className="px-5 py-4 text-[14px]"
          style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}
        >
          <Link href={`/login?next=${encodeURIComponent(`/blog/${postSlug}`)}`} className="font-semibold" style={{ color: t.signal }}>
            Sign in
          </Link>{" "}
          to join the conversation.
        </div>
      )}

      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-[14px]" style={{ color: t.graphite }}>
            No comments yet. Be the first to respond.
          </p>
        ) : (
          comments.map((comment) => (
            <article
              key={comment.id}
              className="px-5 py-4"
              style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}
            >
              <div className="mb-2 flex items-center justify-between gap-3">
                {comment.authorUsername ? (
                  <Link
                    href={`/u/${comment.authorUsername}`}
                    className="text-[13px] font-semibold hover:underline"
                    style={{ color: t.ink }}
                  >
                    {comment.authorName}
                  </Link>
                ) : (
                  <span className="text-[13px] font-semibold" style={{ color: t.ink }}>
                    {comment.authorName}
                  </span>
                )}
                <time
                  className="font-mono-tag text-[10px] uppercase"
                  style={{ color: t.graphite }}
                  dateTime={comment.createdAt}
                >
                  {new Date(comment.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </time>
              </div>
              <p className="text-[14px] leading-relaxed whitespace-pre-wrap" style={{ color: t.graphite }}>
                {comment.body}
              </p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
