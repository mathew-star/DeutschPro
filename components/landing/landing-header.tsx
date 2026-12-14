"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CaseSensitive,
  ChevronDown,
  ClipboardCheck,
  FileText,
  Flame,
  Headphones,
  Layers,
  LogOut,
  Menu,
  Mic,
  Newspaper,
  Route,
  PenLine,
  Settings,
  SpellCheck,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { UserNav } from "@/components/auth/user-nav";
import { DailyStreakPill } from "@/components/landing/daily-streak-pill";
import { isActivePath, isPracticePath, PRACTICE_NAV, PRIMARY_NAV } from "@/components/site/nav-links";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const PRIMARY_ICON: Record<(typeof PRIMARY_NAV)[number]["href"], LucideIcon> = {
  "/test": ClipboardCheck,
  "/vocabulary": Layers,
  "/blog": Newspaper,
  "/today": Flame,
};

const PRACTICE_ICON: Record<(typeof PRACTICE_NAV)[number]["href"], LucideIcon> = {
  "/roadmap": Route,
  "/reading": BookOpen,
  "/listening": Headphones,
  "/grammar": SpellCheck,
  "/exam": FileText,
  "/basics": CaseSensitive,
  "/challenge": Mic,
};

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
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  const close = () => setMenuOpen(false);
  const practiceActive = isPracticePath(pathname);

  const testsLink = PRIMARY_NAV[0];
  const vocabLink = PRIMARY_NAV[1];
  const blogLink = PRIMARY_NAV[2];

  async function handleSignOut() {
    await authClient.signOut();
    close();
    router.refresh();
  }

  return (
    <header className="lp-header">
      <div className="lp-container lp-header__bar">
        <div className="lp-header__start">
          <LandingBrand />
        </div>

        <nav aria-label="Main" className="lp-nav">
          {[testsLink, vocabLink].map((link) => {
            const active = isActivePath(pathname, link.match);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn("lp-nav__link", active && "is-active")}
              >
                {link.label}
              </Link>
            );
          })}

          <DropdownMenu>
            <DropdownMenuTrigger
              type="button"
              className={cn("lp-nav__link lp-nav__trigger", practiceActive && "is-active")}
              data-active={practiceActive ? "true" : undefined}
            >
              <span>Practice</span>
              <ChevronDown size={14} className="lp-nav__chevron" aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="center"
              sideOffset={10}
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
                        <strong>{item.label}</strong>
                        <span>{item.description}</span>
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
            {blogLink.label}
          </Link>
        </nav>

        <div className="lp-header__end">
          <DailyStreakPill />
          {isPending ? (
            <span aria-hidden className="lp-nav__auth-skeleton lp-hide-sm" />
          ) : session ? (
            <UserNav variant="paper" />
          ) : (
            <Link
              href="/login"
              aria-current={pathname === "/login" ? "page" : undefined}
              className={cn("lp-nav__link lp-hide-sm", pathname === "/login" && "is-active")}
            >
              Sign in
            </Link>
          )}

          <Link href="/test" className="lp-btn lp-btn--primary lp-btn--sm lp-hide-sm">
            Start free test
          </Link>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger className="lp-menu-btn" aria-label="Open menu">
              <Menu size={19} aria-hidden />
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              className="lp w-[88%] max-w-[360px] gap-0 border-0 p-0"
            >
              <div className="lp-sheet">
                <div className="lp-sheet__head">
                  <SheetTitle asChild>
                    <div>
                      <LandingBrand onClick={close} />
                    </div>
                  </SheetTitle>
                  <SheetDescription className="sr-only">Site navigation</SheetDescription>
                  <SheetClose className="lp-sheet__close" aria-label="Close menu">
                    <X size={18} aria-hidden />
                  </SheetClose>
                </div>

                <div className="lp-sheet__body">
                  <div className="lp-sheet__group">
                    <p className="lp-sheet__label">Explore</p>
                    <nav aria-label="Mobile" className="lp-sheet__nav">
                      {PRIMARY_NAV.map((link) => {
                        const Icon = PRIMARY_ICON[link.href];
                        const active = isActivePath(pathname, link.match);
                        return (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={close}
                            aria-current={active ? "page" : undefined}
                            className={cn("lp-sheet__link", active && "is-active")}
                          >
                            <Icon size={17} className="lp-sheet__icon" aria-hidden />
                            <span>{link.label}</span>
                          </Link>
                        );
                      })}
                    </nav>
                  </div>

                  <div className="lp-sheet__group">
                    <p className="lp-sheet__label">Practice &amp; Exam</p>
                    <nav aria-label="Practice" className="lp-sheet__nav">
                      {PRACTICE_NAV.map((item) => {
                        const Icon = PRACTICE_ICON[item.href];
                        const active = isActivePath(pathname, item.match);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={close}
                            aria-current={active ? "page" : undefined}
                            className={cn("lp-sheet__link lp-sheet__link--sub", active && "is-active")}
                          >
                            <Icon size={17} className="lp-sheet__icon" aria-hidden />
                            <span className="lp-sheet__link-copy">
                              <strong>{item.label}</strong>
                              <span>{item.description}</span>
                            </span>
                          </Link>
                        );
                      })}
                    </nav>
                  </div>

                  <div className="lp-sheet__group">
                    <p className="lp-sheet__label">Account</p>
                    {session ? (
                      <div className="lp-sheet__account">
                        <div className="lp-sheet__user">
                          <strong>{session.user.name}</strong>
                          {session.user.username ? <span>@{session.user.username}</span> : null}
                        </div>
                        <div className="lp-sheet__nav">
                          {session.user.username ? (
                            <Link href={`/u/${session.user.username}`} onClick={close} className="lp-sheet__link">
                              <UserRound size={17} className="lp-sheet__icon" aria-hidden />
                              <span>Public profile</span>
                            </Link>
                          ) : null}
                          <Link href="/blog/write" onClick={close} className="lp-sheet__link">
                            <PenLine size={17} className="lp-sheet__icon" aria-hidden />
                            <span>Write a story</span>
                          </Link>
                          <Link href="/blog/my-posts" onClick={close} className="lp-sheet__link">
                            <FileText size={17} className="lp-sheet__icon" aria-hidden />
                            <span>My posts</span>
                          </Link>
                          <Link href="/account" onClick={close} className="lp-sheet__link">
                            <Settings size={17} className="lp-sheet__icon" aria-hidden />
                            <span>Account settings</span>
                          </Link>
                          <button type="button" onClick={handleSignOut} className="lp-sheet__link lp-sheet__signout">
                            <LogOut size={17} className="lp-sheet__icon" aria-hidden />
                            <span>Sign out</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="lp-sheet__auth-grid">
                        <Link href="/login" onClick={close} className="lp-btn lp-btn--secondary lp-btn--sm">
                          Sign in
                        </Link>
                        <Link href="/signup" onClick={close} className="lp-btn lp-btn--secondary lp-btn--sm">
                          Create account
                        </Link>
                      </div>
                    )}
                  </div>
                </div>

                <div className="lp-sheet__foot">
                  <Link href="/test" onClick={close} className="lp-btn lp-btn--primary">
                    <span>Start free test</span>
                    <ArrowRight size={16} aria-hidden />
                  </Link>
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
