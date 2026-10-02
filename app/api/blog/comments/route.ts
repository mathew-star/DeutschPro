import { NextResponse } from "next/server";
import { insertCommentOnPublishedPost } from "@/db/queries/blog";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import { getCurrentUser } from "@/lib/auth/session";
import { blogCommentSchema } from "@/lib/blog/validation";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return apiError("Sign in to comment.", 401);

  const limited = await rateLimit(`blog-comment:${user.id}`, RATE_LIMITS.blogComment);
  if (!limited.ok) return tooManyRequests(limited);

  const body = await readJsonBody(request, 16 * 1024);
  if (!body.ok) return invalidBody(body.status);

  const parsed = blogCommentSchema.safeParse(body.data);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  try {
    const row = await insertCommentOnPublishedPost(
      parsed.data.postId,
      user.id,
      parsed.data.body.trim()
    );
    if (!row) return apiError("Post not found.", 404);
    return NextResponse.json(
      { comment: { id: row.id, created_at: new Date(row.created_at).toISOString() } },
      { status: 201 }
    );
  } catch (error) {
    return serverError("api/blog/comments", error);
  }
}
