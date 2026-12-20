"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { UserNav } from "@/components/auth/user-nav";
import { InstallHeaderButton } from "@/components/pwa/install-app";
import { DailyStreakPill } from "@/components/landing/daily-streak-pill";
import { LanguagePicker } from "@/components/landing/language-picker";
import { MobileTabBar, PRACTICE_ICON } from "@/components/landing/mobile-tab-bar";
import { isActivePath, isPracticePath, PRACTICE_NAV, PRIMARY_NAV } from "@/components/site/nav-links";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { NetworkStatus } from "@/components/public/network-status";
import { homeText } from "@/components/landing/home-text";
import { navDescription, navLabel } from "@/components/landing/nav-text";
import { useSiteLang } from "@/lib/public/site-lang";

/** Three stacked shifts: the layers in "Schicht", the last one in Signal. */
function BrandMark() {
  return (
    <svg className="lp-brand__mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
      <rect className="lp-brand__bar" x="3" y="5" width="20" height="6" rx="3" />
      <rect className="lp-brand__bar" x="9" y="13" width="20" height="6" rx="3" />
      <rect className="lp-brand__bar lp-brand__bar--signal" x="3" y="21" width="14" height="6" rx="3" />
    </svg>
  );
}

export function LandingBrand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="lp-brand" aria-label="WortSchicht home">
      <BrandMark />
      <span>
        Wort<span className="lp-brand__accent">Schicht</span>
      </span>
    </Link>
  );
}

/** Shared light header across the landing and public product routes. */
export function LandingHeader() {
  const pathname = usePathname() ?? "";
  const { data: session, isPending } = authClient.useSession();
  const practiceActive = isPracticePath(pathname);
  const lang = useSiteLang();
  const textLang = lang === "en" ? undefined : lang;

  const testsLink = PRIMARY_NAV[0];
  const vocabLink = PRIMARY_NAV[1];
  const blogLink = PRIMARY_NAV[2];


  return (
    <>
    <NetworkStatus />
    <header className="lp-header">
      <div className="lp-container lp-header__bar">
        <div className="lp-header__start">
          <LandingBrand />
        </div>

        <nav aria-label="Main" className="lp-nav" lang={textLang}>
          {[testsLink, vocabLink].map((link) => {
            const active = isActivePath(pathname, link.match);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn("lp-nav__link", active && "is-active")}
              >
                {navLabel(link, lang)}
              </Link>
            );
          })}

          <DropdownMenu>
            <DropdownMenuTrigger
              type="button"
              className={cn("lp-nav__link lp-nav__trigger", practiceActive && "is-active")}
              data-active={practiceActive ? "true" : undefined}
            >
              <span>{homeText("nav.practice", lang)}</span>
              <ChevronDown size={14} className="lp-nav__chevron" aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="center"
              sideOffset={10}
              lang={textLang}
              className="lp lp-nav-menu w-auto min-w-[17rem] rounded-2xl border border-[#EAEAE5] bg-white p-1.5 shadow-lg ring-0"
            >
              {PRACTICE_NAV.map((item) => {
                const Icon = PRACTICE_ICON[item.href];
                const active = isActivePath(pathname, item.match);
                return (
                  <DropdownMenuItem key={item.href} asChild className="p-0 focus:bg-transparent">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn("lp-nav-menu__item", active && "is-active")}
                    >
                      <span className="lp-nav-menu__icon" aria-hidden>
                        <Icon size={16} />
                      </span>
                      <span className="lp-nav-menu__copy">
                        <strong>{navLabel(item, lang)}</strong>
                        <span>{navDescription(item, lang)}</span>
                      </span>
                    </Link>
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link
            href={blogLink.href}
            aria-current={isActivePath(pathname, blogLink.match) ? "page" : undefined}
            className={cn("lp-nav__link", isActivePath(pathname, blogLink.match) && "is-active")}
          >
            {navLabel(blogLink, lang)}
          </Link>
        </nav>

        <div className="lp-header__end">
          <InstallHeaderButton />
          <LanguagePicker />
          <DailyStreakPill />
          {isPending ? (
            <span aria-hidden className="lp-nav__auth-skeleton lp-hide-sm" />
          ) : session ? (
            <UserNav variant="paper" />
          ) : (
            <Link
              href="/login"
              aria-current={pathname === "/login" ? "page" : undefined}
              lang={textLang}
              className={cn("lp-nav__link lp-hide-sm", pathname === "/login" && "is-active")}
            >
              {homeText("nav.signin", lang)}
            </Link>
          )}

          <Link href="/test" className="lp-btn lp-btn--primary lp-btn--sm lp-hide-sm" lang={textLang}>
            {homeText("sticky.test", lang)}
          </Link>

        </div>
      </div>
    </header>
    <MobileTabBar />
    </>
  );
}
