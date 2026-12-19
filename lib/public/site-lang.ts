"use client";

import { useEffect, useSyncExternalStore } from "react";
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
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (isSiteLang(fromUrl) && fromUrl !== read()) setSiteLang(fromUrl);
  }, []);
  return useSyncExternalStore(subscribe, read, () => "en");
}
