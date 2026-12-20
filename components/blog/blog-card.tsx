import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { PublicBlogPost } from "@/lib/public/blog";
import { professionCategoryHint } from "@/lib/public/blog";
import { CATEGORY_COLOR, t } from "@/lib/design/tokens";
import { Tx, TxProfTag } from "@/components/site/tx";

export function BlogCard({
  post,
  featured = false,
}: {
  post: PublicBlogPost;
  featured?: boolean;
}) {
  const accent = CATEGORY_COLOR[professionCategoryHint(post.professionTag)];

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group relative flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1"
      style={{
        background: featured ? t.inkRaised : t.paperRaised,
        border: `1px solid ${featured ? t.lineOnInk : t.line}`,
      }}
    >
      <div className="h-[3px] w-full" style={{ background: `linear-gradient(90deg, ${accent}, ${accent}44)` }} />

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          {post.professionTag ? (
            <span
              className="font-mono-tag px-2.5 py-1 text-[10px] uppercase"
              style={{ background: `${accent}18`, color: accent, border: `1px solid ${accent}33` }}
            >
              <TxProfTag en={post.professionTag} />
            </span>
          ) : (
            <span
              className="font-mono-tag px-2.5 py-1 text-[10px] uppercase"
              style={{ background: `${t.signal}15`, color: t.signal, border: `1px solid ${t.signal}30` }}
            >
              <Tx en="General" />
            </span>
          )}
          {post.levelTag ? (
            <span className="font-mono-tag text-[10px] uppercase" style={{ color: t.graphite }}>
              {post.levelTag}
            </span>
          ) : null}
          {featured ? (
            <span className="font-mono-tag text-[10px] uppercase" style={{ color: t.signal }}>
              <Tx en="Featured" />
            </span>
          ) : null}
        </div>

        <h2
          className="mb-3 text-[18px] font-bold leading-snug transition-colors"
          style={{
            color: featured ? t.prose : t.ink,
            fontFamily: "var(--font-unbounded), sans-serif",
          }}
        >
          {post.title}
        </h2>

        <p
          className="mb-6 flex-1 text-[13px] leading-relaxed line-clamp-3"
          style={{ color: featured ? t.fog : t.graphite }}
        >
          {post.excerpt}
        </p>

        <div
          className="mt-auto flex items-center justify-between gap-3 pt-4"
          style={{ borderTop: `1px solid ${featured ? t.lineOnInk : t.line}` }}
        >
          <div>
            <p className="text-[12px] font-semibold" style={{ color: featured ? t.prose : t.ink }}>
              {post.authorName}
            </p>
            <div className="mt-1 flex items-center gap-3">
              <span className="flex items-center gap-1 font-mono-tag text-[10px]" style={{ color: t.graphite }}>
                <Clock size={11} />
                <Tx en="{n} min" vars={{ n: post.readTimeMinutes }} />
              </span>
              <span className="font-mono-tag text-[10px]" style={{ color: t.graphite }}>
                {post.upvotes === 1 ? <Tx en="1 upvote" /> : <Tx en="{n} upvotes" vars={{ n: post.upvotes }} />}
              </span>
            </div>
          </div>
          <ArrowUpRight
            size={16}
            className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            style={{ color: t.signal }}
          />
        </div>
      </div>
    </Link>
  );
}
