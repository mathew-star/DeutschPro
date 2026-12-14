import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextResponse } from "next/server";
import { rateLimit } from "@/lib/security/rate-limit";
import { POST as upvote } from "@/app/api/blog/upvote/route";
import { adminSignIn } from "@/app/admin/login/actions";

vi.mock("@/lib/security/client-ip", () => ({
  clientIp: () => "203.0.113.7",
  hashIp: (ip: string) => `hashed(${ip.length})`,
}));
vi.mock("@/lib/security/rate-limit", () => ({
  RATE_LIMITS: {
    blogUpvote: { limit: 30, windowSec: 3600 },
    adminSignIn: { limit: 5, windowSec: 900 },
  },
  rateLimit: vi.fn(),
  tooManyRequests: () => NextResponse.json({ error: "Too many requests." }, { status: 429 }),
}));
vi.mock("next/headers", () => ({
  headers: async () => new Headers(),
  cookies: async () => ({ get: () => undefined, set: () => undefined }),
}));
vi.mock("@/db/queries/blog", () => ({ upvotePublishedPost: vi.fn() }));
vi.mock("@/db/queries/users", () => ({ findRoleByEmail: vi.fn() }));
vi.mock("@/lib/auth", () => ({ auth: { api: { signInEmail: vi.fn() } } }));
vi.mock("@/lib/auth/password", () => ({ hash: vi.fn() }));
vi.mock("@/lib/env", () => ({ serverEnv: () => ({ VOTER_TOKEN_SECRET: "x".repeat(32), NODE_ENV: "test" }) }));

const limited = { ok: false, remaining: 0, resetAt: new Date(), retryAfterSec: 60 };

describe("rate-limit keys store only hashed IPs", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(rateLimit).mockResolvedValue(limited);
  });

  it("hashes the IP for blog upvotes", async () => {
    const response = await upvote(new Request("https://deutschpro.test/api/blog/upvote", { method: "POST", body: "{}" }));
    expect(response.status).toBe(429);
    const key = vi.mocked(rateLimit).mock.calls[0]?.[0];
    expect(key).toBe("blog-upvote:hashed(11)");
  });

  it("hashes the IP for admin sign-in attempts", async () => {
    await adminSignIn({ email: "admin@example.com", password: "pw" });
    const key = vi.mocked(rateLimit).mock.calls[0]?.[0];
    expect(key).toBe("admin-signin:hashed(11)");
  });
});
