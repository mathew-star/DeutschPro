"use client";

import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { SITE_LANG_KEY, isSiteLang, type SiteLang } from "@/lib/public/site-langs";

const CHANGE_EVENT = "wortschicht-lang-change";

function read(): SiteLang {
  try {
    const stored = window.localStorage.getItem(SITE_LANG_KEY);
    return isSiteLang(stored) ? stored : "en";
  } catch {
    return "en";
  }
}

export function setSiteLang(lang: SiteLang) {
  try {
    window.localStorage.setItem(SITE_LANG_KEY, lang);
  } catch {
    // Private mode or full storage: the choice lasts only for this page.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * The learner's chosen language, shared by the header picker and every page that
 * has translations. The server always renders English; the choice applies after load.
 * A link with ?lang=tr (or ml, bs, en) sets the language, so posts can link straight to one.
 */
export function useSiteLang(): SiteLang {
  const fixed = useContext(FixedLang);
  useEffect(() => {
    if (fixed) return;
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (isSiteLang(fromUrl) && fromUrl !== read()) setSiteLang(fromUrl);
  }, [fixed]);
  const stored = useSyncExternalStore(subscribe, read, () => "en" as SiteLang);
  return fixed ? fixed.lang : stored;
}

interface FixedLangValue {
  lang: SiteLang;
  /** The same page in each language, where it has its own address. */
  hrefs: Partial<Record<SiteLang, string>>;
}

const FixedLang = createContext<FixedLangValue | null>(null);

/**
 * Wraps a page that has its own address per language (/tr, /grammar/dativ/tr).
 * Everything inside renders in that language on the server, so search engines
 * see it, and the visitor's stored choice is set to match.
 */
export function SiteLangProvider({ lang, hrefs, children }: FixedLangValue & { children: ReactNode }) {
  useEffect(() => {
    if (read() !== lang) setSiteLang(lang);
  }, [lang]);
  return createElement(FixedLang.Provider, { value: { lang, hrefs } }, children);
}

/**
 * Changes the site language. On a page with an address per language it also
 * moves to that language's address.
 */
export function useChooseSiteLang(): (lang: SiteLang) => void {
  const fixed = useContext(FixedLang);
  const router = useRouter();
  return useCallback(
    (lang: SiteLang) => {
      setSiteLang(lang);
      const href = fixed?.hrefs[lang];
      if (href) router.push(href);
    },
    [fixed, router],
  );
}
