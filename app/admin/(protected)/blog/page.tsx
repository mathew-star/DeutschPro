import type { Metadata } from "next";
import { BlogModerationManager } from "@/components/admin/blog-moderation-manager";

export const metadata: Metadata = {
  title: "Blog Moderation | DeutschPro Admin",
};

export default function AdminBlogPage() {
  return <BlogModerationManager />;
}
