import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { upvotePublishedPost } from "@/db/queries/blog";
import { apiError, invalidBody, serverError } from "@/lib/api/responses";
import {
  issueVoterToken,
  VOTER_COOKIE,
  verifyVoterToken,
  voterHash,
} from "@/lib/blog/voter-token";
import { blogUpvoteSchema } from "@/lib/blog/validation";
import { serverEnv } from "@/lib/env";
import { clientIp, hashIp } from "@/lib/security/client-ip";
import { RATE_LIMITS, rateLimit, tooManyRequests } from "@/lib/security/rate-limit";
import { readJsonBody } from "@/lib/security/request";

const ONE_YEAR = 60 * 60 * 24 * 365;

export async function POST(request: Request) {
  const limited = await rateLimit(`blog-upvote:${hashIp(clientIp(request.headers))}`, RATE_LIMITS.blogUpvote);
  if (!limited.ok) return tooManyRequests(limited);

  const body = await readJsonBody(request, 1024);
  if (!body.ok) return invalidBody(body.status);

  const parsed = blogUpvoteSchema.safeParse(body.data);
  if (!parsed.success) return apiError("Invalid upvote request.", 400);

  const { VOTER_TOKEN_SECRET: secret, NODE_ENV } = serverEnv();
  const jar = await cookies();
  let token = jar.get(VOTER_COOKIE)?.value;
  let voterId = verifyVoterToken(token, secret);
  if (!voterId) {
    token = issueVoterToken(secret);
    voterId = verifyVoterToken(token, secret);
  }
  if (!token || !voterId) return serverError("api/blog/upvote", "voter token issue failed");

  try {
    const upvotes = await upvotePublishedPost(parsed.data.postId, voterHash(voterId, secret));
    if (upvotes === null) return apiError("Post not found.", 404);

    jar.set(VOTER_COOKIE, token, {
      httpOnly: true,
      secure: NODE_ENV === "production",
      sameSite: "lax",
      path: "/api/blog",
      maxAge: ONE_YEAR,
    });
    return NextResponse.json({ upvotes });
  } catch (error) {
    return serverError("api/blog/upvote", error);
  }
}
