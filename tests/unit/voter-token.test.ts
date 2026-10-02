import { describe, expect, it } from "vitest";
import { issueVoterToken, verifyVoterToken, voterHash } from "@/lib/blog/voter-token";

const SECRET = "x".repeat(32);

describe("voter token", () => {
  it("round-trips a server-issued token", () => {
    const token = issueVoterToken(SECRET);
    const id = verifyVoterToken(token, SECRET);
    expect(id).toBeTruthy();
    expect(token.startsWith(`${id}.`)).toBe(true);
  });

  it("rejects forged, tampered, or foreign-secret tokens", () => {
    const token = issueVoterToken(SECRET);
    const [id] = token.split(".");
    expect(verifyVoterToken(`${id}.forged`, SECRET)).toBeNull();
    expect(verifyVoterToken(`other${token}`, SECRET)).toBeNull();
    expect(verifyVoterToken(token, "y".repeat(32))).toBeNull();
    expect(verifyVoterToken("no-dot", SECRET)).toBeNull();
    expect(verifyVoterToken(undefined, SECRET)).toBeNull();
  });

  it("derives a stable hash that is not the raw id", () => {
    expect(voterHash("abc", SECRET)).toBe(voterHash("abc", SECRET));
    expect(voterHash("abc", SECRET)).not.toContain("abc");
  });
});
