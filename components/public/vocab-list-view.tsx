import Link from "next/link";
import { ArrowLeft, GraduationCap, Layers } from "lucide-react";
import { t } from "@/lib/design/tokens";
import type { VocabPage } from "@/lib/public/content";
import { pageHref } from "@/lib/public/pagination";
import { serializeJsonLd } from "@/lib/security/json-ld";
import { PublicFooter, PublicHeader } from "@/components/public/site-chrome";
import { VocabFlashcards } from "@/components/public/vocab-flashcards";
import { VocabPagination } from "@/components/public/vocab-pagination";
import { SpeakButton } from "@/components/public/speak-button";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://deutschpro.dev";

const numberFormat = new Intl.NumberFormat("en-US");

export interface VocabListViewProps {
  /** Page-1 URL, e.g. `/vocabulary/nurse`. */
  basePath: string;
  vocab: VocabPage;
  accent: string;
  icon: React.ReactNode;
  eyebrow: string;
  heading: React.ReactNode;
  description: string;
  breadcrumbName: string;
  termSetName: string;
  test: { href: string; label: string; ctaLabel: string };
  emptyMessage: string;
}

/** Shared body of the profession and general vocabulary pages (page N of a list). */
export function VocabListView({
  basePath,
  vocab,
  accent,
  icon,
  eyebrow,
  heading,
  description,
  breadcrumbName,
  termSetName,
  test,
  emptyMessage,
}: VocabListViewProps) {
  const { items, page, pageCount, total, firstIndex } = vocab;
  const lastIndex = firstIndex + items.length - 1;
  const pageUrl = `${SITE_URL}${pageHref(basePath, page)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Vocabulary", item: `${SITE_URL}/vocabulary` },
          { "@type": "ListItem", position: 3, name: breadcrumbName, item: `${SITE_URL}${basePath}` },
        ],
      },
      {
        "@type": "DefinedTermSet",
        "@id": `${SITE_URL}${basePath}`,
        name: termSetName,
        description,
        url: pageUrl,
        // Only this page's terms, so the payload stays small on long lists.
        hasDefinedTerm: items.map((v) => ({
          "@type": "DefinedTerm",
          name: v.wordDe,
          description: v.wordEn,
          inDefinedTermSet: `${SITE_URL}${basePath}`,
        })),
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col" style={{ background: t.paper }}>
      <PublicHeader />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <main className="flex-1">
        {/* Hero */}
        <section className="px-5 sm:px-8 pt-12 pb-14 relative" style={{ background: t.ink }}>
          <div className="absolute inset-0 blueprint-grid-ink pointer-events-none opacity-50" />
          <div className="max-w-5xl mx-auto relative z-10">
            <Link
              href="/vocabulary"
              className="inline-flex items-center gap-1.5 font-mono-tag text-[11px] uppercase mb-8"
              style={{ color: t.fog }}
            >
              <ArrowLeft size={13} /> All vocabulary
            </Link>

            <div className="flex items-start gap-5">
              <div
                className="hidden sm:flex w-14 h-14 shrink-0 items-center justify-center"
                style={{ border: `1.5px solid ${accent}66` }}
              >
                {icon}
              </div>
              <div>
                <p className="font-mono-tag text-[11px] uppercase mb-3" style={{ color: accent }}>
                  {eyebrow}
                </p>
                <h1
                  className="font-bold leading-[1.05]"
                  style={{
                    fontSize: "clamp(2rem, 5vw, 3rem)",
                    color: t.prose,
                    fontFamily: "var(--font-unbounded), sans-serif",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {heading}
                </h1>
                {description ? (
                  <p className="mt-5 max-w-2xl text-[15px] leading-relaxed" style={{ color: t.fog }}>
                    {description}
                  </p>
                ) : null}

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <span
                    className="inline-flex items-center gap-2 px-3 py-1.5 font-mono-tag text-[11px]"
                    style={{ background: t.inkRaised, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
                  >
                    <Layers size={13} style={{ color: accent }} />
                    {numberFormat.format(total)} {total === 1 ? "term" : "terms"}
                  </span>
                  <Link
                    href={test.href}
                    className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
                    style={{ background: t.signal, color: t.prose }}
                  >
                    <GraduationCap size={15} />
                    {test.label}
                  </Link>
                  {items.length > 0 ? (
                    <a
                      href="#flashcards"
                      className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
                      style={{ background: t.inkRaised, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
                    >
                      <Layers size={15} />
                      Practice with flashcards
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vocabulary table */}
        <section id="vocabulary-list" className="px-5 sm:px-8 py-16 scroll-mt-20">
          <div className="max-w-5xl mx-auto">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  className="font-bold mb-2"
                  style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
                >
                  Vocabulary list
                </h2>
                <p className="max-w-2xl text-[14px] leading-relaxed" style={{ color: t.graphite }}>
                  Each term includes the German word with its article, the English
                  meaning, a pronunciation guide, and an example sentence as you would
                  hear it on the job.
                </p>
              </div>
              {items.length > 0 ? (
                <p className="shrink-0 font-mono-tag text-[11px] uppercase" style={{ color: t.graphite }}>
                  {numberFormat.format(firstIndex)}–{numberFormat.format(lastIndex)} of{" "}
                  {numberFormat.format(total)}
                  {pageCount > 1 ? ` · page ${page} / ${pageCount}` : null}
                </p>
              ) : null}
            </div>

            {items.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-20 text-center"
                style={{ border: `1px dashed ${t.line}` }}
              >
                <p className="text-base font-semibold" style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}>
                  This list is being prepared
                </p>
                <p className="mt-2 max-w-sm text-sm" style={{ color: t.graphite }}>
                  {emptyMessage}
                </p>
              </div>
            ) : (
              <>
                <div className="vocab-table-shell overflow-x-auto" style={{ border: `1px solid ${t.line}` }}>
                  <table className="vocab-table w-full border-collapse text-left">
                    <thead>
                      <tr style={{ background: t.paperRaised }}>
                        {["German", "English", "Pronunciation", "Example"].map((h) => (
                          <th
                            key={h}
                            scope="col"
                            className={`px-4 py-3 font-mono-tag text-[10px] uppercase tracking-wider ${
                              h === "Pronunciation" ? "hidden sm:table-cell" : ""
                            }`}
                            style={{ color: t.graphite, borderBottom: `1px solid ${t.line}` }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((v) => (
                        <tr key={v.id} style={{ borderTop: `1px solid ${t.line}` }}>
                          <td className="px-4 py-4 align-top">
                            <span className="font-semibold text-[15px]" style={{ color: t.ink }}>
                              {v.wordDe}
                            </span>
                            {/* Phones: the Pronunciation column is hidden to save width, so its speaker and IPA sit by the word. */}
                            <span className="sm:hidden">
                              <SpeakButton
                                text={v.wordDe}
                                label={`Listen to ${v.wordDe}`}
                                color={t.signal}
                                size={16}
                                rate={0.8}
                                className="ml-1 align-middle"
                              />
                            </span>
                            <span
                              className="ml-2 inline-block font-mono-tag text-[9px] uppercase px-1.5 py-0.5"
                              style={{ color: accent, border: `1px solid ${accent}40` }}
                            >
                              {v.categoryTag}
                            </span>
                            {v.pronunciationIpa ? (
                              <span className="sm:hidden mt-1 block font-mono-tag text-[11px]" style={{ color: t.graphite }}>
                                /{v.pronunciationIpa}/
                              </span>
                            ) : null}
                          </td>
                          <td className="px-4 py-4 align-top text-[14px]" style={{ color: t.ink }}>
                            {v.wordEn}
                          </td>
                          <td className="hidden sm:table-cell px-4 py-4 align-top">
                            <span className="inline-flex items-center gap-1">
                              <SpeakButton
                                text={v.wordDe}
                                label={`Listen to ${v.wordDe}`}
                                color={t.signal}
                                size={16}
                                rate={0.8}
                              />
                              {v.pronunciationIpa ? (
                                <span className="font-mono-tag text-[12px]" style={{ color: t.graphite }}>
                                  /{v.pronunciationIpa}/
                                </span>
                              ) : null}
                            </span>
                          </td>
                          <td className="px-4 py-4 align-top text-[13px]" style={{ color: t.graphite }}>
                            {v.sentenceDe ? (
                              <>
                                <span className="block" style={{ color: t.ink }}>
                                  {v.sentenceDe}
                                  <SpeakButton
                                    text={v.sentenceDe}
                                    label={`Listen to the example for ${v.wordDe}`}
                                    color={t.graphite}
                                    size={12}
                                    className="ml-1 align-middle"
                                  />
                                </span>
                                {v.sentenceEn ? (
                                  <span className="block mt-1 italic">{v.sentenceEn}</span>
                                ) : null}
                              </>
                            ) : (
                              "—"
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-8">
                  <VocabPagination basePath={basePath} page={page} pageCount={pageCount} />
                </div>
              </>
            )}
          </div>
        </section>

        {/* Flashcards (this page's terms) */}
        {items.length > 0 ? (
          <section id="flashcards" className="px-5 sm:px-8 py-16 relative" style={{ background: t.ink }}>
            <div className="absolute inset-0 blueprint-grid-ink pointer-events-none opacity-40" />
            <div className="max-w-5xl mx-auto relative z-10">
              <p className="font-mono-tag text-[11px] uppercase mb-3" style={{ color: t.signalOnInk }}>
                Flashcards{pageCount > 1 ? ` · page ${page}` : null}
              </p>
              <h2
                className="font-bold mb-8"
                style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}
              >
                Quick self-test
              </h2>
              <VocabFlashcards key={page} items={items} accent={accent} scope={basePath} limit={10} />
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href={test.href}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold"
                  style={{ background: t.signal, color: t.prose }}
                >
                  <GraduationCap size={15} />
                  {test.ctaLabel}
                </Link>
                <span className="font-mono-tag text-[11px]" style={{ color: t.fog }}>
                  Scored, with a CEFR estimate and AI feedback.
                </span>
              </div>
            </div>
          </section>
        ) : null}
      </main>

      <PublicFooter />
    </div>
  );
}
