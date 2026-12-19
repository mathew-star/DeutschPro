import { homeText, type HomeKey } from "@/components/landing/home-text";
import { NAV_TEXT_KEY, PRACTICE_NAV, PRIMARY_NAV } from "@/components/site/nav-links";
import type { SiteLang } from "@/lib/public/site-langs";

type NavItem = (typeof PRIMARY_NAV)[number] | (typeof PRACTICE_NAV)[number];

/** A menu item's label in the site language. */
export function navLabel(item: NavItem, lang: SiteLang): string {
  return homeText(NAV_TEXT_KEY[item.href], lang);
}

/** A practice menu item's one-line description in the site language. */
export function navDescription(item: (typeof PRACTICE_NAV)[number], lang: SiteLang): string {
  return homeText(`${NAV_TEXT_KEY[item.href]}.desc` as HomeKey, lang);
}
