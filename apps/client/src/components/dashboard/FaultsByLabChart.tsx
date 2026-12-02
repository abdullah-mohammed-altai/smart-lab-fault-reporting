import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { LabTicketSummary } from "@/types";

const segments = [
  { key: "open" as const, label: "Open", color: "bg-[#c98a2e]" },
  {
    key: "inProgress" as const,
    label: "In Progress",
    color: "bg-[#2f6fab]",
  },
  { key: "resolved" as const, label: "Resolved", color: "bg-[#3c8b6a]" },
];

export function FaultsByLabChart({
  summaries,
}: {
  summaries: LabTicketSummary[];
}) {
  const navigate = useNavigate();
  const busiest = Math.max(1, ...summaries.map((summary) => summary.total));
  const total = summaries.reduce((sum, summary) => sum + summary.total, 0);

  return (
    <section className="rounded-xl border border-border bg-card card-shadow">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-5 py-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Faults by laboratory
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Report volume and status mix across teaching labs
          </p>
        </div>
        <span className="rounded-full border border-border bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-500">
          {total} reports
        </span>
      </div>

      <div className="px-5 py-4">
        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
          {segments.map((segment) => (
            <span
              key={segment.key}
              className="inline-flex items-center gap-1.5 text-[10px] font-medium text-slate-500"
            >
              <span
                aria-hidden="true"
                className={`size-1.5 rounded-full ${segment.color}`}
              />
              {segment.label}
            </span>
          ))}
        </div>

        <div className="divide-y divide-border/70">
          {summaries.map((summary) => (
            <button
              key={summary.lab.id}
              type="button"
              onClick={() => {
                navigate(`/reports?lab=${encodeURIComponent(summary.lab.lab_code)}`);
              }}
              className="group w-full py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`View ${summary.lab.lab_name} fault reports`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-slate-700 group-hover:text-teal-700">
                    {summary.lab.lab_name}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-slate-400">
                    {summary.lab.lab_code}
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-1 text-[11px] text-slate-500">
                  <span className="font-semibold tabular-nums text-slate-700">
                    {summary.total}
                  </span>
                  {summary.total === 1 ? "report" : "reports"}
                  <ArrowUpRight className="size-3 text-slate-300 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-2 flex h-1.5 w-full gap-px overflow-hidden rounded-full bg-slate-100">
                {summary.total === 0 ? (
                  <span className="h-full w-full bg-slate-100" />
                ) : (
                  segments.map((segment) => {
                    const count = summary[segment.key];
                    if (count === 0) return null;
                    return (
                      <span
                        key={segment.key}
                        className={`h-full ${segment.color}`}
                        style={{ width: `${(count / busiest) * 100}%` }}
                        title={`${segment.label}: ${count}`}
                      />
                    );
                  })
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
