import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, ChevronRight, LogOut, Moon, Search, Sun, User, UserCog } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/lib/theme-provider";
import { NAV_ITEMS } from "./app-sidebar";

const NOTIFICATIONS = [
  { title: "148 critical-risk assessments flagged today", time: "12 min ago" },
  { title: "Bulk SMS campaign W-14 completed (412 delivered)", time: "1 hr ago" },
  { title: "Ward 07 collection efficiency dropped below 70%", time: "3 hrs ago" },
];

export function Topbar() {
  const { theme, toggleTheme } = useTheme();
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const current = NAV_ITEMS.find((i) => i.url === pathname);

  return (
    <header className="sticky top-0 z-30 border-b bg-card/85 backdrop-blur supports-[backdrop-filter]:bg-card/70">
      <div className="flex h-14 items-center gap-2 px-3 sm:px-4">
        <SidebarTrigger className="shrink-0" />

        <nav aria-label="Breadcrumb" className="hidden items-center gap-1 text-sm text-muted-foreground md:flex">
          <Link to="/dashboard" className="transition-colors hover:text-foreground">
            GVMC
          </Link>
          <ChevronRight className="size-3.5" />
          <span className="font-medium text-foreground">{current?.title ?? "Overview"}</span>
        </nav>

        <div className="relative ml-auto hidden w-full max-w-xs sm:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search assessment, owner, ward…"
            className="h-9 pl-8"
            aria-label="Global search"
          />
        </div>

        <div className="ml-auto flex items-center gap-1 sm:ml-0">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
                <Bell className="size-4" />
                <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-destructive ring-2 ring-card" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {NOTIFICATIONS.map((n) => (
                <DropdownMenuItem key={n.title} className="flex-col items-start gap-0.5 py-2">
                  <span className="text-sm leading-snug">{n.title}</span>
                  <span className="text-xs text-muted-foreground">{n.time}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="ml-1 flex items-center gap-2 rounded-full p-0.5 outline-none ring-ring focus-visible:ring-2">
                <Avatar className="size-8">
                  <AvatarFallback className="bg-primary text-xs font-semibold text-primary-foreground">
                    RK
                  </AvatarFallback>
                </Avatar>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="flex flex-col">
                <span>R. Krishna Rao</span>
                <span className="text-xs font-normal text-muted-foreground">Deputy Commissioner, Revenue</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/settings">
                  <User className="mr-2 size-4" /> Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/settings">
                  <UserCog className="mr-2 size-4" /> Account settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/">
                  <LogOut className="mr-2 size-4" /> Sign out
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

export function AppFooter() {
  return (
    <footer className="border-t bg-card/50 px-4 py-4 text-xs text-muted-foreground">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p>© 2026 Greater Visakhapatnam Municipal Corporation · Revenue Department</p>
        <p>Property Tax Default Early Intervention System · v2.4.0</p>
      </div>
    </footer>
  );
}
