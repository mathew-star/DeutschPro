import type { Metadata } from "next";
import Link from "next/link";
import { PenLine, Sparkles } from "lucide-react";
import { BlogCard } from "@/components/blog/blog-card";
import { getPublishedBlogPosts } from "@/lib/public/blog";
import { t } from "@/lib/design/tokens";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Community Stories",
  description:
    "Real stories from people learning German for work in Germany — nurses, electricians, mechanics, and more.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndexPage() {
  const posts = await getPublishedBlogPosts();
  const featured = posts.filter((p) => p.status === "featured");
  const regular = posts.filter((p) => p.status !== "featured");

  return (
    <main className="flex-1">
      <section className="relative px-5 sm:px-8 pt-16 pb-20" style={{ background: t.ink }}>
        <div className="absolute inset-0 blueprint-grid-ink pointer-events-none opacity-40" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <p className="font-mono-tag mb-4 text-[11px] uppercase" style={{ color: t.signalOnInk }}>
            § Community stories
          </p>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h1
                className="font-bold leading-[1.02]"
                style={{
                  fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
                  color: t.prose,
                  fontFamily: "var(--font-unbounded), sans-serif",
                  letterSpacing: "-0.03em",
                }}
              >
                Stories from people who{" "}
                  <span style={{ color: t.signalOnInk }}>actually did it.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed" style={{ color: t.fog }}>
                Not a company blog. Real experiences learning German for work in
                Germany — written by nurses, tradespeople, engineers, and newcomers
                like you.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/blog/write"
                className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold"
                style={{ background: t.signal, color: t.prose }}
              >
                <PenLine size={15} />
                Write your story
              </Link>
              <Link
                href="/blog/my-posts"
                className="inline-flex items-center gap-2 px-5 py-3 text-[13px] font-semibold"
                style={{ background: t.inkRaised, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
              >
                My posts
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 sm:px-8 py-16">
        <div className="mx-auto max-w-6xl">
          {posts.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center px-6 py-24 text-center"
              style={{ border: `1px dashed ${t.line}` }}
            >
              <Sparkles size={28} style={{ color: t.signal }} />
              <p
                className="mt-4 text-xl font-bold"
                style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
              >
                Stories are coming in
              </p>
              <p className="mt-2 max-w-md text-[14px]" style={{ color: t.graphite }}>
                Be among the first to share how you learned German for your job in Germany.
              </p>
              <Link
                href="/blog/write"
                className="mt-6 px-5 py-2.5 text-[13px] font-semibold"
                style={{ background: t.signal, color: t.prose }}
              >
                Write the first story
              </Link>
            </div>
          ) : (
            <div className="space-y-14">
              {featured.length > 0 ? (
                <div>
                  <p className="mb-5 font-mono-tag text-[11px] uppercase" style={{ color: t.signal }}>
                    Featured
                  </p>
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                    {featured.map((post) => (
                      <BlogCard key={post.id} post={post} featured />
                    ))}
                  </div>
                </div>
              ) : null}

              <div>
                <p className="mb-5 font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
                  All stories
                </p>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {(featured.length > 0 ? regular : posts).map((post) => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
