"use client";

import { DropdownMenu } from "radix-ui";
import { Check, Globe } from "lucide-react";
import { useChooseSiteLang, useSiteLang } from "@/lib/public/site-lang";
import { SITE_LANGS } from "@/lib/public/site-langs";

/**
 * Header menu for the site language. It switches the homepage hero and the grammar
 * explanations; the rest of the site is in English for now.
 */
export function LanguagePicker() {
  const lang = useSiteLang();
  const choose = useChooseSiteLang();
  const current = SITE_LANGS.find((l) => l.value === lang) ?? SITE_LANGS[0];

  return (
    // Not modal: the modal scroll lock un-sticks the header on phones, so the menu opened off-screen after scrolling.
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger className="lp-langpick" aria-label={`Language: ${current.label}. Change language`}>
        <Globe size={16} aria-hidden />
        <span>{current.short}</span>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content className="lp lp-menu lp-langpick__menu" align="end" sideOffset={8}>
          <DropdownMenu.Label className="lp-langpick__label">Language</DropdownMenu.Label>
          <DropdownMenu.RadioGroup value={lang} onValueChange={(v) => choose(v as typeof lang)}>
            {SITE_LANGS.map((l) => (
              <DropdownMenu.RadioItem key={l.value} value={l.value} lang={l.htmlLang} className="lp-menu__item">
                {l.label}
                <DropdownMenu.ItemIndicator className="lp-menu__check">
                  <Check size={16} aria-hidden />
                </DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
