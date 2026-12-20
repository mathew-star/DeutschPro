"use client";

import Link from "next/link";
import { Pencil, Clock, CheckCircle2, XCircle, Star } from "lucide-react";
import type { PublicBlogPost } from "@/lib/public/blog";
import { t } from "@/lib/design/tokens";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase, type Phrase } from "@/lib/public/phrases";
import { TxProfTag } from "@/components/site/tx";

const STATUS_STYLE: Record<
  PublicBlogPost["status"],
  { label: Phrase; color: string; icon: typeof Clock }
> = {
  pending: { label: "Pending review", color: t.ochre, icon: Clock },
  approved: { label: "Published", color: t.moss, icon: CheckCircle2 },
  rejected: { label: "Rejected", color: t.error, icon: XCircle },
  featured: { label: "Featured", color: t.signal, icon: Star },
};

export function MyPostsList({ posts }: { posts: PublicBlogPost[] }) {
  const lang = useSiteLang();
  const tx = (en: Phrase, vars?: Record<string, string | number>) => phrase(en, lang, vars);
  if (posts.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center px-6 py-20 text-center"
        lang={lang === "en" ? undefined : lang}
        style={{ border: `1px dashed ${t.line}` }}
      >
        <p className="text-lg font-semibold" style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}>
          {tx("No stories yet")}
        </p>
        <p className="mt-2 max-w-md text-[14px]" style={{ color: t.graphite }}>
          {tx("Share how you learned German for work — your experience helps the next person.")}
        </p>
        <Link
          href="/blog/write"
          className="mt-6 px-5 py-2.5 text-[13px] font-semibold"
          style={{ background: t.signal, color: t.prose }}
        >
          {tx("Write your first story")}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4" lang={lang === "en" ? undefined : lang}>
      {posts.map((post) => {
        const status = STATUS_STYLE[post.status];
        const Icon = status.icon;

        return (
          <article
            key={post.id}
            className="px-5 py-5"
            style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 font-mono-tag px-2 py-1 text-[10px] uppercase"
                    style={{ color: status.color, border: `1px solid ${status.color}44` }}
                  >
                    <Icon size={12} />
                    {tx(status.label)}
                  </span>
                  {post.professionTag ? (
                    <span className="font-mono-tag text-[10px] uppercase" style={{ color: t.graphite }}>
                      <TxProfTag en={post.professionTag} />
                    </span>
                  ) : null}
                </div>
                <h2
                  className="text-[17px] font-bold leading-snug"
                  style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
                >
                  {post.status === "approved" || post.status === "featured" ? (
                    <Link href={`/blog/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  ) : (
                    post.title
                  )}
                </h2>
                <p className="mt-2 line-clamp-2 text-[13px]" style={{ color: t.graphite }}>
                  {post.excerpt}
                </p>
                {post.status === "rejected" && post.rejectionReason ? (
                  <p className="mt-3 text-[13px]" style={{ color: t.signal }}>
                    {tx("Reason: {reason}", { reason: post.rejectionReason })}
                  </p>
                ) : null}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {post.status === "pending" ? (
                  <Link
                    href={`/blog/write?edit=${post.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-[12px] font-semibold"
                    style={{ background: t.ink, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
                  >
                    <Pencil size={13} />
                    {tx("Edit")}
                  </Link>
                ) : null}
                {(post.status === "approved" || post.status === "featured") && (
                  <Link
                    href={`/blog/${post.slug}`}
                    className="px-3 py-2 text-[12px] font-semibold"
                    style={{ background: t.signal, color: t.prose }}
                  >
                    {tx("View live")}
                  </Link>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
