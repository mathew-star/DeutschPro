/** Terms per vocabulary page: enough content for SEO, small enough for mobile. */
export const VOCAB_PAGE_SIZE = 50;

export function pageCountFor(total: number, pageSize: number): number {
  return Math.max(1, Math.ceil(total / pageSize));
}

/**
 * Parses the `[page]` route segment. Only canonical positive integers are
 * accepted ("2", not "02", "2.0" or "+2"), so each page has exactly one URL.
 */
export function parsePageParam(value: string): number | null {
  if (!/^[1-9]\d{0,5}$/.test(value)) return null;
  return Number(value);
}

/** Page 1 lives at the base URL; later pages at `${base}/page/${n}`. */
export function pageHref(basePath: string, page: number): string {
  return page <= 1 ? basePath : `${basePath}/page/${page}`;
}

/** Every page URL of a paginated list, page 1 first (for the sitemap). */
export function allPageHrefs(basePath: string, total: number, pageSize: number): string[] {
  return Array.from({ length: pageCountFor(total, pageSize) }, (_, i) => pageHref(basePath, i + 1));
}

export type PageItem = { type: "page"; page: number } | { type: "gap"; key: string };

/**
 * Compact page list: always first and last, plus `siblings` pages either side
 * of the current one, with gaps collapsed (1 … 4 5 6 … 100).
 */
export function pageItems(current: number, pageCount: number, siblings = 1): PageItem[] {
  const pages = new Set<number>([1, pageCount]);
  for (let p = current - siblings; p <= current + siblings; p++) {
    if (p >= 1 && p <= pageCount) pages.add(p);
  }
  const sorted = [...pages].sort((a, b) => a - b);
  const items: PageItem[] = [];
  sorted.forEach((page, i) => {
    const prev = sorted[i - 1];
    if (prev !== undefined && page - prev === 2) items.push({ type: "page", page: prev + 1 });
    else if (prev !== undefined && page - prev > 2) items.push({ type: "gap", key: `gap-${prev}` });
    items.push({ type: "page", page });
  });
  return items;
}
