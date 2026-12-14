import { describe, expect, it } from "vitest";
import { ADMIN_ROLES } from "@/lib/types/roles";
import { lastOAuthError, OAUTH_PASSWORD_ONLY, oauthErrorMessage, refusesOAuth } from "@/lib/auth/oauth";

describe("refusesOAuth", () => {
  it("refuses Google sign-in for every admin role", () => {
    for (const role of ADMIN_ROLES) {
      expect(refusesOAuth(role)).toBe(true);
    }
  });

  it("allows ordinary users and brand-new accounts", () => {
    expect(refusesOAuth("user")).toBe(false);
    expect(refusesOAuth(null)).toBe(false);
  });
});

describe("lastOAuthError", () => {
  it("reads the code Better Auth appends after our own marker", () => {
    const params = new URLSearchParams("error=oauth&next=%2Faccount&error=account_not_linked");
    expect(lastOAuthError(params)).toBe("account_not_linked");
  });

  it("returns null when there is no error", () => {
    expect(lastOAuthError(new URLSearchParams("next=%2Faccount"))).toBeNull();
  });
});

describe("oauthErrorMessage", () => {
  it("tells password users to use their password", () => {
    expect(oauthErrorMessage("account_not_linked")).toMatch(/email and password/);
    expect(oauthErrorMessage(OAUTH_PASSWORD_ONLY)).toMatch(/email and password/);
  });

  it("falls back to a generic message for unknown codes", () => {
    expect(oauthErrorMessage("oauth")).toBe("Google sign-in didn't work. Try again.");
  });
});
