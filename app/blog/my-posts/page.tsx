import Link from "next/link";
import { redirect } from "next/navigation";
import { MyPostsList } from "@/components/blog/my-posts-list";
import { getCurrentUser } from "@/lib/auth/session";
import { getUserBlogPosts } from "@/lib/public/blog";
import { t } from "@/lib/design/tokens";

export const metadata = {
  title: "My posts | WortSchicht Blog",
};

export default async function MyPostsPage({
  searchParams,
}: {
  searchParams: Promise<{ submitted?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/blog/my-posts");

  const posts = await getUserBlogPosts(user.id);
  const { submitted } = await searchParams;

  return (
    <main className="flex-1 px-5 sm:px-8 py-14">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-tag mb-2 text-[11px] uppercase" style={{ color: t.signal }}>
              Author desk
            </p>
            <h1
              className="text-3xl font-bold"
              style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
            >
              My posts
            </h1>
            <p className="mt-2 text-[14px]" style={{ color: t.graphite }}>
              Signed in as <strong>{user.name}</strong>
              {user.username ? (
                <>
                  {" "}
                  ·{" "}
                  <Link href={`/u/${user.username}`} style={{ color: t.signal }}>
                    @{user.username}
                  </Link>
                </>
              ) : null}{" "}
              ·{" "}
              <Link href="/account" style={{ color: t.signal }}>
                Edit profile
              </Link>
            </p>
          </div>
          <Link
            href="/blog/write"
            className="inline-flex px-5 py-2.5 text-[13px] font-semibold"
            style={{ background: t.signal, color: t.prose }}
          >
            New story
          </Link>
        </div>

        {submitted ? (
          <div
            className="mb-6 px-4 py-3 text-[13px]"
            style={{ background: `${t.moss}15`, border: `1px solid ${t.moss}44`, color: t.ink }}
          >
            Story submitted for review. We&apos;ll publish it once approved.
          </div>
        ) : null}

        <MyPostsList posts={posts} />
      </div>
    </main>
  );
}
