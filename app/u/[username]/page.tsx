import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { BookOpen, CalendarDays } from "lucide-react";
import { getPublicProfile, safeDecode } from "@/lib/public/profiles";
import { t } from "@/lib/design/tokens";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { BASE_OPEN_GRAPH, DEFAULT_OG_IMAGES } from "@/lib/public/seo";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { PageHeader, ReadingChip } from "@/components/public/page-header";
import { BlogCard } from "@/components/blog/blog-card";
import { ProfileActivity } from "@/components/daily/profile-activity";

// Profiles render on first visit and are cached; profile edits revalidate them.
export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://deutschpro.dev";
const memberSince = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });

type Props = { params: Promise<{ username: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const profile = await getPublicProfile(username);
  if (!profile) return { title: "Profile not found" };

  const title = `${profile.name} (@${profile.username})`;
  const description =
    profile.bio ||
    `${profile.name}${profile.profession ? `, ${profile.profession.name},` : ""} shares their experience learning German for work on WortSchicht.`;
  return {
    title,
    description,
    alternates: { canonical: `/u/${profile.username}` },
    openGraph: { ...BASE_OPEN_GRAPH, images: DEFAULT_OG_IMAGES, title, description, type: "profile", url: `${SITE_URL}/u/${profile.username}` },
    // A profile with no published stories is thin content.
    ...(profile.publishedCount === 0 && { robots: { index: false, follow: true } }),
  };
}

export default async function PublicProfilePage({ params }: Props) {
  const { username } = await params;
  const profile = await getPublicProfile(username);
  if (!profile) notFound();
  // One canonical URL per person (/u/Merin → /u/merin).
  if (safeDecode(username) !== profile.username) permanentRedirect(`/u/${profile.username}`);

  const initials = profile.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      alternateName: `@${profile.username}`,
      url: `${SITE_URL}/u/${profile.username}`,
      ...(profile.bio && { description: profile.bio }),
      ...(profile.profession && { jobTitle: profile.profession.name }),
    },
  };

  return (
    <div className="landing-base flex min-h-screen flex-col antialiased" style={{ background: t.paper }}>
      <PublicHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />

      <main className="flex-1">
        <PageHeader
          eyebrow={`@${profile.username}`}
          title={profile.name}
          description={profile.bio ? <p className="whitespace-pre-line">{profile.bio}</p> : undefined}
          media={
            <div
              aria-hidden
              className="flex h-14 w-14 items-center justify-center rounded-full border text-lg font-bold sm:h-18 sm:w-18 sm:text-2xl"
              style={{ background: t.paperRaised, borderColor: t.hairline, color: t.ink }}
            >
              {initials}
            </div>
          }
        >
          {profile.profession ? (
            <Link href={`/vocabulary/${profile.profession.slug}`} className="lp-btn lp-btn--secondary lp-btn--sm">
              {profile.profession.name}
            </Link>
          ) : null}
          <ReadingChip>
            <CalendarDays size={13} aria-hidden /> Member since {memberSince.format(new Date(profile.memberSince))}
          </ReadingChip>
          <ReadingChip>
            <BookOpen size={13} aria-hidden /> {profile.publishedCount} {profile.publishedCount === 1 ? "story" : "stories"}
          </ReadingChip>
        </PageHeader>

        <ProfileActivity username={profile.username} publicActivity={profile.activity} />

        <section className="px-5 sm:px-8 py-14">
          <div className="mx-auto max-w-5xl">
            <h2
              className="mb-6 text-xl font-bold"
              style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
            >
              Stories
            </h2>
            {profile.posts.length === 0 ? (
              <div className="py-16 text-center" style={{ border: `1px dashed ${t.line}` }}>
                <p className="text-[14px]" style={{ color: t.graphite }}>
                  {profile.name} hasn&apos;t published a story yet.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {profile.posts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
