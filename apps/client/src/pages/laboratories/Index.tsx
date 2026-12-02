import {
  ArrowUpRight,
  CircuitBoard,
  CodeXml,
  FlaskConical,
  MapPin,
  Monitor,
  Network,
  RefreshCw,
} from "lucide-react";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { useFaultTickets } from "@/hooks/useFaultTickets";
import { summariseLabs } from "@/lib/fault-stats";

const labIcons = {
  "LAB-NET-01": Network,
  "LAB-CS-02": Monitor,
  "LAB-EL-03": CircuitBoard,
  "LAB-SE-04": CodeXml,
} as const;

export default function LaboratoriesPage() {
  const { labs, tickets, isLoading, error, refresh } = useFaultTickets();
  const navigate = useNavigate();
  const summaries = useMemo(() => summariseLabs(labs, tickets), [labs, tickets]);
  const totalReports = summaries.reduce((sum, summary) => sum + summary.total, 0);

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Facilities"
        title="Teaching laboratories"
        description="The four laboratories currently covered by the fault reporting workflow."
        actions={
          <div className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-xs text-slate-500 card-shadow">
            <FlaskConical className="size-4 text-teal-700" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-slate-800">{labs.length}</strong>{" "}
              labs ·{" "}
              <strong className="font-semibold text-slate-800">{totalReports}</strong>{" "}
              reports
            </span>
          </div>
        }
      />

      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <span>{error}</span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void refresh()}
            className="gap-1.5 bg-white"
          >
            <RefreshCw className="size-3.5" aria-hidden="true" />
            Retry
          </Button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {isLoading
          ? Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-[270px] animate-pulse rounded-xl border border-border bg-white"
              />
            ))
          : summaries.map(({ lab, total, open, inProgress, resolved }) => {
              const Icon =
                labIcons[lab.lab_code as keyof typeof labIcons] ?? FlaskConical;
              const active = open + inProgress;
              return (
                <article
                  key={lab.id}
                  className="flex flex-col rounded-xl border border-border bg-card p-5 card-shadow transition-shadow hover:card-shadow-hover"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-11 items-center justify-center rounded-lg border border-[#d7e4ec] bg-[#f2f7fa] text-[#25506f]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-md border border-border bg-slate-50 px-2 py-1 font-mono text-[10px] font-medium tracking-wide text-slate-500">
                      {lab.lab_code}
                    </span>
                  </div>

                  <h2 className="mt-4 text-base font-semibold leading-6 text-slate-900">
                    {lab.lab_name}
                  </h2>
                  <p className="mt-1 flex items-start gap-1.5 text-xs leading-5 text-slate-500">
                    <MapPin className="mt-0.5 size-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    {lab.building}
                  </p>

                  <div className="mt-5 flex items-end justify-between gap-4 border-t border-border pt-4">
                    <div>
                      <p className="text-[26px] font-semibold leading-none tracking-tight tabular-nums text-slate-900">
                        {total}
                      </p>
                      <p className="mt-1.5 text-[11px] text-slate-500">
                        Related fault {total === 1 ? "report" : "reports"}
                      </p>
                    </div>
                    <div className="space-y-1.5 text-right text-[11px]">
                      <p className="flex items-center justify-end gap-1.5 text-slate-500">
                        <span className="size-1.5 rounded-full bg-[#c98a2e]" aria-hidden="true" />
                        <span className="tabular-nums text-slate-700">{open}</span> open
                      </p>
                      <p className="flex items-center justify-end gap-1.5 text-slate-500">
                        <span className="size-1.5 rounded-full bg-[#2f6fab]" aria-hidden="true" />
                        <span className="tabular-nums text-slate-700">{inProgress}</span> in progress
                      </p>
                      <p className="flex items-center justify-end gap-1.5 text-slate-500">
                        <span className="size-1.5 rounded-full bg-[#3c8b6a]" aria-hidden="true" />
                        <span className="tabular-nums text-slate-700">{resolved}</span> resolved
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex h-1.5 w-full gap-px overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                    {total > 0 && (
                      <>
                        <span
                          className="h-full bg-[#c98a2e]"
                          style={{ width: `${(open / total) * 100}%` }}
                        />
                        <span
                          className="h-full bg-[#2f6fab]"
                          style={{ width: `${(inProgress / total) * 100}%` }}
                        />
                        <span
                          className="h-full bg-[#3c8b6a]"
                          style={{ width: `${(resolved / total) * 100}%` }}
                        />
                      </>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-slate-400">
                      {active === 0 ? "No active faults" : `${active} active`}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="gap-1.5 text-xs text-teal-700 hover:bg-teal-50 hover:text-teal-800"
                      onClick={() => {
                        navigate(`/reports?lab=${encodeURIComponent(lab.lab_code)}`);
                      }}
                    >
                      View reports
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </article>
              );
            })}
      </div>

      <div className="rounded-lg border border-dashed border-slate-300 bg-white/60 px-4 py-3 text-[11px] leading-5 text-slate-500">
        Laboratory records are read-only in this prototype. Adding, editing and
        deleting laboratories is intentionally out of scope; the page shows how
        the future <code className="rounded bg-slate-100 px-1 py-0.5 text-[10px]">labs</code>{" "}
        table will be presented.
      </div>
    </div>
  );
}
