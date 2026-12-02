import { Eye, Pencil, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { FaultStatusMenu } from "@/components/faults/FaultStatusMenu";
import { PriorityBadge } from "@/components/faults/FaultBadges";
import { useFaultDialogs } from "@/components/faults/FaultDialogProvider";
import { formatDate, formatTime } from "@/lib/format";
import type { FaultTicket, Lab } from "@/types";

function IconAction({
  label,
  onClick,
  children,
  destructive = false,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
  destructive?: boolean;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={onClick}
          aria-label={label}
          className={
            destructive
              ? "flex size-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              : "flex size-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          }
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

export function FaultTable({
  tickets,
  labs,
  emptyState,
}: {
  tickets: FaultTicket[];
  labs: Lab[];
  emptyState?: ReactNode;
}) {
  const { openDetails, openEdit, requestDelete } = useFaultDialogs();

  if (tickets.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <Table className="min-w-[1020px]">
      <TableHeader>
        <TableRow className="border-border bg-slate-50/70 hover:bg-slate-50/70">
          <TableHead className="h-10 w-[120px] pl-5 text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
            Ticket ID
          </TableHead>
          <TableHead className="h-10 min-w-[230px] text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
            Fault title
          </TableHead>
          <TableHead className="h-10 min-w-[180px] text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
            Laboratory
          </TableHead>
          <TableHead className="h-10 min-w-[170px] text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
            Equipment
          </TableHead>
          <TableHead className="h-10 w-[90px] text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
            Priority
          </TableHead>
          <TableHead className="h-10 w-[125px] text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
            Status
          </TableHead>
          <TableHead className="h-10 w-[120px] text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
            Reported date
          </TableHead>
          <TableHead className="h-10 w-[110px] pr-5 text-right text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
            Actions
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tickets.map((ticket) => {
          const lab = labs.find((item) => item.id === ticket.lab_id);
          return (
            <TableRow
              key={ticket.id}
              className="group border-border/80 hover:bg-slate-50/70"
            >
              <TableCell className="py-3.5 pl-5">
                <button
                  type="button"
                  onClick={() => {
                    openDetails(ticket.id);
                  }}
                  className="rounded-sm font-mono text-xs font-medium text-slate-600 underline-offset-4 hover:text-teal-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {ticket.ticket_number}
                </button>
              </TableCell>
              <TableCell className="py-3.5">
                <button
                  type="button"
                  onClick={() => {
                    openDetails(ticket.id);
                  }}
                  className="max-w-[290px] truncate rounded-sm text-left text-sm font-medium text-slate-900 transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  title={ticket.title}
                >
                  {ticket.title}
                </button>
              </TableCell>
              <TableCell className="py-3.5">
                <p className="max-w-[200px] truncate text-sm text-slate-700" title={lab?.lab_name}>
                  {lab?.lab_name ?? "Unknown laboratory"}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                  {lab?.lab_code ?? "—"}
                </p>
              </TableCell>
              <TableCell className="py-3.5">
                <p
                  className="max-w-[190px] truncate text-sm text-slate-600"
                  title={ticket.equipment_name}
                >
                  {ticket.equipment_name}
                </p>
              </TableCell>
              <TableCell className="py-3.5">
                <PriorityBadge priority={ticket.priority} />
              </TableCell>
              <TableCell className="py-3.5">
                <FaultStatusMenu ticket={ticket} />
              </TableCell>
              <TableCell className="py-3.5">
                <p className="text-xs font-medium text-slate-700">
                  {formatDate(ticket.created_at)}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {formatTime(ticket.created_at)}
                </p>
              </TableCell>
              <TableCell className="py-3.5 pr-4">
                <div className="flex items-center justify-end gap-0.5">
                  <IconAction
                    label="View details"
                    onClick={() => {
                      openDetails(ticket.id);
                    }}
                  >
                    <Eye className="size-4" aria-hidden="true" />
                  </IconAction>
                  <IconAction
                    label="Edit report"
                    onClick={() => {
                      openEdit(ticket);
                    }}
                  >
                    <Pencil className="size-4" aria-hidden="true" />
                  </IconAction>
                  <IconAction
                    label="Delete report"
                    destructive
                    onClick={() => {
                      requestDelete(ticket);
                    }}
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </IconAction>
                </div>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
