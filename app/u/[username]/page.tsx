import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { BookOpen, CalendarDays, Newspaper } from "lucide-react";
import { getPublicProfile, safeDecode } from "@/lib/public/profiles";
import { t } from "@/lib/design/tokens";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { BASE_OPEN_GRAPH, DEFAULT_OG_IMAGES } from "@/lib/public/seo";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { PageHeader, ReadingChip } from "@/components/public/page-header";
import { BlogCard } from "@/components/blog/blog-card";
import { ProfileActivity } from "@/components/daily/profile-activity";
import { ProfileOwnerActions } from "@/components/public/profile-owner-actions";
import { ProfName, Tx } from "@/components/site/tx";
import { MemberSince } from "@/components/public/member-since";

// Profiles render on first visit and are cached; profile edits revalidate them.
export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://deutschpro.dev";
const memberSince = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" });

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
    <div className="landing-base flex min-h-dvh flex-col antialiased" style={{ background: t.paper }}>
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
              className="flex h-16 w-16 items-center justify-center rounded-full border text-xl font-bold sm:h-20 sm:w-20 sm:text-2xl"
              style={{ background: t.paperRaised, borderColor: t.hairline, color: t.ink }}
            >
              {initials}
            </div>
          }
        >
          {profile.profession ? (
            <Link
              href={`/vocabulary/${profile.profession.slug}`}
              className="inline-flex min-h-11 max-w-full items-center rounded-full border border-[#D6DDFB] bg-[#EFF2FE] px-4 text-[14px] font-semibold text-[#2546E8] [touch-action:manipulation] active:bg-[#E3E8FD]"
            >
              <span className="truncate">
                <ProfName slug={profile.profession.slug} en={profile.profession.name} />
              </span>
            </Link>
          ) : null}
          <ReadingChip>
            <CalendarDays size={13} aria-hidden />{" "}
            <MemberSince iso={new Date(profile.memberSince).toISOString()} en={memberSince.format(new Date(profile.memberSince))} />
          </ReadingChip>
          <ReadingChip>
            <BookOpen size={13} aria-hidden />{" "}
            {profile.publishedCount === 1 ? <Tx en="1 story" /> : <Tx en="{n} stories" vars={{ n: profile.publishedCount }} />}
          </ReadingChip>
          <ProfileOwnerActions username={profile.username} />
        </PageHeader>

        <ProfileActivity username={profile.username} publicActivity={profile.activity} />

        <section aria-labelledby="stories-title" className="px-5 pt-8 pb-10 sm:px-8 sm:py-14">
          <div className="mx-auto max-w-5xl">
            <h2
              id="stories-title"
              className="mb-4 text-[19px] font-bold sm:mb-6 sm:text-xl"
              style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
            >
              <Tx en="Stories" />
            </h2>
            {profile.posts.length === 0 ? (
              <div className="rounded-2xl border border-[#EAEAE5] bg-white px-5 py-8 text-center">
                <Newspaper size={24} className="mx-auto text-[#8A8A84]" aria-hidden />
                <p className="mt-3 text-[16px] font-semibold text-[#191919]">
                  <Tx en="No stories yet" />
                </p>
                <p className="mt-1 text-[15px] text-[#686863]">
                  <Tx en="{name} hasn't published a story yet." vars={{ name: profile.name }} />
                </p>
                <Link href="/blog" className="lp-btn lp-btn--secondary lp-btn--sm mt-5">
                  <Tx en="Read stories from other workers" />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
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
