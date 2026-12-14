import { beforeEach, describe, expect, it, vi } from "vitest";
import { findRoleByEmail } from "@/db/queries/users";
import { hash } from "@/lib/auth/password";
import { AUTH_MAX_BODY_BYTES, guardAuthPost } from "@/lib/auth/request-guard";
import { authRateLimitKey } from "@/lib/auth/rate-limit-storage";

vi.mock("@/db/queries/users", () => ({ findRoleByEmail: vi.fn() }));
vi.mock("@/lib/auth/password", () => ({ hash: vi.fn() }));
vi.mock("@/lib/security/rate-limit", () => ({ rateLimit: vi.fn() }));
vi.mock("@/lib/env", () => ({ serverEnv: () => ({ IP_HASH_SALT: "test-salt-test-salt" }) }));

function post(path: string, body: string): Request {
  return new Request(`https://deutschpro.test/api/auth${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
  });
}

describe("guardAuthPost", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(hash).mockResolvedValue("decoy");
  });

  it("refuses admin accounts on the public email sign-in like a wrong password", async () => {
    vi.mocked(findRoleByEmail).mockResolvedValue("super_admin");
    const result = await guardAuthPost(post("/sign-in/email", '{"email":" Admin@Example.com ","password":"guess"}'));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.response.status).toBe(401);
    expect(await result.response.json()).toEqual({
      code: "INVALID_EMAIL_OR_PASSWORD",
      message: "Invalid email or password",
    });
    expect(findRoleByEmail).toHaveBeenCalledWith("admin@example.com");
    // Spends the time of a password check on every refusal, not just the first.
    await guardAuthPost(post("/sign-in/email", '{"email":"admin@example.com","password":"guess"}'));
    expect(hash).toHaveBeenCalledTimes(2);
  });

  it("passes regular users through with the body intact", async () => {
    vi.mocked(findRoleByEmail).mockResolvedValue("user");
    const body = '{"email":"user@example.com","password":"pw"}';
    const result = await guardAuthPost(post("/sign-in/email", body));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(await result.request.text()).toBe(body);
    expect(result.request.url).toBe("https://deutschpro.test/api/auth/sign-in/email");
  });

  it("does not look up roles on other auth endpoints", async () => {
    const result = await guardAuthPost(post("/sign-up/email", '{"email":"admin@example.com"}'));
    expect(result.ok).toBe(true);
    expect(findRoleByEmail).not.toHaveBeenCalled();
  });

  it("rejects oversized bodies before Better Auth parses them", async () => {
    const big = JSON.stringify({ scopes: Array.from({ length: AUTH_MAX_BODY_BYTES }, () => 1) });
    const result = await guardAuthPost(post("/sign-in/social", big));
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.response.status).toBe(413);
  });
});

describe("authRateLimitKey", () => {
  it("never stores the raw client IP", () => {
    const key = authRateLimitKey("203.0.113.7|/sign-in/email", "test-salt-test-salt");
    expect(key).not.toContain("203.0.113.7");
    expect(key).toBe(authRateLimitKey("203.0.113.7|/sign-in/email", "test-salt-test-salt"));
    expect(key).not.toBe(authRateLimitKey("203.0.113.8|/sign-in/email", "test-salt-test-salt"));
  });
});
