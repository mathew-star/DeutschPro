import { beforeEach, describe, expect, it, vi } from "vitest";
import * as q from "@/db/queries/admin";
import {
  AdminServiceError,
  approveBlogPost,
  featureBlogPost,
  rejectBlogPost,
} from "@/lib/admin/services/admin-service";

vi.mock("@/db", () => ({ db: {} }));
vi.mock("@/db/queries/admin", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/db/queries/admin")>()),
  moderateBlogPostRow: vi.fn(),
  featureBlogPostRow: vi.fn(),
  findAdminBlogPost: vi.fn(),
}));

const seen = new Date("2026-12-01T10:00:00.123Z");
const row = {
  id: "8f0d2c1e-0000-4000-8000-000000000001",
  userId: "u1",
  title: "Mein erster Monat",
  slug: "mein-erster-monat",
  bodyMarkdown: "Text",
  professionTag: null,
  levelTag: null,
  status: "approved" as const,
  upvotes: 0,
  rejectionReason: null,
  createdAt: seen,
  publishedAt: seen,
  updatedAt: seen,
  authorName: "Ana",
};

describe("blog moderation is tied to the reviewed version", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(q.findAdminBlogPost).mockResolvedValue(row);
  });

  it("passes the reviewed version to the write", async () => {
    vi.mocked(q.moderateBlogPostRow).mockResolvedValue(true);
    await approveBlogPost(row.id, seen);
    expect(q.moderateBlogPostRow).toHaveBeenCalledWith(row.id, seen, expect.objectContaining({ status: "approved" }));
  });

  it("refuses approve, reject and feature when the author changed the post after review", async () => {
    vi.mocked(q.moderateBlogPostRow).mockResolvedValue(false);
    vi.mocked(q.featureBlogPostRow).mockResolvedValue(false);
    await expect(approveBlogPost(row.id, seen)).rejects.toThrow(/changed after you opened it/);
    await expect(rejectBlogPost(row.id, seen, "spam")).rejects.toThrow(/changed after you opened it/);
    await expect(featureBlogPost(row.id, seen)).rejects.toThrow(/changed after you opened it/);
  });

  it("still reports a deleted post as not found", async () => {
    vi.mocked(q.moderateBlogPostRow).mockResolvedValue(false);
    // findAdminBlogPost returns null for a missing row; drizzle's inferred type omits it.
    vi.mocked(q.findAdminBlogPost).mockResolvedValue(null as never);
    const error = await approveBlogPost(row.id, seen).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(AdminServiceError);
    expect((error as Error).message).toMatch(/not found/);
  });
});
