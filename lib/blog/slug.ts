export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export async function ensureUniqueBlogSlug(
  checkExists: (slug: string) => Promise<boolean>,
  title: string,
  excludeId?: string
): Promise<string> {
  const base = slugifyTitle(title) || "story";
  let slug = base;
  let suffix = 2;

  while (await checkExists(slug)) {
    if (excludeId) {
      // Caller should skip when slug belongs to same post — handled in checkExists
    }
    slug = `${base}-${suffix}`;
    suffix += 1;
    if (suffix > 100) break;
  }

  return slug;
}
