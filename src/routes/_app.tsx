import { Outlet, createFileRoute } from "@tanstack/react-router";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppFooter, Topbar } from "@/components/layout/topbar";
import { ThemeProvider } from "@/lib/theme-provider";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

function AppLayout() {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <div className="flex min-h-screen w-full">
          <AppSidebar />
          <SidebarInset className="flex min-w-0 flex-1 flex-col">
            <Topbar />
            <main className="flex-1 px-3 py-5 sm:px-5 lg:px-6">
              <Outlet />
            </main>
            <AppFooter />
          </SidebarInset>
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
}
