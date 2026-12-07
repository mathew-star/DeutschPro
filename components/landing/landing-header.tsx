"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { UserNav } from "@/components/auth/user-nav";
import { SITE_NAV } from "@/components/site/nav-links";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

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

export function LandingBrand() {
  return (
    <Link href="/" className="lp-brand" aria-label="WortSchicht home">
      <BrandMark />
      <span>
        Wort<span className="lp-brand__accent">Schicht</span>
      </span>
    </Link>
  );
}

/** The landing's light header. Same links and session handling as the shared site header. */
export function LandingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = authClient.useSession();
  const close = () => setMenuOpen(false);

  return (
    <header className="lp-header">
      <div className="lp-container lp-header__bar">
        <div className="lp-header__start">
          <LandingBrand />
          <span className="lp-header__tagline">German for your working life</span>
        </div>

        <nav aria-label="Main" className="lp-nav">
          {SITE_NAV.map((link) => (
            <Link key={link.href} href={link.href} className="lp-nav__link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="lp-header__end">
          <div className="lp-hide-sm">
            {session ? <UserNav variant="paper" /> : <Link href="/login" className="lp-nav__link">Sign in</Link>}
          </div>
          <Link href="/test" className="lp-btn lp-btn--primary lp-btn--sm lp-hide-sm">
            Start free test
          </Link>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger className="lp-menu-btn" aria-label="Open menu">
              <Menu size={18} aria-hidden />
            </SheetTrigger>
            <SheetContent side="right" className="lp w-[88%] max-w-[360px] gap-0 border-0 p-0">
              <div className="lp-sheet">
                <SheetTitle asChild>
                  <div><LandingBrand /></div>
                </SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
                <nav aria-label="Mobile" className="lp-sheet__nav">
                  {SITE_NAV.map((link) => (
                    <Link key={link.href} href={link.href} onClick={close} className="lp-sheet__link">
                      {link.label}
                    </Link>
                  ))}
                  {session ? (
                    <>
                      <Link href="/blog/write" onClick={close} className="lp-sheet__link">Write a story</Link>
                      <Link href="/account" onClick={close} className="lp-sheet__link">Account settings</Link>
                    </>
                  ) : (
                    <Link href="/login" onClick={close} className="lp-sheet__link">Sign in</Link>
                  )}
                </nav>
                <div className="lp-sheet__foot">
                  <Link href="/test" onClick={close} className="lp-btn lp-btn--primary">Start free test</Link>
                  <p className="lp-small">No sign-up needed for tests or vocabulary.</p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
