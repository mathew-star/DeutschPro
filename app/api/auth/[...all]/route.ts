import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";
import { guardAuthPost } from "@/lib/auth/request-guard";

const handler = toNextJsHandler(auth);

export const GET = handler.GET;

export async function POST(request: Request) {
  const guarded = await guardAuthPost(request);
  return guarded.ok ? handler.POST(guarded.request) : guarded.response;
}
