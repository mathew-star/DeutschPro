"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, PenLine, Send } from "lucide-react";
import { MarkdownContent } from "@/components/blog/markdown-content";
import { CEFR_SCALE, t } from "@/lib/design/tokens";

type ProfessionOption = { nameEn: string };

export function BlogEditor({
  professions,
  initial,
  postId,
}: {
  professions: ProfessionOption[];
  initial?: {
    title: string;
    bodyMarkdown: string;
    professionTag: string;
    levelTag: string;
  };
  postId?: string;
}) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [bodyMarkdown, setBodyMarkdown] = useState(initial?.bodyMarkdown ?? "");
  const [professionTag, setProfessionTag] = useState(initial?.professionTag ?? "");
  const [levelTag, setLevelTag] = useState(initial?.levelTag ?? "");
  const [preview, setPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const payload = {
      title,
      bodyMarkdown,
      professionTag,
      levelTag,
    };

    try {
      const res = await fetch(
        postId ? `/api/blog/posts/${postId}` : "/api/blog/posts",
        {
          method: postId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();

      if (!res.ok) {
        const msg =
          typeof data.error === "string"
            ? data.error
            : Object.values(data.error ?? {})
                .flat()
                .join(" ") || "Could not save your story.";
        setError(msg);
        return;
      }

      router.push("/blog/my-posts?submitted=1");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <label className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
            Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="How I learned enough German for my first week on the ward"
            className="w-full px-4 py-3 text-[15px] outline-none"
            style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color: t.ink }}
            required
            minLength={8}
            maxLength={120}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
              Profession
            </label>
            <select
              value={professionTag}
              onChange={(e) => setProfessionTag(e.target.value)}
              className="w-full px-4 py-3 text-[14px] outline-none"
              style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color: t.ink }}
            >
              <option value="">General / other</option>
              {professions.map((p) => (
                <option key={p.nameEn} value={p.nameEn}>
                  {p.nameEn}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
              German level
            </label>
            <select
              value={levelTag}
              onChange={(e) => setLevelTag(e.target.value)}
              className="w-full px-4 py-3 text-[14px] outline-none"
              style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color: t.ink }}
            >
              <option value="">Not sure</option>
              {CEFR_SCALE.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
          Story (Markdown supported)
        </p>
        <button
          type="button"
          onClick={() => setPreview((p) => !p)}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-[12px] font-semibold"
          style={{ background: t.ink, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
        >
          {preview ? <PenLine size={14} /> : <Eye size={14} />}
          {preview ? "Edit" : "Preview"}
        </button>
      </div>

      {preview ? (
        <div
          className="min-h-[360px] px-6 py-8"
          style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}
        >
          {bodyMarkdown.trim() ? (
            <MarkdownContent markdown={bodyMarkdown} />
          ) : (
            <p className="text-[14px]" style={{ color: t.graphite }}>
              Nothing to preview yet.
            </p>
          )}
        </div>
      ) : (
        <textarea
          value={bodyMarkdown}
          onChange={(e) => setBodyMarkdown(e.target.value)}
          rows={18}
          placeholder={"Write your story here.\n\n## What helped me\n\n- Daily practice on the job\n- Flashcards for trade vocabulary\n\nShare what actually worked for you."}
          className="w-full resize-y px-4 py-4 font-mono text-[14px] leading-relaxed outline-none"
          style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color: t.ink }}
          required
          minLength={120}
        />
      )}

      <div
        className="px-4 py-3 text-[13px]"
        style={{ background: `${t.signal}10`, border: `1px solid ${t.signal}25`, color: t.graphite }}
      >
        Your story goes into a moderation queue. We usually review within 24 hours.
        No spam, no AI-generated filler — real experiences only.
      </div>

      {error ? (
        <p className="text-[13px] font-medium" style={{ color: t.signal }}>
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-semibold disabled:opacity-60"
        style={{ background: t.signal, color: t.prose }}
      >
        <Send size={15} />
        {loading ? "Submitting…" : postId ? "Save changes" : "Submit for review"}
      </button>
    </form>
  );
}
