import "server-only";
import { createSign } from "node:crypto";
import { serverEnv } from "@/lib/env";
import { FIREBASE_CONFIG } from "@/lib/push/firebase-config";

/**
 * Sends one web push through the FCM HTTP v1 API, addressed by Firebase
 * Installation ID. Auth is a service-account JWT exchanged for an OAuth token
 * (cached until shortly before it expires); about 40 lines instead of the
 * firebase-admin package for a single call.
 */

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPE = "https://www.googleapis.com/auth/firebase.messaging";
const REQUEST_TIMEOUT_MS = 10_000;

export interface FcmCredentials {
  projectId: string;
  clientEmail: string;
  privateKey: string;
}

export type SendFailure = "unregistered" | "rejected" | "transient" | "config";
export type SendResult = { ok: true } | { ok: false; reason: SendFailure };

/** Null when the service account isn't configured: reminders are then off. */
export function fcmCredentials(): FcmCredentials | null {
  const env = serverEnv();
  if (!env.FIREBASE_CLIENT_EMAIL || !env.FIREBASE_PRIVATE_KEY) return null;
  return {
    projectId: FIREBASE_CONFIG.projectId,
    clientEmail: env.FIREBASE_CLIENT_EMAIL,
    // Env UIs often store the PEM's line breaks as literal "\n".
    privateKey: env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  };
}

const base64url = (value: string | Buffer) => Buffer.from(value).toString("base64url");

function signedAssertion(creds: FcmCredentials, nowSec: number): string {
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(
    JSON.stringify({ iss: creds.clientEmail, scope: SCOPE, aud: TOKEN_URL, iat: nowSec, exp: nowSec + 3600 })
  );
  const signature = createSign("RSA-SHA256").update(`${header}.${claims}`).sign(creds.privateKey);
  return `${header}.${claims}.${base64url(signature)}`;
}

let cachedToken: { value: string; expiresAt: number } | null = null;

async function accessToken(creds: FcmCredentials): Promise<string> {
  const now = Date.now();
  if (cachedToken && cachedToken.expiresAt - 60_000 > now) return cachedToken.value;
  let assertion: string;
  try {
    assertion = signedAssertion(creds, Math.floor(now / 1000));
  } catch {
    throw new FcmConfigError("FIREBASE_PRIVATE_KEY is not a valid PEM private key");
  }
  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok || !body || typeof body !== "object" || !("access_token" in body) || typeof body.access_token !== "string") {
    throw new FcmConfigError(`OAuth token request failed (${response.status})`);
  }
  const ttl = "expires_in" in body && typeof body.expires_in === "number" ? body.expires_in : 3600;
  cachedToken = { value: body.access_token, expiresAt: now + ttl * 1000 };
  return cachedToken.value;
}

export class FcmConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FcmConfigError";
  }
}

/** FCM v1 puts the specific code in `error.details[].errorCode`. */
function errorCode(body: unknown): string | null {
  if (!body || typeof body !== "object" || !("error" in body)) return null;
  const error = body.error;
  if (!error || typeof error !== "object" || !("details" in error) || !Array.isArray(error.details)) return null;
  const details: unknown[] = error.details;
  for (const detail of details) {
    if (detail && typeof detail === "object" && "errorCode" in detail && typeof detail.errorCode === "string") {
      return detail.errorCode;
    }
  }
  return null;
}

/**
 * What a failed send means for the device. Only a definite "this installation
 * is gone" deletes it; a 400 may be our own payload bug, so it never does.
 */
export function classifySendFailure(status: number, body: unknown): SendFailure {
  const code = errorCode(body);
  if (code === "UNREGISTERED" || code === "SENDER_ID_MISMATCH" || status === 404) return "unregistered";
  if (status === 401 || status === 403 || code === "THIRD_PARTY_AUTH_ERROR") return "config";
  if (status === 429 || status >= 500) return "transient";
  if (status === 400) return "rejected";
  return "transient";
}

/** Data-only message: our service worker renders it, so copy and click target stay ours. */
export async function sendWebPush(
  creds: FcmCredentials,
  fid: string,
  data: Record<string, string>,
  ttlSec: number
): Promise<SendResult> {
  let token: string;
  try {
    token = await accessToken(creds);
  } catch (error) {
    if (error instanceof FcmConfigError) return { ok: false, reason: "config" };
    return { ok: false, reason: "transient" };
  }

  let response: Response;
  try {
    response = await fetch(`https://fcm.googleapis.com/v1/projects/${creds.projectId}/messages:send`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        message: { fid, webpush: { headers: { TTL: String(ttlSec), Urgency: "normal" }, data } },
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    return { ok: false, reason: "transient" };
  }
  if (response.ok) return { ok: true };
  if (response.status === 401) cachedToken = null;
  const body: unknown = await response.json().catch(() => null);
  return { ok: false, reason: classifySendFailure(response.status, body) };
}
