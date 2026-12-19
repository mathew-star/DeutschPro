"use client";

import { useState } from "react";
import Link from "next/link";
import { Languages, Search } from "lucide-react";
import { CATEGORY_ICON } from "@/lib/design/category-icons";
import { type CategoryKey } from "./constants";
import { homeText, type HomeKey } from "./home-text";
import { useSiteLang } from "@/lib/public/site-lang";
import type { SiteLang } from "@/lib/public/site-langs";
import { professionName } from "@/lib/public/profession-names";

export interface TradeRow {
  slug: string;
  en: string;
  de: string;
  category: CategoryKey;
  wordCount: number;
}

type Filter = CategoryKey | "all";

const CATEGORY_ORDER: readonly CategoryKey[] = ["healthcare", "trades", "engineering", "services", "other"];

function words(n: number, lang: SiteLang): string {
  return homeText(n === 1 ? "finder.word" : "finder.words", lang, n.toLocaleString("en-US"));
}

/** Search matches the English, German and translated name, so "Hemşire" finds the nurse row. */
function matches(p: TradeRow, filter: Filter, query: string, lang: SiteLang): boolean {
  if (filter !== "all" && p.category !== filter) return false;
  if (!query) return true;
  return `${p.en} ${p.de} ${professionName(p.slug, p.en, lang)}`.toLocaleLowerCase().includes(query);
}

/** A compact profession directory with search and field filter. Every row is server-rendered, so it reads without JS. */
export function ProfessionFinder({ items, generalWordCount }: { items: TradeRow[]; generalWordCount: number }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [rawQuery, setRawQuery] = useState("");
  const lang = useSiteLang();
  const textLang = lang === "en" ? undefined : lang;
  const t = (key: HomeKey, n?: string | number) => homeText(key, lang, n);
  const query = rawQuery.trim().toLocaleLowerCase();
  const present = CATEGORY_ORDER.filter((c) => items.some((p) => p.category === c));
  const visibleCount = items.filter((p) => matches(p, filter, query, lang)).length;
  const showGeneral = filter === "all" && (!query || `everyday german alltagsdeutsch general ${t("finder.generalTest")}`.toLocaleLowerCase().includes(query));

  return (
    <>
      <div className="lp-filter" lang={textLang}>
        <label className="lp-search">
          <span className="sr-only">{t("finder.search")}</span>
          <Search size={18} aria-hidden />
          <input
            type="search"
            className="lp-input"
            placeholder={t("finder.placeholder")}
            value={rawQuery}
            onChange={(e) => setRawQuery(e.target.value)}
          />
        </label>
        {present.length > 1 && (
          <div className="lp-pills" role="group" aria-label={t("finder.filter")}>
            <button type="button" className="lp-pill" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
              {t("finder.all")}
            </button>
            {present.map((c) => (
              <button key={c} type="button" className="lp-pill" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {t(`cat.${c}`)}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {query || filter !== "all" ? t("finder.shown", visibleCount) : ""}
      </p>

      <ul className="lp-dir">
        {items.map((p) => {
          const Icon = CATEGORY_ICON[p.category];
          return (
            <li key={p.slug} hidden={!matches(p, filter, query, lang)} className="lp-dir__row" lang={textLang}>
              <span className="lp-dir__icon" aria-hidden="true"><Icon size={18} /></span>
              <span className="lp-dir__names">
                <Link href={`/test/${p.slug}`} className="lp-dir__name" >{professionName(p.slug, p.en, lang)}</Link>
                <span className="lp-dir__de" lang="de">{p.de}</span>
              </span>
              {p.wordCount > 0 ? (
                <Link href={`/vocabulary/${p.slug}`} className="lp-dir__words" >
                  {words(p.wordCount, lang)}
                </Link>
              ) : null}
            </li>
          );
        })}
      </ul>

      <div className="lp-general" hidden={!showGeneral} lang={textLang}>
        <span className="lp-general__icon" aria-hidden="true"><Languages size={22} /></span>
        <div className="lp-general__text">
          <h3 className="lp-h3">{t("finder.notListed")}</h3>
          <p className="lp-small" lang="de">Alltagsdeutsch{generalWordCount > 0 ? `, ${words(generalWordCount, lang)}` : ""}</p>
        </div>
        <div className="lp-actions">
          <Link href="/test/general" className="lp-btn lp-btn--primary lp-btn--sm">{t("finder.generalTest")}</Link>
          <Link href="/vocabulary/general" className="lp-btn lp-btn--secondary lp-btn--sm">{t("finder.wordList")}</Link>
        </div>
      </div>

      {visibleCount === 0 && (query || filter !== "all") && (
        <div className="lp-empty lp-empty--dir" lang={textLang}>
          <p>{t("finder.none", rawQuery.trim())}</p>
          <p>
            {t("finder.tryA")}
            <Link href="/test/general" className="lp-link">{t("finder.tryGeneral")}</Link>
            {t("finder.or")}
            <button type="button" className="lp-textbtn" onClick={() => { setRawQuery(""); setFilter("all"); }}>
              {t("finder.clear")}
            </button>
            .
          </p>
        </div>
      )}
    </>
  );
}
