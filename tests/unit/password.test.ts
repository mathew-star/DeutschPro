import bcrypt from "bcryptjs";
import { describe, expect, it } from "vitest";
import { hash, verify } from "@/lib/auth/password";

describe("password verify (bcrypt + scrypt compatibility)", () => {
  it("accepts bcrypt hashes migrated from Supabase Auth", async () => {
    const legacy = await bcrypt.hash("correct horse battery", 10);
    await expect(verify({ hash: legacy, password: "correct horse battery" })).resolves.toBe(true);
    await expect(verify({ hash: legacy, password: "wrong" })).resolves.toBe(false);
  });

  it("hashes new passwords with scrypt and verifies them", async () => {
    const fresh = await hash("a brand new password");
    expect(fresh.startsWith("$2")).toBe(false);
    await expect(verify({ hash: fresh, password: "a brand new password" })).resolves.toBe(true);
    await expect(verify({ hash: fresh, password: "nope" })).resolves.toBe(false);
  });
});
