"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Briefcase,
  FileText,
  HelpCircle,
  LayoutDashboard,
  Settings,
  CalendarDays,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/admin/user-menu";
import { ADMIN_NAV_ITEMS } from "@/lib/admin/constants";
import "./mobile.css";

const iconMap = {
  LayoutDashboard,
  HelpCircle,
  Briefcase,
  BookOpen,
  FileText,
  BarChart3,
  CalendarDays,
  Settings,
} as const;

export interface AdminShellUser {
  email: string;
  username: string;
  role: string;
}

function AdminSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border px-4 py-4">
        <Link href="/admin" className="flex items-center gap-2.5">
          <span className="flex size-9 shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl bg-primary" aria-hidden>
            <span className="h-1 w-5 rounded-full bg-white" />
            <span className="ml-1.5 h-1 w-5 rounded-full bg-white" />
            <span className="mr-2 h-1 w-3.5 rounded-full bg-[#FF633D]" />
          </span>
          <span className="flex flex-col gap-0.5 leading-none">
            <span className="text-sm font-semibold tracking-tight">
              WortSchicht
            </span>
            <span className="text-xs text-muted-foreground">Admin Panel</span>
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {ADMIN_NAV_ITEMS.map((item) => {
                const Icon = iconMap[item.icon as keyof typeof iconMap];
                const isActive =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <Link href={item.href}>
                        <Icon />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-4">
        <p className="text-xs text-muted-foreground">
          WortSchicht · Admin
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}

function usePageTitle() {
  const pathname = usePathname();
  const match = [...ADMIN_NAV_ITEMS]
    .sort((a, b) => b.href.length - a.href.length)
    .find((item) =>
      item.href === "/admin"
        ? pathname === "/admin"
        : pathname.startsWith(item.href)
    );
  return match?.label ?? "Administration";
}

function AdminHeader({ user }: { user: AdminShellUser }) {
  const title = usePageTitle();

  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-1 h-4" />
      <span className="text-sm font-semibold">{title}</span>
      <div className="ml-auto flex items-center gap-1">
        <ThemeToggle />
        <Separator orientation="vertical" className="mx-1 h-4" />
        <UserMenu
          email={user.email}
          username={user.username}
          role={user.role}
        />
      </div>
    </header>
  );
}

export function AdminShell({
  user,
  children,
}: {
  user: AdminShellUser;
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider className="admin-shell">
      <AdminSidebar />
      <SidebarInset>
        <AdminHeader user={user} />
        <div className="mx-auto w-full min-w-0 max-w-7xl flex-1 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:p-6 lg:p-8">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
