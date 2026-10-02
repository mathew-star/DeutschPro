/**
 * JSON for a `<script type="application/ld+json">` body. Plain JSON.stringify
 * lets a value containing `</script>` close the tag (stored XSS via e.g. a blog
 * title), so `<`, `>`, `&` and line separators are escaped as unicode.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
