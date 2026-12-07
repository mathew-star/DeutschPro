"use client";

import { useState } from "react";
import Link from "next/link";
import { Languages, Search } from "lucide-react";
import { CATEGORY_ICON } from "@/lib/design/category-icons";
import { CATEGORY_LABEL, type CategoryKey } from "./constants";

export interface TradeRow {
  slug: string;
  en: string;
  de: string;
  category: CategoryKey;
  wordCount: number;
}

type Filter = CategoryKey | "all";

const CATEGORY_ORDER: readonly CategoryKey[] = ["healthcare", "trades", "engineering", "services", "other"];

function words(n: number): string {
  return `${n.toLocaleString("en-US")} ${n === 1 ? "word" : "words"}`;
}

function matches(p: TradeRow, filter: Filter, query: string): boolean {
  if (filter !== "all" && p.category !== filter) return false;
  if (!query) return true;
  return `${p.en} ${p.de}`.toLowerCase().includes(query);
}

/** A compact profession directory with search and field filter. Every row is server-rendered, so it reads without JS. */
export function ProfessionFinder({ items, generalWordCount }: { items: TradeRow[]; generalWordCount: number }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [rawQuery, setRawQuery] = useState("");
  const query = rawQuery.trim().toLowerCase();
  const present = CATEGORY_ORDER.filter((c) => items.some((p) => p.category === c));
  const visibleCount = items.filter((p) => matches(p, filter, query)).length;
  const showGeneral = filter === "all" && (!query || "everyday german alltagsdeutsch general".includes(query));

  return (
    <>
      <div className="lp-filter">
        <label className="lp-search">
          <span className="sr-only">Search professions</span>
          <Search size={18} aria-hidden />
          <input
            type="search"
            className="lp-input"
            placeholder="Search, e.g. nurse or Elektriker"
            value={rawQuery}
            onChange={(e) => setRawQuery(e.target.value)}
          />
        </label>
        {present.length > 1 && (
          <div className="lp-pills" role="group" aria-label="Filter by field">
            <button type="button" className="lp-pill" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
              All
            </button>
            {present.map((c) => (
              <button key={c} type="button" className="lp-pill" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {CATEGORY_LABEL[c]}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {query || filter !== "all" ? `${visibleCount} professions shown` : ""}
      </p>

      <ul className="lp-dir">
        {items.map((p) => {
          const Icon = CATEGORY_ICON[p.category];
          return (
            <li key={p.slug} hidden={!matches(p, filter, query)} className="lp-dir__row">
              <span className="lp-dir__icon" aria-hidden="true"><Icon size={18} /></span>
              <span className="lp-dir__names">
                <Link href={`/test/${p.slug}`} className="lp-dir__name" aria-label={`${p.en} test`}>{p.en}</Link>
                <span className="lp-dir__de" lang="de">{p.de}</span>
              </span>
              {p.wordCount > 0 ? (
                <Link href={`/vocabulary/${p.slug}`} className="lp-dir__words" aria-label={`${p.en} word list, ${words(p.wordCount)}`}>
                  {words(p.wordCount)}
                </Link>
              ) : null}
            </li>
          );
        })}
      </ul>

      <div className="lp-general" hidden={!showGeneral}>
        <span className="lp-general__icon" aria-hidden="true"><Languages size={22} /></span>
        <div className="lp-general__text">
          <h3 className="lp-h3">Job not listed? Start with everyday German.</h3>
          <p className="lp-small" lang="de">Alltagsdeutsch{generalWordCount > 0 ? `, ${words(generalWordCount)}` : ""}</p>
        </div>
        <div className="lp-actions">
          <Link href="/test/general" className="lp-btn lp-btn--primary lp-btn--sm">General test</Link>
          <Link href="/vocabulary/general" className="lp-btn lp-btn--secondary lp-btn--sm">Word list</Link>
        </div>
      </div>

      {visibleCount === 0 && (query || filter !== "all") && (
        <div className="lp-empty lp-empty--dir">
          <p>No profession matches “{rawQuery.trim()}”.</p>
          <p>
            Try <Link href="/test/general" className="lp-link">the general test</Link> or{" "}
            <button type="button" className="lp-textbtn" onClick={() => { setRawQuery(""); setFilter("all"); }}>
              clear the search
            </button>
            .
          </p>
        </div>
      )}
    </>
  );
}
