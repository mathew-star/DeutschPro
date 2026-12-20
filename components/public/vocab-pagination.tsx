"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { t } from "@/lib/design/tokens";
import { pageHref, pageItems } from "@/lib/public/pagination";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase } from "@/lib/public/phrases";

/** Anchor the list so changing page lands on the table, not the hero. */
const LIST_ANCHOR = "#vocabulary-list";

/** Server-rendered, crawlable page links; the labels follow the learner's language after load. */
export function VocabPagination({
  basePath,
  page,
  pageCount,
}: {
  basePath: string;
  page: number;
  pageCount: number;
}) {
  const lang = useSiteLang();
  if (pageCount <= 1) return null;

  const href = (p: number) => `${pageHref(basePath, p)}${LIST_ANCHOR}`;
  const edge =
    "inline-flex h-10 items-center gap-1 px-3 text-[13px] font-semibold transition-colors";

  return (
    <nav aria-label={phrase("Vocabulary pages", lang)} className="flex flex-wrap items-center justify-center gap-1.5">
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" className={edge} style={{ color: t.ink, border: `1px solid ${t.line}` }}>
          <ChevronLeft size={15} aria-hidden />
          {phrase("Previous", lang)}
        </Link>
      ) : (
        <span aria-disabled className={edge} style={{ color: t.graphite, border: `1px solid ${t.line}`, opacity: 0.45 }}>
          <ChevronLeft size={15} aria-hidden />
          {phrase("Previous", lang)}
        </span>
      )}

      <ol className="flex flex-wrap items-center gap-1.5">
        {pageItems(page, pageCount).map((item) =>
          item.type === "gap" ? (
            <li key={item.key} aria-hidden className="px-1 font-mono-tag text-[12px]" style={{ color: t.graphite }}>
              …
            </li>
          ) : (
            <li key={item.page}>
              {item.page === page ? (
                <span
                  aria-current="page"
                  className="inline-flex h-10 min-w-10 items-center justify-center px-2 font-mono-tag text-[12px]"
                  style={{ background: t.ink, color: t.prose, border: `1px solid ${t.ink}` }}
                >
                  {item.page}
                </span>
              ) : (
                <Link
                  href={href(item.page)}
                  aria-label={phrase("Page {n}", lang, { n: item.page })}
                  className="inline-flex h-10 min-w-10 items-center justify-center px-2 font-mono-tag text-[12px] transition-colors hover:bg-black/5"
                  style={{ color: t.ink, border: `1px solid ${t.line}` }}
                >
                  {item.page}
                </Link>
              )}
            </li>
          )
        )}
      </ol>

      {page < pageCount ? (
        <Link href={href(page + 1)} rel="next" className={edge} style={{ color: t.ink, border: `1px solid ${t.line}` }}>
          {phrase("Next", lang)}
          <ChevronRight size={15} aria-hidden />
        </Link>
      ) : (
        <span aria-disabled className={edge} style={{ color: t.graphite, border: `1px solid ${t.line}`, opacity: 0.45 }}>
          {phrase("Next", lang)}
          <ChevronRight size={15} aria-hidden />
        </span>
      )}
    </nav>
  );
}
