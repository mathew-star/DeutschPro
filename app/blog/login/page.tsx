import { Suspense } from "react";
import Link from "next/link";
import { BlogAuthForm } from "@/components/blog/blog-auth-form";
import { t } from "@/lib/design/tokens";

export const metadata = {
  title: "Sign in | DeutschPro Blog",
};

export default function BlogLoginPage() {
  return (
    <main className="flex-1 px-5 sm:px-8 py-16">
      <div className="mx-auto max-w-md">
        <p className="font-mono-tag mb-3 text-[11px] uppercase" style={{ color: t.signal }}>
          Author access
        </p>
        <h1
          className="mb-2 text-2xl font-bold"
          style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
        >
          Sign in to write
        </h1>
        <p className="mb-8 text-[14px]" style={{ color: t.graphite }}>
          Reading is free. You only need an account to submit stories and comment.
        </p>

        <div className="p-6" style={{ background: t.paperRaised, border: `1px solid ${t.line}` }}>
          <Suspense fallback={<div className="h-40 animate-pulse" style={{ background: t.line }} />}>
            <BlogAuthForm mode="login" />
          </Suspense>
        </div>

        <p className="mt-6 text-center text-[13px]" style={{ color: t.graphite }}>
          <Link href="/blog" style={{ color: t.signal }}>
            ← Back to stories
          </Link>
        </p>
      </div>
    </main>
  );
}
