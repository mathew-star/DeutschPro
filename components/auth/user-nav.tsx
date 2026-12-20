"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, PenLine, Settings, UserRound, FileText } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { isAdminRole } from "@/lib/types/roles";
import { t } from "@/lib/design/tokens";
import { cn } from "@/lib/utils";
import { useSiteLang } from "@/lib/public/site-lang";
import { phrase } from "@/lib/public/phrases";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? `${parts[0]?.[0] ?? ""}${parts.at(-1)?.[0] ?? ""}` : name.slice(0, 2);
  return letters.toUpperCase() || "?";
}

/**
 * Header account control. Reads the session on the client so public pages
 * stay statically rendered. The admin link is only a convenience — the admin
 * area authorizes on the server regardless.
 */
export function UserNav({ variant = "ink" }: { variant?: "ink" | "paper" }) {
  const router = useRouter();
  const lang = useSiteLang();
  const { data: session, isPending } = authClient.useSession();
  const isPaper = variant === "paper";
  const muted = variant === "ink" ? t.fog : t.graphite;

  if (isPending) {
    return (
      <span
        aria-hidden
        className={cn("inline-block shrink-0", isPaper ? "h-9 w-9 rounded-[10px] bg-[#F5F5F1]" : "h-8 w-8")}
      />
    );
  }

  if (!session) {
    return (
      <Link
        href="/login"
        className={cn(
          "whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.1em] transition-colors",
          isPaper ? "hover:text-[#191919]" : "hover:text-[#F4F1E9]"
        )}
        style={{ color: muted, fontFamily: isPaper ? undefined : "var(--font-plex-mono), monospace" }}
      >
        Sign in
      </Link>
    );
  }

  const { name, username, role } = session.user;
  const isAdmin = typeof role === "string" && isAdminRole(role);

  async function signOut() {
    await authClient.signOut();
    router.refresh();
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "flex shrink-0 items-center justify-center text-[12px] font-semibold outline-none transition-opacity hover:opacity-90 focus-visible:ring-2",
          isPaper ? "h-9 w-9 rounded-[10px]" : "h-8 w-8"
        )}
        style={{ background: t.signal, color: t.prose }}
        aria-label={phrase("Account menu for {name}", lang, { name })}
      >
        {initials(name)}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className={cn("w-56", isPaper ? "rounded-xl border-[#EAEAE5] p-1.5 shadow-lg" : "rounded-none")}
      >
        <DropdownMenuLabel className="font-normal">
          <span className="block truncate text-[13px] font-semibold">{name}</span>
          {username ? (
            <span className="block truncate text-[12px] text-muted-foreground">@{username}</span>
          ) : null}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {username ? (
          <DropdownMenuItem asChild>
            <Link href={`/u/${username}`}>
              <UserRound className="size-4" /> {phrase("Public profile", lang)}
            </Link>
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuItem asChild>
          <Link href="/blog/write">
            <PenLine className="size-4" /> {phrase("Write a story", lang)}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/blog/my-posts">
            <FileText className="size-4" /> {phrase("My posts", lang)}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/account">
            <Settings className="size-4" /> {phrase("Account settings", lang)}
          </Link>
        </DropdownMenuItem>
        {isAdmin ? (
          <DropdownMenuItem asChild>
            <Link href="/admin">
              <LayoutDashboard className="size-4" /> {phrase("Admin panel", lang)}
            </Link>
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={signOut}>
          <LogOut className="size-4" /> {phrase("Sign out", lang)}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
