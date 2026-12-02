import { Database } from "lucide-react";

export function PrototypeNotice() {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-[#cfe0ef] bg-[#f3f8fc] px-4 py-3 sm:flex-row sm:items-start sm:gap-3">
      <Database className="mt-0.5 hidden size-4 shrink-0 text-[#2f6fab] sm:block" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-[#173f68]">
          Demonstration data — not connected to Supabase
        </p>
        <p className="mt-0.5 text-[11px] leading-5 text-[#526b84]">
          Fault reports are stored in temporary in-memory state for this
          prototype. Refreshing the page restores the original sample records.
        </p>
      </div>
      <span className="w-fit shrink-0 rounded-full border border-[#c8dcec] bg-white px-2 py-0.5 text-[10px] font-medium text-[#3d5f7d]">
        In-memory
      </span>
    </div>
  );
}
