/**
 * Only same-origin relative paths are allowed as post-login destinations.
 * Rejects absolute URLs, protocol-relative `//host`, and backslash tricks
 * (`/\host`), which browsers normalise into off-site redirects.
 */
export function safeRedirectPath(value: string | null | undefined, fallback: string): string {
  if (!value) return fallback;
  if (!value.startsWith("/")) return fallback;
  if (value.startsWith("//") || value.startsWith("/\\")) return fallback;
  if (/[\u0000-\u001f\u007f]/.test(value)) return fallback;
  return value;
}
