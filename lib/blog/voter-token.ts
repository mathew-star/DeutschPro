import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Anonymous upvote identity. The server issues `<id>.<signature>` in an
 * httpOnly cookie; clients can't mint tokens to farm votes, and only an HMAC
 * of the id (`voterHash`) is stored in the database.
 */
export const VOTER_COOKIE = "dp_voter";

function sign(id: string, secret: string): string {
  return createHmac("sha256", secret).update(`voter:${id}`).digest("base64url");
}

export function issueVoterToken(secret: string): string {
  const id = randomBytes(18).toString("base64url");
  return `${id}.${sign(id, secret)}`;
}

/** Returns the token id when the signature is valid, otherwise null. */
export function verifyVoterToken(token: string | undefined, secret: string): string | null {
  if (!token) return null;
  const [id, signature, ...rest] = token.split(".");
  if (!id || !signature || rest.length > 0) return null;
  const expected = Buffer.from(sign(id, secret));
  const actual = Buffer.from(signature);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
  return id;
}

export function voterHash(id: string, secret: string): string {
  return createHmac("sha256", secret).update(`hash:${id}`).digest("hex");
}
