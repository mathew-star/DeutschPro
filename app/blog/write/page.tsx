import { redirect } from "next/navigation";
import Link from "next/link";
import { BlogEditor } from "@/components/blog/blog-editor";
import { getCurrentUser } from "@/lib/auth/session";
import { getActiveProfessions } from "@/lib/public/content";
import { getUserBlogPosts } from "@/lib/public/blog";
import { t } from "@/lib/design/tokens";
import { PageHeader } from "@/components/public/page-header";

export const metadata = {
  title: "Write your story",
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
    <main className="flex-1">
      <PageHeader
        back={{ href: "/blog/my-posts", label: "My posts" }}
        eyebrow={editing ? "Edit draft" : "Write a story"}
        title={editing ? "Revise your story" : "Share your German journey"}
        description={
          <>
            <p>
              Write about what actually helped you: your first week on the job, exam prep,
              words that stuck, mistakes you made. Markdown formatting is supported.
            </p>
            <p className="mt-2 text-[15px]">
              Publishing as <strong style={{ color: t.ink }}>{user.name}</strong>
              {user.username ? <> (@{user.username})</> : null} ·{" "}
              <Link href="/account" className="font-medium underline underline-offset-4" style={{ color: t.signal }}>
                Edit profile
              </Link>
            </p>
          </>
        }
      />

      <div className="px-5 py-8 sm:px-8 sm:py-12">
        <div className="mx-auto max-w-5xl">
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
        </div>
      </div>
    </main>
  );
}
