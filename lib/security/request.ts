import "server-only";

const DEFAULT_MAX_BYTES = 64 * 1024;

export type JsonBodyResult = { ok: true; data: unknown } | { ok: false; status: 400 | 413 };

/** Reads a JSON body with a hard size cap so oversized payloads are rejected early. */
export async function readJsonBody(
  request: Request,
  maxBytes = DEFAULT_MAX_BYTES
): Promise<JsonBodyResult> {
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > maxBytes) return { ok: false, status: 413 };

  const text = await request.text();
  if (Buffer.byteLength(text) > maxBytes) return { ok: false, status: 413 };

  try {
    return { ok: true, data: JSON.parse(text) };
  } catch {
    return { ok: false, status: 400 };
  }
}
