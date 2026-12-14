"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CaseSensitive,
  ClipboardCheck,
  FileText,
  Flame,
  GraduationCap,
  Headphones,
  Info,
  Layers,
  LogOut,
  Mic,
  MoreHorizontal,
  Newspaper,
  PenLine,
  Route,
  Settings,
  SpellCheck,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { authClient } from "@/lib/auth/client";
import {
  isActivePath,
  isFocusedTaskPath,
  isMorePath,
  isPracticePath,
  PRACTICE_NAV,
} from "@/components/site/nav-links";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export const PRACTICE_ICON: Record<(typeof PRACTICE_NAV)[number]["href"], LucideIcon> = {
  "/roadmap": Route,
  "/reading": BookOpen,
  "/listening": Headphones,
  "/grammar": SpellCheck,
  "/exam": FileText,
  "/basics": CaseSensitive,
  "/challenge": Mic,
};

type SheetName = "practice" | "more";

/**
 * Phone-only bottom tab bar (hidden from 52rem up, where the header nav shows).
 * Practice and More open bottom sheets so every destination stays one thumb away.
 */
export function MobileTabBar() {
  const pathname = usePathname() ?? "";
  const [openSheet, setOpenSheet] = useState<SheetName | null>(null);

  if (isFocusedTaskPath(pathname)) return null;

  const close = () => setOpenSheet(null);
  const sheetProps = (name: SheetName) => ({
    open: openSheet === name,
    onOpenChange: (open: boolean) => setOpenSheet(open ? name : null),
  });

  return (
    <nav aria-label="App" className="lp lp-tabbar">
      <TabLink href="/today" label="Today" icon={Flame} active={isActivePath(pathname, "/today")} />
      <TabLink href="/test" label="Tests" icon={ClipboardCheck} active={isActivePath(pathname, "/test")} />

      <Sheet {...sheetProps("practice")}>
        <SheetTrigger className={cn("lp-tabbar__item", isPracticePath(pathname) && "is-active")}>
          <TabIcon icon={GraduationCap} />
          <span>Practice</span>
        </SheetTrigger>
        <BottomSheet title="Practice & exam" description="Reading, listening, grammar and exam practice">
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
                  <Icon size={18} className="lp-sheet__icon" aria-hidden />
                  <span className="lp-sheet__link-copy">
                    <strong>{item.label}</strong>
                    <span>{item.description}</span>
                  </span>
                </Link>
              );
            })}
          </nav>
        </BottomSheet>
      </Sheet>

      <TabLink href="/vocabulary" label="Words" icon={Layers} active={isActivePath(pathname, "/vocabulary")} />

      <Sheet {...sheetProps("more")}>
        <SheetTrigger className={cn("lp-tabbar__item", isMorePath(pathname) && "is-active")}>
          <TabIcon icon={MoreHorizontal} />
          <span>More</span>
        </SheetTrigger>
        <BottomSheet title="More" description="Community stories and your account">
          <MoreSheetBody pathname={pathname} onNavigate={close} />
        </BottomSheet>
      </Sheet>
    </nav>
  );
}

function TabIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="lp-tabbar__icon" aria-hidden>
      <Icon size={21} strokeWidth={2} />
    </span>
  );
}

function TabLink({ href, label, icon, active }: { href: string; label: string; icon: LucideIcon; active: boolean }) {
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={cn("lp-tabbar__item", active && "is-active")}>
      <TabIcon icon={icon} />
      <span>{label}</span>
    </Link>
  );
}

function BottomSheet({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <SheetContent side="bottom" showCloseButton={false} className="lp lp-bottom-sheet gap-0 border-0 p-0">
      <div className="lp-sheet">
        <div className="lp-sheet__grip" aria-hidden />
        <div className="lp-sheet__head">
          <SheetTitle className="lp-bottom-sheet__title">{title}</SheetTitle>
          <SheetDescription className="sr-only">{description}</SheetDescription>
          <SheetClose className="lp-sheet__close" aria-label="Close">
            <X size={18} aria-hidden />
          </SheetClose>
        </div>
        <div className="lp-sheet__body">{children}</div>
      </div>
    </SheetContent>
  );
}

function MoreSheetBody({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();

  async function handleSignOut() {
    await authClient.signOut();
    onNavigate();
    router.refresh();
  }

  const link = (href: string, label: string, Icon: LucideIcon) => {
    const active = isActivePath(pathname, href);
    return (
      <Link
        href={href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cn("lp-sheet__link", active && "is-active")}
      >
        <Icon size={18} className="lp-sheet__icon" aria-hidden />
        <span>{label}</span>
      </Link>
    );
  };

  return (
    <>
      <div className="lp-sheet__group">
        <p className="lp-sheet__label">Community</p>
        <div className="lp-sheet__nav">
          {link("/blog", "Stories from workers", Newspaper)}
          {link("/about", "About WortSchicht", Info)}
        </div>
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
              {session.user.username ? link(`/u/${session.user.username}`, "Public profile", UserRound) : null}
              {link("/blog/write", "Write a story", PenLine)}
              {link("/blog/my-posts", "My posts", FileText)}
              {link("/account", "Account settings", Settings)}
              <button type="button" onClick={handleSignOut} className="lp-sheet__link lp-sheet__signout">
                <LogOut size={18} className="lp-sheet__icon" aria-hidden />
                <span>Sign out</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="lp-small lp-sheet__note">
              An account is only for writing and commenting on stories. Tests and vocabulary never need one.
            </p>
            <div className="lp-sheet__auth-grid">
              <Link href="/login" onClick={onNavigate} className="lp-btn lp-btn--secondary lp-btn--sm">
                Sign in
              </Link>
              <Link href="/signup" onClick={onNavigate} className="lp-btn lp-btn--secondary lp-btn--sm">
                Create account
              </Link>
            </div>
          </>
        )}
      </div>

      <Link href="/test" onClick={onNavigate} className="lp-btn lp-btn--primary">
        <span>Start free test</span>
        <ArrowRight size={16} aria-hidden />
      </Link>
    </>
  );
}
