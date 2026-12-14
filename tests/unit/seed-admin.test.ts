import { describe, expect, it } from "vitest";
import { planExistingAccount } from "@/scripts/seed-admin";

describe("planExistingAccount", () => {
  it("creates the admin when the email is free", () => {
    expect(planExistingAccount(null)).toBe("create");
  });

  it("refuses to promote an account someone else registered, unless told to", () => {
    expect(planExistingAccount("user")).toBe("refuse");
    expect(planExistingAccount("user", true)).toBe("promote");
  });

  it("resets an existing admin", () => {
    expect(planExistingAccount("super_admin")).toBe("reset-admin");
  });
});
