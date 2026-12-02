import { Database } from "lucide-react";

export function PrototypeNotice() {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-emerald-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col items-start">
        <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
          Connected
        </span>
        <p className="mt-2 text-xs text-slate-500">
          Fault reports are stored in Supabase PostgreSQL.
        </p>
      </div>

      <div className="flex items-center gap-2 text-slate-900">
        <span className="text-sm font-semibold">Cloud Database</span>
        <Database className="size-4 text-emerald-700" aria-hidden="true" />
      </div>
    </div>
  );
}  