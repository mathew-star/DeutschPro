import type { Metadata } from "next";
import { BlogModerationManager } from "@/components/admin/blog-moderation-manager";

export const metadata: Metadata = {
  title: "Blog Moderation | WortSchicht Admin",
};

export default function AdminBlogPage() {
  return <BlogModerationManager />;
}
