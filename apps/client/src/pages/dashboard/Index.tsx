import {
  ArrowRight,
  CircleCheck,
  ClipboardList,
  Clock3,
  Plus,
  TriangleAlert,
} from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/common/PageHeader";
import { PrototypeNotice } from "@/components/common/PrototypeNotice";
import { FaultsByLabChart } from "@/components/dashboard/FaultsByLabChart";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { StatCard } from "@/components/dashboard/StatCard";
import { useFaultDialogs } from "@/components/faults/FaultDialogProvider";
import { FaultTable } from "@/components/faults/FaultTable";
import {
  FaultTableEmpty,
  FaultTableError,
  FaultTableSkeleton,
} from "@/components/faults/FaultTableStates";
import { Button } from "@/components/ui/button";
import { useFaultTickets } from "@/hooks/useFaultTickets";
import { calculateFaultStats, summariseLabs } from "@/lib/fault-stats";

export default function DashboardPage() {
  const { tickets, labs, isLoading, error, refresh } = useFaultTickets();
  const { openCreate } = useFaultDialogs();

  const stats = useMemo(() => calculateFaultStats(tickets), [tickets]);
  const summaries = useMemo(() => summariseLabs(labs, tickets), [labs, tickets]);
  const recentTickets = tickets.slice(0, 6);

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Overview"
        title="Laboratory operations at a glance"
        description="Track technical faults across teaching laboratories and follow each report through to resolution."
        actions={
          <Button
            type="button"
            onClick={openCreate}
            className="h-10 gap-2 bg-[#2a8b91] text-white shadow-sm hover:bg-[#237a80]"
          >
            <Plus className="size-4" aria-hidden="true" />
            Report new fault
          </Button>
        }
      />

      <PrototypeNotice />

      <section aria-label="Fault statistics">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total faults"
            value={stats.total}
            hint={`Across ${labs.length} teaching laboratories`}
            icon={ClipboardList}
            tone="navy"
            loading={isLoading}
          />
          <StatCard
            label="Open faults"
            value={stats.open}
            hint="Awaiting technician triage"
            icon={TriangleAlert}
            tone="amber"
            loading={isLoading}
          />
          <StatCard
            label="In progress"
            value={stats.inProgress}
            hint="Currently under investigation"
            icon={Clock3}
            tone="blue"
            loading={isLoading}
          />
          <StatCard
            label="Resolved faults"
            value={stats.resolved}
            hint="Completed and closed reports"
            icon={CircleCheck}
            tone="green"
            loading={isLoading}
          />
        </div>
      </section>

      <section
        className="overflow-hidden rounded-xl border border-border bg-card card-shadow"
        aria-labelledby="recent-reports-heading"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4">
          <div>
            <h2
              id="recent-reports-heading"
              className="text-sm font-semibold text-slate-900"
            >
              Recent fault reports
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              The six most recently submitted incidents
            </p>
          </div>
          <Link
            to="/reports"
            className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-teal-700 transition-colors hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            View all reports
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        {isLoading ? (
          <FaultTableSkeleton rows={6} />
        ) : error ? (
          <FaultTableError message={error} onRetry={() => void refresh()} />
        ) : recentTickets.length === 0 ? (
          <FaultTableEmpty filtered={false} onCreate={openCreate} />
        ) : (
          <FaultTable tickets={recentTickets} labs={labs} />
        )}
      </section>

      <div className="grid gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          {isLoading ? (
            <div className="h-[310px] animate-pulse rounded-xl border border-border bg-white" />
          ) : (
            <FaultsByLabChart summaries={summaries} />
          )}
        </div>
        <QuickActions openCount={stats.open} />
      </div>
    </div>
  );
}
