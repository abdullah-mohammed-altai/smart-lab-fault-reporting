import { cn } from "@/lib/utils";
import {
  priorityDotStyles,
  priorityStyles,
  statusDotStyles,
  statusStyles,
} from "@/lib/fault-ui";
import type { FaultPriority, FaultStatus } from "@/types";

export function StatusBadge({
  status,
  className,
}: {
  status: FaultStatus;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        statusStyles[status],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", statusDotStyles[status])}
      />
      {status}
    </span>
  );
}

export function PriorityBadge({
  priority,
  className,
}: {
  priority: FaultPriority;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        priorityStyles[priority],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", priorityDotStyles[priority])}
      />
      {priority}
    </span>
  );
}
