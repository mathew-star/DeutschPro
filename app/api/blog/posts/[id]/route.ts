import { NextResponse } from "next/server";
import { z } from "zod";
import { slugTaken, updateOwnPendingPost } from "@/db/queries/blog";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import { getCurrentUser } from "@/lib/auth/session";
import { ensureUniqueBlogSlug } from "@/lib/blog/slug";
import { blogUpdateSchema } from "@/lib/blog/validation";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  if (!z.uuid().safeParse(id).success) return apiError("Post not found.", 404);

  const user = await getCurrentUser();
  if (!user) return apiError("Unauthorized", 401);

  const limited = await rateLimit(`blog-update:${user.id}`, RATE_LIMITS.blogUpdate);
  if (!limited.ok) return tooManyRequests(limited);

  const body = await readJsonBody(request);
  if (!body.ok) return invalidBody(body.status);

  const parsed = blogUpdateSchema.safeParse(body.data);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  const { title, bodyMarkdown, professionTag, levelTag } = parsed.data;
  const patch: Parameters<typeof updateOwnPendingPost>[2] = {};
  if (title !== undefined) patch.title = title.trim();
  if (bodyMarkdown !== undefined) patch.bodyMarkdown = bodyMarkdown.trim();
  if (professionTag !== undefined) patch.professionTag = professionTag.trim() || null;
  if (levelTag !== undefined) patch.levelTag = levelTag || null;

  try {
    if (title) {
      patch.slug = await ensureUniqueBlogSlug((candidate) => slugTaken(candidate, id), title);
    }
    // Ownership + pending status are part of the UPDATE's WHERE clause.
    const post = await updateOwnPendingPost(id, user.id, patch);
    if (!post) return apiError("Post not found or no longer editable.", 404);
    return NextResponse.json({ post });
  } catch (error) {
    return serverError("api/blog/posts/[id]", error);
  }
}
