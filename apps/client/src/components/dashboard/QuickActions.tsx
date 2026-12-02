import { ArrowRight, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useFaultDialogs } from "@/components/faults/FaultDialogProvider";

export function QuickActions({ openCount }: { openCount: number }) {
  const navigate = useNavigate();
  const { openCreate } = useFaultDialogs();

  return (
    <section className="flex flex-col rounded-xl border border-border bg-card card-shadow">
      <div className="flex-1 p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-teal-700">
          Shortcuts
        </p>
        <h2 className="mt-1.5 text-base font-semibold tracking-tight text-slate-900">
          Keep the lab running
        </h2>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          Log a new incident or review the reports that still need attention.
        </p>

        <div className="mt-4 space-y-2">
          <Button
            type="button"
            onClick={openCreate}
            className="h-10 w-full justify-between bg-[#2a8b91] text-white hover:bg-[#237a80]"
          >
            Report new fault
            <Plus className="size-4" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-10 w-full justify-between"
            onClick={() => {
              navigate("/reports?status=Open");
            }}
          >
            Review open tickets
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="rounded-full bg-[#fff7e7] px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-[#8a5a00]">
                {openCount}
              </span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
          </Button>
        </div>
      </div>
      <div className="border-t border-border bg-slate-50/70 px-5 py-3">
        <p className="text-[11px] leading-5 text-slate-500">
          New reports appear on the dashboard immediately.
        </p>
      </div>
    </section>
  );
}
