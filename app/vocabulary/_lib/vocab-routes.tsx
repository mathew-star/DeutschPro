import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { CATEGORY_COLOR, t } from "@/lib/design/tokens";
import { FieldName, Tx } from "@/components/site/tx";
import { getGeneralVocabPage, getProfessionVocabPage } from "@/lib/public/content";
import { pageHref, parsePageParam } from "@/lib/public/pagination";
import { SITE_URL, VocabListView } from "@/components/public/vocab-list-view";
import { BASE_OPEN_GRAPH, DEFAULT_OG_IMAGES } from "@/lib/public/seo";
import { isTopic } from "@/lib/public/profession-names";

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

/** Search titles for professions people search for in their own words, e.g. "german for truck drivers". */
const SEO_TITLES: Record<string, string> = {
  "professional-truck-driver": "German for Truck Drivers (Berufskraftfahrer): Vocabulary & Phrases",
};

export async function professionVocabMetadata(slug: string, page: number): Promise<Metadata> {
  const data = await getProfessionVocabPage(slug, page);
  if (!data) return { title: "Vocabulary not found" };

  const { profession, vocab } = data;
  const path = pageHref(professionPath(profession.slug), page);
  const title = `${SEO_TITLES[profession.slug] ?? `${profession.nameEn} German Vocabulary — Words & Phrases`}${pageSuffix(page, vocab.pageCount)}`;
  const description = isTopic(profession.slug)
    ? `Essential German vocabulary for ${profession.nameEn.toLowerCase()} (${profession.nameDe}). Real-life words and phrases with pronunciation and example sentences. Free, no sign-up.`
    : `Essential German vocabulary for ${profession.nameEn.toLowerCase()}s (${profession.nameDe}). Real on-the-job terms with pronunciation and example sentences. Free, no sign-up.`;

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
  const topic = isTopic(profession.slug);

  return (
    <VocabListView
      basePath={professionPath(profession.slug)}
      vocab={vocab}
      accent={color}
      eyebrow={
        <>
          <FieldName category={profession.category} /> · {profession.nameDe}
        </>
      }
      heading={
        topic ? (
          <Tx en="German for {name}" prof={{ slug: profession.slug, en: profession.nameEn }} lower />
        ) : (
          <Tx en="German for {name}s" prof={{ slug: profession.slug, en: profession.nameEn }} />
        )
      }
      description={profession.description}
      breadcrumbName={profession.nameEn}
      termSetName={
        topic ? `German vocabulary for ${profession.nameEn.toLowerCase()}` : `German vocabulary for ${profession.nameEn}s`
      }
      test={{
        href: `/test/${profession.slug}`,
        label: <Tx en="Take the {name} test" prof={{ slug: profession.slug, en: profession.nameEn }} />,
        ctaLabel: <Tx en="Take the graded {name} test" prof={{ slug: profession.slug, en: profession.nameEn }} />,
      }}
      emptyMessage={
        <Tx
          en="We're adding {name} vocabulary now. Check back soon."
          prof={{ slug: profession.slug, en: profession.nameEn }}
          lower
        />
      }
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
      eyebrow={<Tx en="General · Allgemein" />}
      heading={<Tx en="Everyday German" />}
      description={GENERAL_DESCRIPTION}
      descriptionNode={<Tx en={GENERAL_DESCRIPTION} />}
      breadcrumbName="General"
      termSetName="General German vocabulary"
      test={{
        href: "/test/general",
        label: <Tx en="Take the general test" />,
        ctaLabel: <Tx en="Take the graded general test" />,
      }}
      emptyMessage={<Tx en="We're adding general vocabulary now. Check back soon." />}
    />
  );
}

export { GENERAL_PATH, professionPath };
