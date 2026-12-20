import Link from "next/link";
import { redirect } from "next/navigation";
import { MyPostsList } from "@/components/blog/my-posts-list";
import { getCurrentUser } from "@/lib/auth/session";
import { getUserBlogPosts } from "@/lib/public/blog";
import { PenLine } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { PageHeader } from "@/components/public/page-header";
import { Tx, TxNodes } from "@/components/site/tx";

export const metadata = {
  title: "My posts",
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
    <main className="flex-1">
      <PageHeader
        back={{ href: "/blog", label: <Tx en="All stories" /> }}
        eyebrow={<Tx en="Your stories" />}
        title={<Tx en="My posts" />}
        description={
          <p>
            <TxNodes en="Signed in as {name}" nodes={{ name: <strong style={{ color: t.ink }}>{user.name}</strong> }} />
            {user.username ? (
              <>
                {" "}
                ·{" "}
                <Link href={`/u/${user.username}`} className="font-medium underline underline-offset-4" style={{ color: t.signal }}>
                  @{user.username}
                </Link>
              </>
            ) : null}{" "}
            ·{" "}
            <Link href="/account" className="font-medium underline underline-offset-4" style={{ color: t.signal }}>
              <Tx en="Edit profile" />
            </Link>
          </p>
        }
      >
        <Link href="/blog/write" className="lp-btn lp-btn--primary lp-btn--sm">
          <PenLine size={15} aria-hidden /> <Tx en="New story" />
        </Link>
      </PageHeader>

      <div className="px-5 py-8 sm:px-8 sm:py-12">
        <div className="mx-auto max-w-5xl">
          {submitted ? (
            <div
              className="mb-6 px-4 py-3 text-[13px]"
              style={{ background: `${t.moss}15`, border: `1px solid ${t.moss}44`, color: t.ink }}
            >
              <Tx en="Story submitted for review. We'll publish it once approved." />
            </div>
          ) : null}

          <MyPostsList posts={posts} />
        </div>
      </div>
    </main>
  );
}
