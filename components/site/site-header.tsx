"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { t } from "@/lib/design/tokens";
import { UserNav } from "@/components/auth/user-nav";
import { BrandMark } from "@/components/site/brand-mark";
import { isActivePath, SITE_NAV } from "@/components/site/nav-links";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const mono = { fontFamily: "var(--font-plex-mono), monospace" };

/**
 * The single site header for every public page (landing, tests, vocabulary,
 * blog, profiles, account, auth). Session state is read client-side so pages
 * stay statically rendered.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = authClient.useSession();
  const strip = useRef<HTMLElement>(null);

  // Keep the current page's link in view in the scrollable row on phones.
  useEffect(() => {
    const row = strip.current;
    const active = row?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!row || !active) return;
    row.scrollLeft = active.offsetLeft - (row.clientWidth - active.offsetWidth) / 2;
  }, [pathname]);

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: "rgba(21,23,27,0.94)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: `1px solid ${t.lineOnInk}`,
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <BrandMark />

        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          {SITE_NAV.map((link) => {
            const active = isActivePath(pathname, link.match);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className="relative whitespace-nowrap py-1 text-[12px] font-medium uppercase tracking-[0.1em] transition-colors hover:text-[#F4F1E9]"
                style={{ ...mono, color: active ? t.prose : t.fog }}
              >
                {link.label}
                <span
                  aria-hidden
                  className="absolute -bottom-[21px] left-0 right-0 h-[2px] transition-opacity"
                  style={{ background: t.signal, opacity: active ? 1 : 0 }}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <UserNav />
          </div>
          <Link
            href="/test"
            className="hidden items-center gap-1.5 px-4 py-2 text-[13px] font-semibold transition-colors hover:bg-[#AD3A15] md:flex"
            style={{ background: t.signal, color: t.prose }}
          >
            Start free test
            <ArrowRight size={14} aria-hidden />
          </Link>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              className="flex h-10 w-10 items-center justify-center xl:hidden"
              style={{ color: t.prose, border: `1px solid ${t.lineOnInk}` }}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[88%] max-w-[340px] gap-0 rounded-none border-0 p-0"
              style={{ background: t.paper, color: t.ink }}
            >
              <div className="px-6 py-5" style={{ borderBottom: `1px solid ${t.line}` }}>
                <SheetTitle className="text-[11px] font-normal uppercase" style={{ ...mono, color: t.graphite }}>
                  Menu · WortSchicht
                </SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
              </div>

              <nav aria-label="Mobile" className="flex flex-col px-4 py-2">
                {SITE_NAV.map((link, i) => {
                  const active = isActivePath(pathname, link.match);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="flex items-center justify-between px-2 py-4 text-[16px] font-medium"
                      style={{ borderBottom: `1px solid ${t.line}`, color: active ? t.signal : t.ink }}
                    >
                      {link.label}
                      <span className="text-[11px]" style={{ ...mono, color: t.graphite }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-2 flex flex-col px-4">
                {session ? (
                  <>
                    <p className="px-2 pb-1 pt-3 text-[11px] uppercase" style={{ ...mono, color: t.graphite }}>
                      Signed in as {session.user.name}
                    </p>
                    {[
                      session.user.username
                        ? { href: `/u/${session.user.username}`, label: "Public profile" }
                        : null,
                      { href: "/blog/write", label: "Write a story" },
                      { href: "/blog/my-posts", label: "My posts" },
                      { href: "/account", label: "Account settings" },
                    ]
                      .filter((l): l is { href: string; label: string } => l !== null)
                      .map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          onClick={() => setMenuOpen(false)}
                          className="px-2 py-3 text-[15px]"
                          style={{ color: t.ink }}
                        >
                          {l.label}
                        </Link>
                      ))}
                    <button
                      type="button"
                      onClick={async () => {
                        await authClient.signOut();
                        setMenuOpen(false);
                      }}
                      className="px-2 py-3 text-left text-[15px]"
                      style={{ color: t.graphite }}
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-3 px-2 py-4">
                    <Link
                      href="/login"
                      onClick={() => setMenuOpen(false)}
                      className="flex justify-center py-3 text-[14px] font-semibold"
                      style={{ color: t.ink, border: `1px solid ${t.ink}` }}
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/signup"
                      onClick={() => setMenuOpen(false)}
                      className="flex justify-center py-3 text-[14px] font-semibold"
                      style={{ background: t.ink, color: t.prose }}
                    >
                      Create account
                    </Link>
                  </div>
                )}
              </div>

              <div className="mt-auto p-5">
                <Link
                  href="/test"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 py-3.5 text-[14px] font-semibold"
                  style={{ background: t.signal, color: t.prose }}
                >
                  Start free test <ArrowRight size={16} aria-hidden />
                </Link>
                <p className="mt-3 text-center text-[11px]" style={{ ...mono, color: t.graphite }}>
                  No sign-up needed for tests or vocabulary
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      {/* Below xl the links sit in a scrollable second row, so they stay visible on phones and tablets. */}
      <nav
        ref={strip}
        aria-label="Sections"
        className="xl:hidden overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ borderTop: `1px solid ${t.lineOnInk}` }}
      >
        <div className="mx-auto flex w-max min-w-full max-w-6xl items-center gap-6 px-5 sm:px-8">
          {SITE_NAV.map((link) => {
            const active = isActivePath(pathname, link.match);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className="relative whitespace-nowrap py-3 text-[11px] font-medium uppercase tracking-[0.1em]"
                style={{ ...mono, color: active ? t.prose : t.fog }}
              >
                {link.label}
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 right-0 h-[2px]"
                  style={{ background: t.signal, opacity: active ? 1 : 0 }}
                />
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
