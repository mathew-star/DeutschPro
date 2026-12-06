/**
 * Decides where the tutor appears and which profession it should assume,
 * from the URL alone. It is hidden in the admin panel, on account pages, and
 * during a running test (where it would give answers away).
 */
const RESERVED = new Set(["general", "session", "result"]);

export function tutorPageContext(pathname: string | null): {
  visible: boolean;
  professionSlug: string | null;
} {
  const path = pathname ?? "";
  const hidden = { visible: false, professionSlug: null };

  const onPublicPage =
    path === "/" ||
    path === "/test" ||
    path.startsWith("/test/") ||
    path === "/vocabulary" ||
    path.startsWith("/vocabulary/");
  if (!onPublicPage || path.startsWith("/test/session/")) return hidden;

  const match = path.match(/^\/(?:test|vocabulary)\/([a-z0-9-]+)(?:\/page\/[1-9][0-9]*)?\/?$/);
  const slug = match && !RESERVED.has(match[1]) ? match[1] : null;
  return { visible: true, professionSlug: slug };
}
