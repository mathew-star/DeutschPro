import { NextResponse } from "next/server";
import { incrementPublishedPostViews } from "@/db/queries/blog";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import { blogViewSchema } from "@/lib/blog/validation";
import { clientIp, hashIp } from "@/lib/security/client-ip";
import { RATE_LIMITS, rateLimit } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

export async function POST(request: Request) {
  const body = await readJsonBody(request, 1024);
  if (!body.ok) return invalidBody(body.status);

  const parsed = blogViewSchema.safeParse(body.data);
  if (!parsed.success) return apiError("Invalid request.", 400);

  // One counted view per visitor per post per window; extra hits are accepted
  // silently so the fire-and-forget tracker never surfaces errors.
  const ipKey = hashIp(clientIp(request.headers));
  const limited = await rateLimit(`blog-view:${ipKey}:${parsed.data.postId}`, RATE_LIMITS.blogView);
  if (!limited.ok) return new NextResponse(null, { status: 204 });

  try {
    const viewCount = await incrementPublishedPostViews(parsed.data.postId);
    if (viewCount === null) return apiError("Post not found.", 404);
    return NextResponse.json({ viewCount });
  } catch (error) {
    return serverError("api/blog/view", error);
  }
}
