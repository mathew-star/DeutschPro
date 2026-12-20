import type { Metadata } from "next";
import Link from "next/link";
import { PenLine, Sparkles } from "lucide-react";
import { BlogCard } from "@/components/blog/blog-card";
import { getPublishedBlogPosts } from "@/lib/public/blog";
import { t } from "@/lib/design/tokens";
import { PageHeader } from "@/components/public/page-header";
import { Tx } from "@/components/site/tx";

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
      <PageHeader
        width="wide"
        eyebrow={<Tx en="Community stories" />}
        title={<Tx en="Stories from people who actually did it." />}
        description={
          <Tx en="Not a company blog. Real experiences learning German for work in Germany, written by nurses, tradespeople, engineers and newcomers like you." />
        }
      >
        <Link href="/blog/write" className="lp-btn lp-btn--primary lp-btn--sm">
          <PenLine size={15} aria-hidden />
          <Tx en="Write your story" />
        </Link>
        <Link href="/blog/my-posts" className="lp-btn lp-btn--secondary lp-btn--sm">
          <Tx en="My posts" />
        </Link>
      </PageHeader>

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
                <Tx en="Stories are coming in" />
              </p>
              <p className="mt-2 max-w-md text-[14px]" style={{ color: t.graphite }}>
                <Tx en="Be among the first to share how you learned German for your job in Germany." />
              </p>
              <Link
                href="/blog/write"
                className="mt-6 px-5 py-2.5 text-[13px] font-semibold"
                style={{ background: t.signal, color: t.prose }}
              >
                <Tx en="Write the first story" />
              </Link>
            </div>
          ) : (
            <div className="space-y-14">
              {featured.length > 0 ? (
                <div>
                  <p className="mb-5 font-mono-tag text-[11px] uppercase" style={{ color: t.signal }}>
                    <Tx en="Featured" />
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
                  <Tx en="All stories" />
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
