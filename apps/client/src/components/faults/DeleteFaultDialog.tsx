import { Loader2, Trash2 } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useFaultTickets } from "@/hooks/useFaultTickets";
import type { FaultTicket } from "@/types";

export function DeleteFaultDialog({
  ticket,
  open,
  onOpenChange,
}: {
  ticket: FaultTicket | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { deleteTicket } = useFaultTickets();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    if (!ticket) return;
    setIsDeleting(true);
    try {
      await deleteTicket(ticket.id);
      toast.success(`${ticket.ticket_number} was deleted from the prototype.`);
      onOpenChange(false);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "The fault report could not be deleted.",
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="mb-1 flex size-10 items-center justify-center rounded-full bg-red-50 text-red-600">
            <Trash2 className="size-5" aria-hidden="true" />
          </div>
          <AlertDialogTitle>Delete this fault report?</AlertDialogTitle>
          <AlertDialogDescription className="leading-6">
            {ticket ? (
              <>
                <span className="font-medium text-slate-700">
                  {ticket.ticket_number} — {ticket.title}
                </span>{" "}
                will be removed from the in-memory prototype. This action cannot
                be undone during this session.
              </>
            ) : (
              "This report will be removed from the in-memory prototype."
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={(event) => {
              void handleDelete(event);
            }}
            disabled={isDeleting}
            className="gap-2 bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-200"
          >
            {isDeleting && (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            )}
            {isDeleting ? "Deleting..." : "Delete report"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
