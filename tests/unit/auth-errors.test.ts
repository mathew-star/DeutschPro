import { describe, expect, it } from "vitest";
import { placeAuthError } from "@/lib/auth/auth-errors";

describe("placeAuthError", () => {
  it("puts the server's field validation on the right field", () => {
    expect(
      placeAuthError(
        { status: 400, code: "VALIDATION_ERROR", message: "[body.email] Invalid email address" },
        "signup",
      ),
    ).toEqual({ field: "email", message: expect.stringContaining("valid email") });
    expect(
      placeAuthError({ status: 400, code: "VALIDATION_ERROR", message: "[body.password] Too short" }, "signup").field,
    ).toBe("password");
  });

  it("keeps a validation error on the form when the field is unknown", () => {
    const placed = placeAuthError({ status: 400, code: "VALIDATION_ERROR", message: "[body.foo] bad" }, "signup");
    expect(placed.field).toBeUndefined();
    expect(placed.message).toMatch(/aren't valid/);
  });

  it("maps Better Auth's email and password codes to fields", () => {
    expect(placeAuthError({ status: 400, code: "INVALID_EMAIL" }, "signup").field).toBe("email");
    expect(placeAuthError({ status: 400, code: "INVALID_PASSWORD" }, "signup").field).toBe("password");
    expect(placeAuthError({ status: 422, code: "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL" }, "signup").field).toBe(
      "email",
    );
    expect(
      placeAuthError({ status: 400, code: "USERNAME_TAKEN", message: "That username is already taken" }, "signup"),
    ).toEqual({
      field: "username",
      message: "That username is already taken",
    });
  });

  it("explains the hourly sign-up limit", () => {
    expect(placeAuthError({ status: 429 }, "signup").message).toMatch(/up to an hour/);
    expect(placeAuthError({ status: 429 }, "login").message).toMatch(/a minute/);
  });

  it("tells the visitor when the problem is on our side, with a reference", () => {
    const failed = placeAuthError({ status: 422, code: "FAILED_TO_CREATE_USER" }, "signup").message;
    expect(failed).toMatch(/on our side/);
    expect(failed).toContain("FAILED_TO_CREATE_USER");
    expect(placeAuthError({ status: 500 }, "signup").message).toContain("(ref: 500)");
  });

  it("asks for a reload on origin problems", () => {
    expect(placeAuthError({ status: 403, code: "INVALID_ORIGIN" }, "signup").message).toMatch(/Reload/);
  });

  it("keeps a reference on anything unexpected", () => {
    expect(placeAuthError({ status: 400, code: "SOMETHING_NEW" }, "signup").message).toContain("(ref: SOMETHING_NEW)");
    expect(placeAuthError({ status: 418 }, "login").message).toContain("(ref: 418)");
  });
});
