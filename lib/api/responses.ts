import { NextResponse } from "next/server";

export function apiError(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ error: message }, { status, headers });
}

export function invalidBody(status: 400 | 413) {
  return apiError(status === 413 ? "Request body too large." : "Invalid JSON body.", status);
}

/** Logs the real error server-side and returns a generic 500 to the client. */
export function serverError(context: string, error: unknown) {
  console.error(`[${context}]`, error);
  return apiError("Something went wrong. Please try again.", 500);
}
