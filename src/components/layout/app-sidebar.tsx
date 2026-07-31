import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Brain,
  Building2,
  FileBarChart,
  HelpCircle,
  LayoutDashboard,
  MessageSquare,
  Settings,
  ShieldCheck,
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
  useSidebar,
} from "@/components/ui/sidebar";

export const NAV_ITEMS = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard, group: "Overview" },
  { title: "Properties", url: "/properties", icon: Building2, group: "Revenue" },
  { title: "AI Predictions", url: "/predictions", icon: Brain, group: "Revenue" },
  { title: "Analytics", url: "/analytics", icon: BarChart3, group: "Revenue" },
  { title: "SMS Notifications", url: "/sms", icon: MessageSquare, group: "Interventions" },
  { title: "Reports", url: "/reports", icon: FileBarChart, group: "Interventions" },
  { title: "Settings", url: "/settings", icon: Settings, group: "System" },
  { title: "Help", url: "/help", icon: HelpCircle, group: "System" },
] as const;

const GROUPS = ["Overview", "Revenue", "Interventions", "System"] as const;

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (r) => r.location.pathname });

  return (
    <Sidebar collapsible="icon" className="border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border/70 px-3 py-4">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <ShieldCheck className="size-5" />
          </span>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-sidebar-foreground">GVMC Revenue</p>
              <p className="truncate text-[11px] text-sidebar-foreground/60">Default Early Intervention</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-1.5">
        {GROUPS.map((group) => (
          <SidebarGroup key={group}>
            {!collapsed && (
              <SidebarGroupLabel className="text-[10px] uppercase tracking-widest text-sidebar-foreground/50">
                {group}
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {NAV_ITEMS.filter((i) => i.group === group).map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton asChild isActive={pathname === item.url} tooltip={item.title}>
                      <Link to={item.url} className="flex items-center gap-2.5">
                        <item.icon className="size-4 shrink-0" />
                        {!collapsed && <span className="truncate">{item.title}</span>}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border/70 p-3">
        {!collapsed && (
          <p className="text-[11px] leading-relaxed text-sidebar-foreground/55">
            Greater Visakhapatnam Municipal Corporation
            <br />
            Build 2.4.0 · HackYatra
          </p>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
