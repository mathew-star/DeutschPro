import { redirect } from "next/navigation";
import Link from "next/link";
import { BlogEditor } from "@/components/blog/blog-editor";
import { getCurrentUser } from "@/lib/auth/session";
import { getActiveProfessions } from "@/lib/public/content";
import { getUserBlogPosts } from "@/lib/public/blog";
import { t } from "@/lib/design/tokens";

export const metadata = {
  title: "Write your story | WortSchicht Blog",
};

export default async function BlogWritePage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/blog/write");
  }

  const { edit } = await searchParams;
  const [professions, myPosts] = await Promise.all([
    getActiveProfessions(),
    getUserBlogPosts(user.id),
  ]);

  const editing = edit ? myPosts.find((p) => p.id === edit && p.status === "pending") : null;
  if (edit && !editing) {
    redirect("/blog/my-posts");
  }

  return (
    <main className="flex-1 px-5 sm:px-8 py-14">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono-tag mb-3 text-[11px] uppercase" style={{ color: t.signal }}>
          {editing ? "Edit draft" : "Submit a story"}
        </p>
        <h1
          className="mb-3 text-3xl font-bold"
          style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
        >
          {editing ? "Revise your story" : "Share your German journey"}
        </h1>
        <p className="mb-3 max-w-2xl text-[14px] leading-relaxed" style={{ color: t.graphite }}>
          Write about what actually helped you — first week on the job, exam prep,
          vocabulary that stuck, mistakes you made. Markdown formatting is supported.
        </p>
        <p className="mb-8 text-[13px]" style={{ color: t.graphite }}>
          Publishing as <strong style={{ color: t.ink }}>{user.name}</strong>
          {user.username ? <> (@{user.username})</> : null} ·{" "}
          <Link href="/account" style={{ color: t.signal }}>
            Edit profile
          </Link>
        </p>

        <BlogEditor
          professions={professions.map((p) => ({ nameEn: p.nameEn }))}
          postId={editing?.id}
          initial={
            editing
              ? {
                  title: editing.title,
                  bodyMarkdown: editing.bodyMarkdown,
                  professionTag: editing.professionTag,
                  levelTag: editing.levelTag,
                }
              : undefined
          }
        />

        <p className="mt-8 text-[13px]" style={{ color: t.graphite }}>
          <Link href="/blog/my-posts" style={{ color: t.signal }}>
            ← Back to my posts
          </Link>
        </p>
      </div>
    </main>
  );
}
