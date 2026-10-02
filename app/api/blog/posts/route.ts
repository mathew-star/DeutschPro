import { NextResponse } from "next/server";
import { insertPendingPost, slugTaken } from "@/db/queries/blog";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import { getCurrentUser } from "@/lib/auth/session";
import { ensureUniqueBlogSlug } from "@/lib/blog/slug";
import { blogSubmitSchema } from "@/lib/blog/validation";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return apiError("Sign in to submit a story.", 401);

  const limited = await rateLimit(`blog-create:${user.id}`, RATE_LIMITS.blogCreate);
  if (!limited.ok) return tooManyRequests(limited);

  const body = await readJsonBody(request);
  if (!body.ok) return invalidBody(body.status);

  const parsed = blogSubmitSchema.safeParse(body.data);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  const { title, bodyMarkdown, professionTag, levelTag } = parsed.data;

  try {
    const slug = await ensureUniqueBlogSlug((candidate) => slugTaken(candidate), title);
    const post = await insertPendingPost({
      userId: user.id,
      title: title.trim(),
      slug,
      bodyMarkdown: bodyMarkdown.trim(),
      professionTag: professionTag?.trim() || null,
      levelTag: levelTag || null,
    });
    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    return serverError("api/blog/posts", error);
  }
}
