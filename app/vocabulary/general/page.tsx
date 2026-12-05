import { serializeJsonLd } from "@/lib/security/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, GraduationCap, Layers, Globe } from "lucide-react";
import { getGeneralVocab, getGeneralVocabCount } from "@/lib/public/content";
import { t, CATEGORY_COLOR } from "@/lib/design/tokens";
import { PublicHeader, PublicFooter } from "@/components/public/site-chrome";
import { VocabFlashcards } from "@/components/public/vocab-flashcards";
import { SpeakButton } from "@/components/public/speak-button";

export const revalidate = 60;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://deutschpro.dev";

const color = CATEGORY_COLOR.other;

export const metadata: Metadata = {
  title: "General German Vocabulary — Everyday Words & Phrases | DeutschPro",
  description:
    "Essential everyday German vocabulary for life and work in Germany. Real terms with pronunciation and example sentences. Free, no sign-up.",
  alternates: { canonical: "/vocabulary/general" },
  openGraph: {
    title: "General German Vocabulary | DeutschPro",
    description:
      "Everyday German words and phrases for migrants and workers in Germany.",
    type: "article",
    url: `${SITE_URL}/vocabulary/general`,
  },
};

export default async function GeneralVocabularyPage() {
  const [vocab, vocabCount] = await Promise.all([
    getGeneralVocab(),
    getGeneralVocabCount(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Vocabulary", item: `${SITE_URL}/vocabulary` },
          { "@type": "ListItem", position: 3, name: "General", item: `${SITE_URL}/vocabulary/general` },
        ],
      },
      {
        "@type": "DefinedTermSet",
        name: "General German vocabulary",
        description: "Everyday German words and phrases for life in Germany.",
        hasDefinedTerm: vocab.map((v) => ({
          "@type": "DefinedTerm",
          name: v.wordDe,
          description: v.wordEn,
          inDefinedTermSet: `${SITE_URL}/vocabulary/general`,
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
                style={{ border: `1.5px solid ${color}66` }}
              >
                <Globe size={26} style={{ color }} />
              </div>
              <div>
                <p className="font-mono-tag text-[11px] uppercase mb-3" style={{ color: t.signal }}>
                  General · Allgemein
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
                  Everyday <span style={{ color: t.signal }}>German</span>
                </h1>
                <p className="mt-5 max-w-2xl text-[15px] leading-relaxed" style={{ color: t.fog }}>
                  Core vocabulary for daily life and work in Germany — greetings,
                  directions, workplace basics, and phrases you hear everywhere.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <span
                    className="inline-flex items-center gap-2 px-3 py-1.5 font-mono-tag text-[11px]"
                    style={{ background: t.inkRaised, color: t.prose, border: `1px solid ${t.lineOnInk}` }}
                  >
                    <Layers size={13} style={{ color: t.signal }} />
                    {vocabCount} {vocabCount === 1 ? "term" : "terms"}
                  </span>
                  <Link
                    href="/test/general"
                    className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-semibold"
                    style={{ background: t.signal, color: t.prose }}
                  >
                    <GraduationCap size={15} />
                    Take the general test
                  </Link>
                  {vocab.length > 0 ? (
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

        <section className="px-5 sm:px-8 py-16">
          <div className="max-w-5xl mx-auto">
            <h2
              className="font-bold mb-2"
              style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}
            >
              Vocabulary list
            </h2>
            <p className="mb-8 max-w-2xl text-[14px] leading-relaxed" style={{ color: t.graphite }}>
              Each term includes the German word, English meaning, pronunciation
              guide, and an example sentence you can use in everyday situations.
            </p>

            {vocab.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-20 text-center"
                style={{ border: `1px dashed ${t.line}` }}
              >
                <p className="text-base font-semibold" style={{ color: t.ink, fontFamily: "var(--font-unbounded), sans-serif" }}>
                  This list is being prepared
                </p>
                <p className="mt-2 max-w-sm text-sm" style={{ color: t.graphite }}>
                  We&apos;re adding general vocabulary now. Check back soon.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto" style={{ border: `1px solid ${t.line}` }}>
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr style={{ background: t.paperRaised }}>
                      {["German", "English", "Pronunciation", "Example"].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 font-mono-tag text-[10px] uppercase tracking-wider"
                          style={{ color: t.graphite, borderBottom: `1px solid ${t.line}` }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {vocab.map((v) => (
                      <tr key={v.id} style={{ borderTop: `1px solid ${t.line}` }}>
                        <td className="px-4 py-4 align-top">
                          <span className="font-semibold text-[15px]" style={{ color: t.ink }}>
                            {v.wordDe}
                          </span>
                          <span
                            className="ml-2 inline-block font-mono-tag text-[9px] uppercase px-1.5 py-0.5"
                            style={{ color: t.signal, border: `1px solid ${t.signal}40` }}
                          >
                            {v.categoryTag}
                          </span>
                        </td>
                        <td className="px-4 py-4 align-top text-[14px]" style={{ color: t.ink }}>
                          {v.wordEn}
                        </td>
                        <td className="px-4 py-4 align-top">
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
            )}
          </div>
        </section>

        {vocab.length > 0 ? (
          <section id="flashcards" className="px-5 sm:px-8 py-16 relative" style={{ background: t.ink }}>
            <div className="absolute inset-0 blueprint-grid-ink pointer-events-none opacity-40" />
            <div className="max-w-5xl mx-auto relative z-10">
              <p className="font-mono-tag text-[11px] uppercase mb-3" style={{ color: t.signal }}>
                Flashcards
              </p>
              <h2
                className="font-bold mb-8"
                style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", color: t.prose, fontFamily: "var(--font-unbounded), sans-serif" }}
              >
                Quick self-test
              </h2>
              <VocabFlashcards items={vocab} accent={t.signal} scope="general" limit={10} />
            </div>
          </section>
        ) : null}
      </main>

      <PublicFooter />
    </div>
  );
}
