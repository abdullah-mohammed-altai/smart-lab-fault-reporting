import { Check, ChevronDown, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useFaultTickets } from "@/hooks/useFaultTickets";
import { statusDotStyles, statusStyles } from "@/lib/fault-ui";
import { cn } from "@/lib/utils";
import { FAULT_STATUSES, type FaultStatus, type FaultTicket } from "@/types";

export function FaultStatusMenu({
  ticket,
}: {
  ticket: FaultTicket;
}) {
  const { updateTicket } = useFaultTickets();
  const [isUpdating, setIsUpdating] = useState(false);

  async function changeStatus(status: FaultStatus) {
    if (status === ticket.status || isUpdating) return;
    setIsUpdating(true);
    try {
      await updateTicket(ticket.id, { status });
      toast.success(`${ticket.ticket_number} moved to ${status}.`);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "The status could not be updated.",
      );
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          disabled={isUpdating}
          aria-label={`Change status for ${ticket.ticket_number}. Current status: ${ticket.status}`}
          className={cn(
            "group inline-flex items-center gap-1.5 rounded-full border font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-70",
            statusStyles[ticket.status],
            "px-2.5 py-1 text-xs",
          )}
        >
          {isUpdating ? (
            <Loader2 className="size-3 animate-spin" aria-hidden="true" />
          ) : (
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 rounded-full",
                statusDotStyles[ticket.status],
              )}
            />
          )}
          {ticket.status}
          <ChevronDown
            className="size-3 opacity-60 transition-transform group-data-[state=open]:rotate-180"
            aria-hidden="true"
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-44">
        <DropdownMenuLabel className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Update status
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {FAULT_STATUSES.map((status) => (
          <DropdownMenuItem
            key={status}
            onSelect={() => {
              void changeStatus(status);
            }}
            className="cursor-pointer gap-2"
          >
            <span
              aria-hidden="true"
              className={cn("size-1.5 rounded-full", statusDotStyles[status])}
            />
            <span className="flex-1">{status}</span>
            {status === ticket.status && (
              <Check className="size-3.5 text-muted-foreground" aria-hidden="true" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
