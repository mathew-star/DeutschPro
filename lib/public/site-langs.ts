/** Languages the site can show explanations in. English is the default. */
export type SiteLang = "en" | "ml" | "tr" | "bs" | "hi";

export const SITE_LANGS: { value: SiteLang; label: string; short: string; htmlLang: string }[] = [
  { value: "en", label: "English", short: "EN", htmlLang: "en" },
  { value: "ml", label: "മലയാളം", short: "ML", htmlLang: "ml" },
  { value: "tr", label: "Türkçe", short: "TR", htmlLang: "tr" },
  { value: "bs", label: "Bosanski · Hrvatski · Srpski", short: "BHS", htmlLang: "bs" },
  { value: "hi", label: "हिन्दी", short: "HI", htmlLang: "hi" },
];

/** Kept from the first grammar switch so earlier choices are remembered. */
export const SITE_LANG_KEY = "wortschicht-grammar-lang";

export function isSiteLang(value: unknown): value is SiteLang {
  return SITE_LANGS.some((l) => l.value === value);
}
