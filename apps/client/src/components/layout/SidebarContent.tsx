import {
  ClipboardList,
  Database,
  FlaskConical,
  LayoutDashboard,
  Plus,
} from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useFaultDialogs } from "@/components/faults/FaultDialogProvider";
import { useFaultTickets } from "@/hooks/useFaultTickets";
import { calculateFaultStats } from "@/lib/fault-stats";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/reports", label: "Fault Reports", icon: ClipboardList, end: false },
  { to: "/laboratories", label: "Laboratories", icon: FlaskConical, end: false },
];

export function SidebarContent({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const { tickets } = useFaultTickets();
  const { openCreate } = useFaultDialogs();
  const stats = calculateFaultStats(tickets);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-[72px] shrink-0 items-center gap-3 border-b border-white/10 px-5">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          aria-label="Smart Lab dashboard home"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-[#2a8b91] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
            <FlaskConical className="size-[18px]" aria-hidden="true" />
          </span>
          <span className="leading-none">
            <span className="block text-[15px] font-semibold tracking-tight text-white">
              SmartLab
            </span>
            <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.16em] text-slate-400">
              Fault operations
            </span>
          </span>
        </Link>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5">
        <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
          Workspace
        </p>
        <nav className="mt-2 space-y-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onNavigate}
                className={({ isActive }: { isActive: boolean }) =>
                  cn(
                    "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                    isActive
                      ? "bg-white/[0.09] text-white"
                      : "text-slate-300 hover:bg-white/[0.05] hover:text-white",
                  )
                }
              >
                {({ isActive }: { isActive: boolean }) => (
                  <>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute left-0 h-5 w-[2px] rounded-full bg-[#45b9bd] transition-opacity",
                        isActive ? "opacity-100" : "opacity-0",
                      )}
                    />
                    <Icon
                      className={cn(
                        "size-[18px]",
                        isActive
                          ? "text-[#65cbd0]"
                          : "text-slate-400 group-hover:text-slate-200",
                      )}
                      aria-hidden="true"
                    />
                    <span className="flex-1">{item.label}</span>
                    {item.label === "Fault Reports" && stats.open > 0 && (
                      <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-slate-200">
                        {stats.open}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-6 px-2">
          <Button
            type="button"
            onClick={() => {
              openCreate();
              onNavigate?.();
            }}
            className="h-10 w-full justify-start gap-2 bg-[#2a8b91] text-white shadow-sm hover:bg-[#237a80] focus-visible:ring-sidebar-ring"
          >
            <Plus className="size-4" aria-hidden="true" />
            Report new fault
          </Button>
        </div>

        <div className="mt-7 px-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3.5">
            <div className="flex items-center gap-2 text-slate-200">
              <Database className="size-3.5 text-[#65cbd0]" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em]">
                Prototype data
              </p>
            </div>
            <p className="mt-2 text-[11px] leading-5 text-slate-400">
              Records live in memory for this session only. Refreshing the page
              restores the sample data.
            </p>
          </div>
        </div>
      </div>

      <div className="shrink-0 border-t border-white/10 px-5 py-4">
        <p className="text-[11px] font-medium text-slate-300">
          Smart Lab Fault Reporting
        </p>
        <p className="mt-0.5 text-[10px] text-slate-500">
          Cloud Computing Project · Frontend v0.1
        </p>
      </div>
    </div>
  );
}
