import { describe, expect, it } from "vitest";
import { passwordResetEmail, verifyEmailEmail, withVerifiedCallback } from "@/lib/email/templates";

const RESET_URL = "https://wortschicht.example/api/auth/reset-password/abc123?callbackURL=%2Freset-password";

describe("passwordResetEmail", () => {
  it("puts the link in both the text and HTML bodies", () => {
    const email = passwordResetEmail({ name: "Priya", url: RESET_URL });
    expect(email.subject).toMatch(/Reset your WortSchicht password/);
    expect(email.text).toContain(RESET_URL);
    expect(email.text).toContain("Hi Priya,");
    expect(email.html).toContain("abc123");
  });

  it("escapes a display name so it can't inject HTML", () => {
    const email = passwordResetEmail({ name: '<img src=x onerror="alert(1)">', url: RESET_URL });
    expect(email.html).not.toContain("<img");
    expect(email.html).toContain("&lt;img");
  });

  it("refuses non-http links", () => {
    expect(() => passwordResetEmail({ name: "A", url: "javascript:alert(1)" })).toThrow();
  });

  it("greets without a name when it is blank", () => {
    expect(passwordResetEmail({ name: "  ", url: RESET_URL }).text.startsWith("Hi,")).toBe(true);
  });
});

describe("verification link", () => {
  it("lands on the account page when sign-up gave no callback", () => {
    const url = withVerifiedCallback("https://x.example/api/auth/verify-email?token=t&callbackURL=%2F");
    expect(new URL(url).searchParams.get("callbackURL")).toBe("/account?verified=1");
    expect(new URL(url).searchParams.get("token")).toBe("t");
  });

  it("keeps an explicit callback", () => {
    const url = withVerifiedCallback("https://x.example/api/auth/verify-email?token=t&callbackURL=%2Fblog%2Fwrite");
    expect(new URL(url).searchParams.get("callbackURL")).toBe("/blog/write");
  });

  it("renders a confirm email", () => {
    expect(verifyEmailEmail({ name: "Ali", url: "https://x.example/v?token=t" }).subject).toMatch(/Confirm your email/);
  });
});
