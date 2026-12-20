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
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { BottomSheet } from "@/components/landing/bottom-sheet";
import { InstallSheetRow } from "@/components/pwa/install-app";
import { cn } from "@/lib/utils";
import { homeText, type HomeKey } from "@/components/landing/home-text";
import { navDescription, navLabel } from "@/components/landing/nav-text";
import { useSiteLang } from "@/lib/public/site-lang";
import type { SiteLang } from "@/lib/public/site-langs";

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
  const lang = useSiteLang();
  const t = (key: HomeKey) => homeText(key, lang);

  if (isFocusedTaskPath(pathname)) return null;

  const close = () => setOpenSheet(null);
  const sheetProps = (name: SheetName) => ({
    open: openSheet === name,
    onOpenChange: (open: boolean) => setOpenSheet(open ? name : null),
  });

  return (
    <nav aria-label="App" className="lp lp-tabbar" lang={lang === "en" ? undefined : lang}>
      <TabLink href="/today" label={t("nav.today")} icon={Flame} active={isActivePath(pathname, "/today")} />
      <TabLink href="/test" label={t("nav.tests")} icon={ClipboardCheck} active={isActivePath(pathname, "/test")} />

      <Sheet {...sheetProps("practice")}>
        <SheetTrigger className={cn("lp-tabbar__item", isPracticePath(pathname) && "is-active")}>
          <TabIcon icon={GraduationCap} />
          <span>{t("nav.practice")}</span>
        </SheetTrigger>
        <BottomSheet title={t("nav.practiceSheet")} description={t("nav.practiceSheetDesc")}>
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
                    <strong>{navLabel(item, lang)}</strong>
                    <span>{navDescription(item, lang)}</span>
                  </span>
                </Link>
              );
            })}
          </nav>
        </BottomSheet>
      </Sheet>

      <TabLink href="/vocabulary" label={t("nav.words")} icon={Layers} active={isActivePath(pathname, "/vocabulary")} />

      <Sheet {...sheetProps("more")}>
        <SheetTrigger className={cn("lp-tabbar__item", isMorePath(pathname) && "is-active")}>
          <TabIcon icon={MoreHorizontal} />
          <span>{t("nav.more")}</span>
        </SheetTrigger>
        <BottomSheet title={t("nav.more")} description={t("nav.moreDesc")}>
          <MoreSheetBody pathname={pathname} onNavigate={close} lang={lang} />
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

function MoreSheetBody({ pathname, onNavigate, lang }: { pathname: string; onNavigate: () => void; lang: SiteLang }) {
  const t = (key: HomeKey) => homeText(key, lang);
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
      <InstallSheetRow onNavigate={onNavigate} />

      <div className="lp-sheet__group">
        <p className="lp-sheet__label">{t("nav.community")}</p>
        <div className="lp-sheet__nav">
          {link("/blog", t("nav.stories"), Newspaper)}
          {link("/about", t("nav.about"), Info)}
        </div>
      </div>

      <div className="lp-sheet__group">
        <p className="lp-sheet__label">{t("nav.account")}</p>
        {session ? (
          <div className="lp-sheet__account">
            <div className="lp-sheet__user">
              <strong>{session.user.name}</strong>
              {session.user.username ? <span>@{session.user.username}</span> : null}
            </div>
            <div className="lp-sheet__nav">
              {session.user.username ? link(`/u/${session.user.username}`, t("nav.profile"), UserRound) : null}
              {link("/blog/write", t("nav.write"), PenLine)}
              {link("/blog/my-posts", t("nav.myPosts"), FileText)}
              {link("/account", t("nav.settings"), Settings)}
              <button type="button" onClick={handleSignOut} className="lp-sheet__link lp-sheet__signout">
                <LogOut size={18} className="lp-sheet__icon" aria-hidden />
                <span>{t("nav.signout")}</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="lp-small lp-sheet__note">
              {t("nav.accountNote")}
            </p>
            <div className="lp-sheet__auth-grid">
              <Link href="/login" onClick={onNavigate} className="lp-btn lp-btn--secondary lp-btn--sm">
                {t("nav.signin")}
              </Link>
              <Link href="/signup" onClick={onNavigate} className="lp-btn lp-btn--secondary lp-btn--sm">
                {t("nav.signup")}
              </Link>
            </div>
          </>
        )}
      </div>

      <Link href="/test" onClick={onNavigate} className="lp-btn lp-btn--primary">
        <span>{t("sticky.test")}</span>
        <ArrowRight size={16} aria-hidden />
      </Link>
    </>
  );
}
