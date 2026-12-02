import {
  CalendarDays,
  FlaskConical,
  Loader2,
  Pencil,
  Trash2,
  UserRound,
  Wrench,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  PriorityBadge,
  StatusBadge,
} from "@/components/faults/FaultBadges";
import { useFaultTickets } from "@/hooks/useFaultTickets";
import { statusStyles } from "@/lib/fault-ui";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import {
  FAULT_STATUSES,
  type FaultStatus,
  type FaultTicket,
  type Lab,
} from "@/types";

function DetailItem({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof UserRound;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-slate-50 text-slate-500">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-slate-400">
          {label}
        </p>
        <div className="mt-0.5 break-words text-sm text-slate-700">{children}</div>
      </div>
    </div>
  );
}

export function FaultDetailsDialog({
  ticket,
  lab,
  open,
  onOpenChange,
  onEdit,
  onDelete,
}: {
  ticket: FaultTicket | null;
  lab: Lab | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit: (ticket: FaultTicket) => void;
  onDelete: (ticket: FaultTicket) => void;
}) {
  const { updateTicket } = useFaultTickets();
  const [pendingStatus, setPendingStatus] = useState<FaultStatus | null>(null);

  if (!ticket) return null;

  async function changeStatus(status: FaultStatus) {
    if (!ticket || status === ticket.status || pendingStatus) return;
    setPendingStatus(status);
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
      setPendingStatus(null);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-2xl gap-0 overflow-hidden border-slate-200 p-0 shadow-xl">
        <DialogHeader className="border-b border-border bg-slate-50/60 px-6 py-5 pr-14">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600">
              {ticket.ticket_number}
            </span>
            <PriorityBadge priority={ticket.priority} />
            <StatusBadge status={ticket.status} />
          </div>
          <DialogTitle className="text-xl font-semibold leading-7 tracking-tight text-slate-900">
            {ticket.title}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {lab?.lab_name ?? "Unknown laboratory"}
            {lab ? ` · ${lab.lab_code}` : ""}
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[60vh] space-y-6 overflow-y-auto px-6 py-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <DetailItem icon={FlaskConical} label="Laboratory">
              <p className="font-medium text-slate-900">
                {lab?.lab_name ?? "Unknown laboratory"}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">{lab?.building ?? "—"}</p>
            </DetailItem>
            <DetailItem icon={Wrench} label="Equipment">
              {ticket.equipment_name}
            </DetailItem>
            <DetailItem icon={UserRound} label="Reported by">
              {ticket.reported_by}
            </DetailItem>
            <DetailItem icon={CalendarDays} label="Reported">
              {formatDateTime(ticket.created_at)} UTC
            </DetailItem>
          </div>

          <div>
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
              Problem description
            </h3>
            <p className="whitespace-pre-line rounded-lg border border-border bg-slate-50/60 p-4 text-sm leading-6 text-slate-700">
              {ticket.description}
            </p>
          </div>

          <div className="rounded-lg border border-border p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Change status
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Every change updates the dashboard immediately.
                </p>
              </div>
              <span className="text-[11px] text-slate-400">
                Updated {formatDateTime(ticket.updated_at)} UTC
              </span>
            </div>
            <div
              className="mt-3 grid grid-cols-3 gap-2"
              role="group"
              aria-label="Change ticket status"
            >
              {FAULT_STATUSES.map((status) => {
                const active = ticket.status === status;
                const loading = pendingStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    disabled={active || pendingStatus !== null}
                    aria-pressed={active}
                    onClick={() => {
                      void changeStatus(status);
                    }}
                    className={cn(
                      "flex h-9 items-center justify-center gap-1.5 rounded-md border px-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default",
                      active
                        ? statusStyles[status]
                        : "border-border bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-60",
                    )}
                  >
                    {loading && (
                      <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                    )}
                    {status}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <DialogFooter className="border-t border-border bg-slate-50/60 px-6 py-4">
          <Button
            type="button"
            variant="ghost"
            className="mr-auto gap-2 text-red-600 hover:bg-red-50 hover:text-red-700"
            onClick={() => {
              onDelete(ticket);
            }}
          >
            <Trash2 className="size-4" aria-hidden="true" />
            Delete
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              onOpenChange(false);
            }}
          >
            Close
          </Button>
          <Button
            type="button"
            className="gap-2"
            onClick={() => {
              onEdit(ticket);
            }}
          >
            <Pencil className="size-4" aria-hidden="true" />
            Edit report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
