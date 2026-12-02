import {
  AlertTriangle,
  Inbox,
  RefreshCw,
  SearchX,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function FaultTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="w-full overflow-hidden" aria-busy="true" aria-label="Loading fault reports">
      <div className="min-w-[980px]">
        <div className="flex gap-4 border-b border-border bg-slate-50/70 px-6 py-3">
          {[12, 24, 18, 18, 10, 12, 12, 8].map((width, index) => (
            <div
              key={index}
              className="h-3 animate-pulse rounded bg-slate-200"
              style={{ width: `${width}%` }}
            />
          ))}
        </div>
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="flex items-center gap-4 border-b border-border/70 px-6 py-4 last:border-b-0"
          >
            <div className="h-3 w-20 animate-pulse rounded bg-slate-200" />
            <div className="h-3 flex-1 animate-pulse rounded bg-slate-200" />
            <div className="h-3 w-28 animate-pulse rounded bg-slate-100" />
            <div className="h-3 w-24 animate-pulse rounded bg-slate-100" />
            <div className="h-5 w-16 animate-pulse rounded-full bg-slate-100" />
            <div className="h-5 w-20 animate-pulse rounded-full bg-slate-100" />
            <div className="h-3 w-16 animate-pulse rounded bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function FaultTableEmpty({
  filtered,
  onClearFilters,
  onCreate,
}: {
  filtered: boolean;
  onClearFilters?: () => void;
  onCreate: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full border border-border bg-slate-50 text-slate-400">
        {filtered ? (
          <SearchX className="size-5" aria-hidden="true" />
        ) : (
          <Inbox className="size-5" aria-hidden="true" />
        )}
      </div>
      <h3 className="text-base font-semibold text-slate-900">
        {filtered ? "No reports match these filters" : "No fault reports yet"}
      </h3>
      <p className="mt-1 max-w-sm text-sm leading-6 text-muted-foreground">
        {filtered
          ? "Try a different ticket ID, title, laboratory or status combination."
          : "Log the first laboratory fault to start tracking its progress."}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {filtered && onClearFilters && (
          <Button variant="outline" onClick={onClearFilters}>
            Clear filters
          </Button>
        )}
        <Button onClick={onCreate}>Report new fault</Button>
      </div>
    </div>
  );
}

export function FaultTableError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center px-6 py-16 text-center"
    >
      <div className="mb-4 flex size-12 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600">
        <AlertTriangle className="size-5" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-slate-900">
        Fault reports could not be loaded
      </h3>
      <p className="mt-1 max-w-md text-sm leading-6 text-muted-foreground">
        {message} The prototype service may not have finished initialising.
      </p>
      <Button variant="outline" className="mt-5 gap-2" onClick={onRetry}>
        <RefreshCw className="size-4" aria-hidden="true" />
        Try again
      </Button>
    </div>
  );
}
