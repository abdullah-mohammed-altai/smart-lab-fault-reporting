import {
  ArrowDownWideNarrow,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { PageHeader } from "@/components/common/PageHeader";
import { PrototypeNotice } from "@/components/common/PrototypeNotice";
import { useFaultDialogs } from "@/components/faults/FaultDialogProvider";
import { FaultTable } from "@/components/faults/FaultTable";
import {
  FaultTableEmpty,
  FaultTableError,
  FaultTableSkeleton,
} from "@/components/faults/FaultTableStates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFaultTickets } from "@/hooks/useFaultTickets";
import {
  countActiveFilters,
  filterFaultTickets,
} from "@/lib/fault-stats";
import {
  FAULT_PRIORITIES,
  FAULT_STATUSES,
  type FaultFilters,
  type FaultPriority,
  type FaultStatus,
} from "@/types";

function isFaultStatus(value: string | null): value is FaultStatus {
  return value !== null && FAULT_STATUSES.includes(value as FaultStatus);
}

function isFaultPriority(value: string | null): value is FaultPriority {
  return value !== null && FAULT_PRIORITIES.includes(value as FaultPriority);
}

export default function FaultReportsPage() {
  const { tickets, labs, isLoading, error, refresh } = useFaultTickets();
  const { openCreate } = useFaultDialogs();
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: FaultFilters = useMemo(() => {
    const status = searchParams.get("status");
    const priority = searchParams.get("priority");
    return {
      query: searchParams.get("q") ?? "",
      labCode: searchParams.get("lab") ?? "all",
      status: isFaultStatus(status) ? status : "all",
      priority: isFaultPriority(priority) ? priority : "all",
    };
  }, [searchParams]);

  const filteredTickets = useMemo(
    () => filterFaultTickets(tickets, labs, filters),
    [tickets, labs, filters],
  );
  const activeFilters = countActiveFilters(filters);

  function updateFilter(
    key: "q" | "lab" | "status" | "priority",
    value: string,
  ) {
    const next = new URLSearchParams(searchParams);
    const isDefault =
      value === "all" || (key === "q" && value.trim().length === 0);
    if (isDefault) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  }

  function clearFilters() {
    setSearchParams(new URLSearchParams(), { replace: true });
  }

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Fault management"
        title="Fault report register"
        description="Search, filter and update every laboratory incident from one working list."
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

      <section
        className="rounded-xl border border-border bg-card card-shadow"
        aria-label="Filter fault reports"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 text-slate-400" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-slate-900">Filter reports</h2>
            {activeFilters > 0 && (
              <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-700">
                {activeFilters} active
              </span>
            )}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            disabled={activeFilters === 0}
            className="gap-1.5 text-xs text-slate-500"
          >
            <X className="size-3.5" aria-hidden="true" />
            Clear filters
          </Button>
        </div>

        <div className="grid gap-3 px-5 py-4 sm:grid-cols-2 xl:grid-cols-[minmax(240px,1fr)_230px_170px_170px]">
          <div className="space-y-1.5">
            <Label
              htmlFor="report-search"
              className="text-[11px] font-medium uppercase tracking-[0.05em] text-slate-500"
            >
              Search
            </Label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <Input
                id="report-search"
                type="search"
                value={filters.query}
                onChange={(event) => {
                  updateFilter("q", event.target.value);
                }}
                placeholder="Ticket ID, fault title or equipment"
                className="h-10 bg-white pl-9"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="lab-filter"
              className="text-[11px] font-medium uppercase tracking-[0.05em] text-slate-500"
            >
              Laboratory
            </Label>
            <Select
              value={filters.labCode}
              onValueChange={(value) => {
                updateFilter("lab", value);
              }}
            >
              <SelectTrigger id="lab-filter" className="h-10 w-full bg-white">
                <SelectValue placeholder="All laboratories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All laboratories</SelectItem>
                {labs.map((lab) => (
                  <SelectItem key={lab.id} value={lab.lab_code}>
                    {lab.lab_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="status-filter"
              className="text-[11px] font-medium uppercase tracking-[0.05em] text-slate-500"
            >
              Status
            </Label>
            <Select
              value={filters.status}
              onValueChange={(value) => {
                updateFilter("status", value);
              }}
            >
              <SelectTrigger id="status-filter" className="h-10 w-full bg-white">
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                {FAULT_STATUSES.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="priority-filter"
              className="text-[11px] font-medium uppercase tracking-[0.05em] text-slate-500"
            >
              Priority
            </Label>
            <Select
              value={filters.priority}
              onValueChange={(value) => {
                updateFilter("priority", value);
              }}
            >
              <SelectTrigger id="priority-filter" className="h-10 w-full bg-white">
                <SelectValue placeholder="All priorities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All priorities</SelectItem>
                {FAULT_PRIORITIES.map((priority) => (
                  <SelectItem key={priority} value={priority}>
                    {priority}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      <section
        className="overflow-hidden rounded-xl border border-border bg-card card-shadow"
        aria-labelledby="all-reports-heading"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <h2
              id="all-reports-heading"
              className="text-sm font-semibold text-slate-900"
            >
              All fault reports
            </h2>
            <span
              aria-live="polite"
              className="rounded-full border border-border bg-slate-50 px-2 py-0.5 text-[10px] font-medium tabular-nums text-slate-500"
            >
              {isLoading ? "…" : `${filteredTickets.length} of ${tickets.length}`}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
            <ArrowDownWideNarrow className="size-3.5" aria-hidden="true" />
            Newest first
          </span>
        </div>

        {isLoading ? (
          <FaultTableSkeleton rows={7} />
        ) : error ? (
          <FaultTableError message={error} onRetry={() => void refresh()} />
        ) : (
          <FaultTable
            tickets={filteredTickets}
            labs={labs}
            emptyState={
              <FaultTableEmpty
                filtered={activeFilters > 0}
                onClearFilters={clearFilters}
                onCreate={openCreate}
              />
            }
          />
        )}
      </section>
    </div>
  );
}
