import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Eye } from "lucide-react";
import { BlogViewTracker } from "@/components/blog/blog-view-tracker";
import { CommentSection } from "@/components/blog/comment-section";
import { MarkdownContent } from "@/components/blog/markdown-content";
import { UpvoteButton } from "@/components/blog/upvote-button";
import { serializeJsonLd } from "@/lib/security/json-ld";
import {
  getBlogComments,
  getBlogPostBySlug,
  getPublishedBlogSlugs,
} from "@/lib/public/blog";
import { t } from "@/lib/design/tokens";
import { PageHeader } from "@/components/public/page-header";
import { SITE_URL } from "@/lib/public/site-url";
import { BASE_OPEN_GRAPH, DEFAULT_OG_IMAGES, SITE_NAME } from "@/lib/public/seo";
import { Tx, TxDate, TxProfTag } from "@/components/site/tx";

export const revalidate = 60;

// Fixed locale and time zone so the server-rendered date never depends on the host.
const postDateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const formatPostDate = (iso: string) => postDateFormat.format(new Date(iso));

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
  const publishedAt = post.publishedAt ?? post.createdAt;
  const eyebrowParts = [
    post.status === "featured" ? <Tx key="f" en="Featured" /> : null,
    post.professionTag ? <TxProfTag key="p" en={post.professionTag} /> : null,
    post.levelTag ? <Tx key="l" en="Level {level}" vars={{ level: post.levelTag }} /> : null,
  ].filter(Boolean);
  const eyebrow = eyebrowParts.length
    ? eyebrowParts.flatMap((part, i) => (i === 0 ? [part] : [<span key={`s${i}`}> · </span>, part]))
    : null;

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

      <PageHeader
        width="narrow"
        back={{ href: "/blog", label: <Tx en="All stories" /> }}
        eyebrow={eyebrow ? <>{eyebrow}</> : undefined}
        title={post.title}
      >
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px]" style={{ color: t.graphite }}>
          {post.authorUsername ? (
            <Link
              href={`/u/${post.authorUsername}`}
              rel="author"
              className="font-semibold underline-offset-4 hover:underline"
              style={{ color: t.ink }}
            >
              {post.authorName}
            </Link>
          ) : (
            <span className="font-semibold" style={{ color: t.ink }}>
              {post.authorName}
            </span>
          )}
          <span aria-hidden>·</span>
          <time dateTime={publishedAt}>
            <TxDate iso={publishedAt} en={formatPostDate(publishedAt)} />
          </time>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock size={13} aria-hidden />
            <Tx en="{n} min read" vars={{ n: post.readTimeMinutes }} />
          </span>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <Eye size={13} aria-hidden />
            {post.viewCount === 1 ? <Tx en="1 view" /> : <Tx en="{n} views" vars={{ n: post.viewCount }} />}
          </span>
        </p>
      </PageHeader>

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
              <Tx en="Inspired? Write your story →" />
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
