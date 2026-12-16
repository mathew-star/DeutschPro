import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Eye } from "lucide-react";
import { BlogViewTracker } from "@/components/blog/blog-view-tracker";
import { CommentSection } from "@/components/blog/comment-section";
import { MarkdownContent } from "@/components/blog/markdown-content";
import { UpvoteButton } from "@/components/blog/upvote-button";
import { serializeJsonLd } from "@/lib/security/json-ld";
import {
  getBlogComments,
  getBlogPostBySlug,
  getPublishedBlogSlugs,
  professionCategoryHint,
} from "@/lib/public/blog";
import { CATEGORY_COLOR, t } from "@/lib/design/tokens";
import { SITE_URL } from "@/lib/public/site-url";
import { BASE_OPEN_GRAPH, DEFAULT_OG_IMAGES, SITE_NAME } from "@/lib/public/seo";

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const slugs = await getPublishedBlogSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Story not found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      ...BASE_OPEN_GRAPH,
      images: DEFAULT_OG_IMAGES,
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `${SITE_URL}/blog/${post.slug}`,
      publishedTime: post.publishedAt ?? post.createdAt,
      authors: post.authorUsername ? [`${SITE_URL}/u/${post.authorUsername}`] : [post.authorName],
      ...(post.professionTag && { tags: [post.professionTag] }),
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) notFound();

  const comments = await getBlogComments(post.id);
  const accent = CATEGORY_COLOR[professionCategoryHint(post.professionTag)];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Person",
      name: post.authorName,
      ...(post.authorUsername && { url: `${SITE_URL}/u/${post.authorUsername}` }),
    },
    datePublished: post.publishedAt ?? post.createdAt,
    url: `${SITE_URL}/blog/${post.slug}`,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    inLanguage: "en",
    wordCount: post.wordCount,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icons/512` },
  };

  return (
    <main className="flex-1">
      <BlogViewTracker postId={post.id} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <section className="relative px-5 sm:px-8 pt-12 pb-16" style={{ background: t.ink }}>
        <div className="absolute inset-0 blueprint-grid-ink pointer-events-none opacity-40" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-1.5 font-mono-tag text-[11px] uppercase"
            style={{ color: t.fog }}
          >
            <ArrowLeft size={13} /> All stories
          </Link>

          <div className="mb-5 flex flex-wrap items-center gap-2">
            {post.professionTag ? (
              <span
                className="font-mono-tag px-2.5 py-1 text-[10px] uppercase"
                style={{ background: `${accent}18`, color: accent, border: `1px solid ${accent}33` }}
              >
                {post.professionTag}
              </span>
            ) : null}
            {post.levelTag ? (
              <span className="font-mono-tag text-[10px] uppercase" style={{ color: t.fog }}>
                Level {post.levelTag}
              </span>
            ) : null}
            {post.status === "featured" ? (
                  <span className="font-mono-tag text-[10px] uppercase" style={{ color: t.signalOnInk }}>
                Featured
              </span>
            ) : null}
          </div>

          <h1
            className="font-bold leading-[1.08]"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3rem)",
              color: t.prose,
              fontFamily: "var(--font-unbounded), sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            {post.title}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-[13px]" style={{ color: t.fog }}>
            {post.authorUsername ? (
              <Link
                href={`/u/${post.authorUsername}`}
                rel="author"
                className="font-semibold hover:underline"
                style={{ color: t.prose }}
              >
                {post.authorName}
              </Link>
            ) : (
              <span className="font-semibold" style={{ color: t.prose }}>
                {post.authorName}
              </span>
            )}
            <span className="flex items-center gap-1 font-mono-tag text-[10px] uppercase">
              <Clock size={12} />
              {post.readTimeMinutes} min read
            </span>
            <span className="flex items-center gap-1 font-mono-tag text-[10px] uppercase">
              <Eye size={12} />
              {post.viewCount} views
            </span>
          </div>
        </div>
      </section>

      <article className="px-5 sm:px-8 py-14">
        <div className="mx-auto max-w-3xl">
          <div
            className="mb-10 px-6 py-8"
            style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}
          >
            <MarkdownContent markdown={post.bodyMarkdown} />
          </div>

          <div className="mb-14 flex flex-wrap items-center gap-4">
            <UpvoteButton postId={post.id} initialCount={post.upvotes} />
            <Link
              href="/blog/write"
              className="text-[13px] font-semibold"
              style={{ color: t.signal }}
            >
              Inspired? Write your story →
            </Link>
          </div>

          <CommentSection
            postId={post.id}
            postSlug={post.slug}
            initialComments={comments}
          />
        </div>
      </article>
    </main>
  );
}
