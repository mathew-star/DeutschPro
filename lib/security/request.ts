import "server-only";

const DEFAULT_MAX_BYTES = 64 * 1024;

export type JsonBodyResult = { ok: true; data: unknown } | { ok: false; status: 400 | 413 };
export type TextBodyResult = { ok: true; text: string } | { ok: false; status: 400 | 413 };

/** Reads a body as text with a hard size cap, stopping as soon as it is exceeded. */
export async function readBodyText(
  request: Request,
  maxBytes = DEFAULT_MAX_BYTES
): Promise<TextBodyResult> {
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > maxBytes) return { ok: false, status: 413 };

  const reader = request.body?.getReader();
  if (!reader) return { ok: true, text: "" };

  const decoder = new TextDecoder();
  let text = "";
  let bytes = 0;
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      bytes += part.value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return { ok: false, status: 413 };
      }
      text += decoder.decode(part.value, { stream: true });
    }
    text += decoder.decode();
  } catch {
    return { ok: false, status: 400 };
  }
  return { ok: true, text };
}

/** Reads a JSON body with a hard size cap so oversized payloads are rejected early. */
export async function readJsonBody(
  request: Request,
  maxBytes = DEFAULT_MAX_BYTES
): Promise<JsonBodyResult> {
  if (!request.body) return { ok: false, status: 400 };
  const body = await readBodyText(request, maxBytes);
  if (!body.ok) return body;
  try {
    return { ok: true, data: JSON.parse(body.text) };
  } catch {
    return { ok: false, status: 400 };
  }
}
