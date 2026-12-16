import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Globe } from "lucide-react";
import { CATEGORY_COLOR, CATEGORY_LABEL, t } from "@/lib/design/tokens";
import { CATEGORY_ICON } from "@/lib/design/category-icons";
import { getGeneralVocabPage, getProfessionVocabPage } from "@/lib/public/content";
import { pageHref, parsePageParam } from "@/lib/public/pagination";
import { SITE_URL, VocabListView } from "@/components/public/vocab-list-view";
import { BASE_OPEN_GRAPH, DEFAULT_OG_IMAGES } from "@/lib/public/seo";

/**
 * Shared loaders/renderers for `/vocabulary/[slug]` (+ `/page/[page]`) and
 * `/vocabulary/general` (+ `/page/[page]`), so the base and paged routes stay
 * one-liners and can't drift apart.
 */

const GENERAL_PATH = "/vocabulary/general";
const professionPath = (slug: string) => `/vocabulary/${slug}`;

const pageSuffix = (page: number, pageCount: number) =>
  page > 1 ? ` — Page ${page} of ${pageCount}` : "";

/**
 * Resolves the `[page]` segment of a `/page/[page]` route. `/page/1` redirects
 * to the base URL so page 1 has a single canonical address; anything that
 * isn't a canonical positive integer is a 404.
 */
export function resolvePagedParam(raw: string, basePath: string): number {
  const page = parsePageParam(raw);
  if (page === null) notFound();
  if (page === 1) permanentRedirect(basePath);
  return page;
}

// Profession -----------------------------------------------------------------

export async function professionVocabMetadata(slug: string, page: number): Promise<Metadata> {
  const data = await getProfessionVocabPage(slug, page);
  if (!data) return { title: "Vocabulary not found" };

  const { profession, vocab } = data;
  const path = pageHref(professionPath(profession.slug), page);
  const title = `${profession.nameEn} German Vocabulary — Words & Phrases${pageSuffix(page, vocab.pageCount)}`;
  const description = `Essential German vocabulary for ${profession.nameEn.toLowerCase()}s (${profession.nameDe}). Real on-the-job terms with pronunciation and example sentences. Free, no sign-up.`;

  return {
    title,
    description,
    // Each page canonicalises to itself: pages 2+ hold different terms.
    alternates: { canonical: path },
    openGraph: { ...BASE_OPEN_GRAPH, images: DEFAULT_OG_IMAGES, title, description, url: `${SITE_URL}${path}` },
    // An empty list is thin content; keep it out of search until terms exist.
    ...(vocab.total === 0 && { robots: { index: false, follow: true } }),
  };
}

export async function ProfessionVocabRoute({ slug, page }: { slug: string; page: number }) {
  const data = await getProfessionVocabPage(slug, page);
  if (!data) notFound();

  const { profession, vocab } = data;
  const color = CATEGORY_COLOR[profession.category];
  const Icon = CATEGORY_ICON[profession.category];

  return (
    <VocabListView
      basePath={professionPath(profession.slug)}
      vocab={vocab}
      accent={color}
      icon={<Icon size={26} style={{ color }} />}
      eyebrow={`${CATEGORY_LABEL[profession.category]} · ${profession.nameDe}`}
      heading={
        <>
          German for <span style={{ color: t.signalOnInk }}>{profession.nameEn}s</span>
        </>
      }
      description={profession.description}
      breadcrumbName={profession.nameEn}
      termSetName={`German vocabulary for ${profession.nameEn}s`}
      test={{
        href: `/test/${profession.slug}`,
        label: `Take the ${profession.nameEn} test`,
        ctaLabel: `Take the graded ${profession.nameEn} test`,
      }}
      emptyMessage={`We're adding ${profession.nameEn.toLowerCase()} vocabulary now. Check back soon.`}
    />
  );
}

// General --------------------------------------------------------------------

const GENERAL_DESCRIPTION =
  "Core vocabulary for daily life and work in Germany — greetings, directions, workplace basics, and phrases you hear everywhere.";

export async function generalVocabMetadata(page: number): Promise<Metadata> {
  const vocab = await getGeneralVocabPage(page);
  if (!vocab) return { title: "Vocabulary not found" };

  const path = pageHref(GENERAL_PATH, page);
  const title = `General German Vocabulary — Everyday Words & Phrases${pageSuffix(page, vocab.pageCount)}`;
  const description =
    "Essential everyday German vocabulary for life and work in Germany. Real terms with pronunciation and example sentences. Free, no sign-up.";

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...BASE_OPEN_GRAPH, images: DEFAULT_OG_IMAGES, title, description, url: `${SITE_URL}${path}` },
    ...(vocab.total === 0 && { robots: { index: false, follow: true } }),
  };
}

export async function GeneralVocabRoute({ page }: { page: number }) {
  const vocab = await getGeneralVocabPage(page);
  if (!vocab) notFound();

  return (
    <VocabListView
      basePath={GENERAL_PATH}
      vocab={vocab}
      accent={t.signal}
      icon={<Globe size={26} style={{ color: CATEGORY_COLOR.other }} />}
      eyebrow="General · Allgemein"
      heading={
        <>
          Everyday <span style={{ color: t.signalOnInk }}>German</span>
        </>
      }
      description={GENERAL_DESCRIPTION}
      breadcrumbName="General"
      termSetName="General German vocabulary"
      test={{
        href: "/test/general",
        label: "Take the general test",
        ctaLabel: "Take the graded general test",
      }}
      emptyMessage="We're adding general vocabulary now. Check back soon."
    />
  );
}

export { GENERAL_PATH, professionPath };
