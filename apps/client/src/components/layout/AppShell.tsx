import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { SidebarContent } from "@/components/layout/SidebarContent";
import { Topbar } from "@/components/layout/Topbar";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/reports": "Fault Reports",
  "/laboratories": "Laboratories",
};

export function AppShell() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const title = pageTitles[location.pathname] ?? "Page not found";

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-page">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[260px] bg-sidebar lg:block">
        <SidebarContent />
      </aside>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          className="w-[280px] border-r-0 bg-sidebar p-0 text-sidebar-foreground [&>button]:text-white/70 [&>button:hover]:text-white"
        >
          <SheetTitle className="sr-only">Main navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Navigate between the dashboard, fault reports and laboratories.
          </SheetDescription>
          <SidebarContent
            onNavigate={() => {
              setMobileOpen(false);
            }}
          />
        </SheetContent>
      </Sheet>

      <div className="flex min-h-screen flex-col lg:pl-[260px]">
        <Topbar
          title={title}
          onOpenMenu={() => {
            setMobileOpen(true);
          }}
        />
        <main
          id="main-content"
          className="mx-auto w-full max-w-[1500px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
        >
          <Outlet />
        </main>
        <footer className="mx-auto flex w-full max-w-[1500px] flex-wrap items-center justify-between gap-2 px-4 pb-6 text-[11px] text-slate-400 sm:px-6 lg:px-8">
          <span>Smart Lab Fault Reporting &amp; Tracking System</span>
          <span>Academic frontend prototype · Sample data only</span>
        </footer>
      </div>
    </div>
  );
}
