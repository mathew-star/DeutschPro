"use client";

import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, PenLine, Send } from "lucide-react";
import { MarkdownContent } from "@/components/blog/markdown-content";
import "./blog-editor.css";
import { CEFR_SCALE, t } from "@/lib/design/tokens";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { anyPhrase } from "@/lib/public/phrases";
import { professionName } from "@/lib/public/profession-names";

type ProfessionOption = { nameEn: string; slug?: string };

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
  const id = useId();
  const requestInFlight = useRef(false);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [bodyMarkdown, setBodyMarkdown] = useState(initial?.bodyMarkdown ?? "");
  const [professionTag, setProfessionTag] = useState(initial?.professionTag ?? "");
  const [levelTag, setLevelTag] = useState(initial?.levelTag ?? "");
  const [preview, setPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (requestInFlight.current) return;
    requestInFlight.current = true;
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
            ? anyPhrase(data.error, lang)
            : Object.values(data.error ?? {})
                .flat()
                .join(" ") || tx("Could not save your story.");
        setError(msg);
        return;
      }

      router.push("/blog/my-posts?submitted=1");
      router.refresh();
    } catch {
      setError(tx("Could not save your story. Check your connection and try again. Your draft is still here."));
    } finally {
      requestInFlight.current = false;
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="blog-editor space-y-6" aria-busy={loading} lang={lang === "en" ? undefined : lang}>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor={`${id}-title`} className="text-sm font-medium" style={{ color: t.inkMuted }}>
            {tx("Title")}
          </label>
          <input
            id={`${id}-title`}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={tx("How I learned enough German for my first week on the ward")}
            className="w-full px-4 py-3 text-[16px] outline-none"
            style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color: t.ink }}
            required
            minLength={8}
            maxLength={120}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor={`${id}-profession`} className="text-sm font-medium" style={{ color: t.inkMuted }}>
              {tx("Profession")}
            </label>
            <select
              id={`${id}-profession`}
              value={professionTag}
              onChange={(e) => setProfessionTag(e.target.value)}
              className="w-full px-4 py-3 text-[16px] outline-none"
              style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color: t.ink }}
            >
              <option value="">{tx("General / other")}</option>
              {professions.map((p) => (
                <option key={p.nameEn} value={p.nameEn}>
                  {p.slug ? professionName(p.slug, p.nameEn, lang) : p.nameEn}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label htmlFor={`${id}-level`} className="text-sm font-medium" style={{ color: t.inkMuted }}>
              {tx("German level")}
            </label>
            <select
              id={`${id}-level`}
              value={levelTag}
              onChange={(e) => setLevelTag(e.target.value)}
              className="w-full px-4 py-3 text-[16px] outline-none"
              style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color: t.ink }}
            >
              <option value="">{tx("Not sure")}</option>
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
        <label htmlFor={`${id}-body`} className="text-sm font-medium" style={{ color: t.inkMuted }}>
          {tx("Your story")}
        </label>
        <button
          type="button"
          onClick={() => setPreview((p) => !p)}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-[12px] font-semibold"
          style={{ background: t.ink, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
        >
          {preview ? <PenLine size={14} /> : <Eye size={14} />}
          {tx(preview ? "Edit" : "Preview")}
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
              {tx("Nothing to preview yet.")}
            </p>
          )}
        </div>
      ) : (
        <textarea
          id={`${id}-body`}
          aria-describedby={`${id}-hint`}
          value={bodyMarkdown}
          onChange={(e) => setBodyMarkdown(e.target.value)}
          rows={18}
          placeholder={tx(
            "Write your story here.\n\n## What helped me\n\n- Daily practice on the job\n- Flashcards for trade vocabulary\n\nShare what actually worked for you."
          )}
          className="w-full resize-y px-4 py-4 text-[16px] leading-relaxed outline-none"
          style={{ background: t.paperRaised, border: `1px solid ${t.line}`, color: t.ink }}
          required
          minLength={120}
        />
      )}

      <p id={`${id}-hint`} className="text-sm" style={{ color: t.inkMuted }}>
        {tx("At least 120 characters. Markdown formatting is supported.")}
      </p>

      <div
        className="px-4 py-3 text-[13px]"
        style={{ background: `${t.signal}10`, border: `1px solid ${t.signal}25`, color: t.graphite }}
      >
        {tx(
          "Your story goes into a moderation queue. We usually review within 24 hours. No spam, no AI-generated filler — real experiences only."
        )}
      </div>

      {error ? (
        <p role="alert" className="text-sm font-medium" style={{ color: t.error }}>
          {error}
        </p>
      ) : null}

      <div className="blog-editor__actions">
      <button
        type="submit"
        disabled={loading}
        className="lp-btn lp-btn--primary w-full sm:w-auto disabled:opacity-60"
        style={{ background: t.signal, color: t.prose }}
      >
        <Send size={15} />
        {tx(loading ? "Submitting…" : postId ? "Save changes" : "Submit for review")}
      </button>
      </div>
    </form>
  );
}
