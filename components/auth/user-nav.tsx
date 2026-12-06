"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, PenLine, Settings, UserRound, FileText } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { isAdminRole } from "@/lib/types/roles";
import { t } from "@/lib/design/tokens";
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
  const { data: session, isPending } = authClient.useSession();
  const muted = variant === "ink" ? t.fog : t.graphite;

  if (isPending) {
    return <span aria-hidden className="inline-block h-8 w-8" />;
  }

  if (!session) {
    return (
      <Link
        href="/login"
        className="text-[12px] font-medium uppercase tracking-[0.1em] transition-colors hover:text-[#F4F1E9]"
        style={{ color: muted, fontFamily: "var(--font-plex-mono), monospace" }}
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
        className="flex h-8 w-8 items-center justify-center text-[12px] font-semibold outline-none focus-visible:ring-2"
        style={{ background: t.signal, color: t.prose }}
        aria-label={`Account menu for ${name}`}
      >
        {initials(name)}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 rounded-none">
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
              <UserRound className="size-4" /> Public profile
            </Link>
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuItem asChild>
          <Link href="/blog/write">
            <PenLine className="size-4" /> Write a story
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/blog/my-posts">
            <FileText className="size-4" /> My posts
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/account">
            <Settings className="size-4" /> Account settings
          </Link>
        </DropdownMenuItem>
        {isAdmin ? (
          <DropdownMenuItem asChild>
            <Link href="/admin">
              <LayoutDashboard className="size-4" /> Admin panel
            </Link>
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={signOut}>
          <LogOut className="size-4" /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
