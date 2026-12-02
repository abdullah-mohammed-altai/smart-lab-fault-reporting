import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DeleteFaultDialog } from "@/components/faults/DeleteFaultDialog";
import { FaultDetailsDialog } from "@/components/faults/FaultDetailsDialog";
import { FaultFormDialog } from "@/components/faults/FaultFormDialog";
import { useFaultTickets } from "@/hooks/useFaultTickets";
import type { FaultTicket } from "@/types";

interface FaultDialogsContextValue {
  openCreate: () => void;
  openDetails: (id: string) => void;
  openEdit: (ticket: FaultTicket) => void;
  requestDelete: (ticket: FaultTicket) => void;
}

const FaultDialogsContext = createContext<FaultDialogsContextValue | null>(null);

export function FaultDialogProvider({ children }: { children: ReactNode }) {
  const { tickets, labs, isLoading } = useFaultTickets();
  const [createOpen, setCreateOpen] = useState(false);
  const [editingTicket, setEditingTicket] = useState<FaultTicket | null>(null);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<FaultTicket | null>(null);

  const detailsTicket =
    tickets.find((ticket) => ticket.id === detailId) ?? null;
  const detailsLab = detailsTicket
    ? labs.find((lab) => lab.id === detailsTicket.lab_id) ?? null
    : null;

  useEffect(() => {
    if (detailId && !isLoading && !detailsTicket) {
      setDetailId(null);
    }
  }, [detailId, detailsTicket, isLoading]);

  const value = useMemo<FaultDialogsContextValue>(
    () => ({
      openCreate: () => {
        setCreateOpen(true);
      },
      openDetails: (id: string) => {
        setDetailId(id);
      },
      openEdit: (ticket: FaultTicket) => {
        setDetailId(null);
        setEditingTicket(ticket);
      },
      requestDelete: (ticket: FaultTicket) => {
        setDetailId(null);
        setDeleteTarget(ticket);
      },
    }),
    [],
  );

  return (
    <FaultDialogsContext.Provider value={value}>
      {children}

      <FaultFormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
      />
      <FaultFormDialog
        open={Boolean(editingTicket)}
        ticket={editingTicket}
        onOpenChange={(open) => {
          if (!open) setEditingTicket(null);
        }}
      />
      <FaultDetailsDialog
        ticket={detailsTicket}
        lab={detailsLab}
        open={Boolean(detailsTicket)}
        onOpenChange={(open) => {
          if (!open) setDetailId(null);
        }}
        onEdit={(ticket) => {
          setDetailId(null);
          setEditingTicket(ticket);
        }}
        onDelete={(ticket) => {
          setDetailId(null);
          setDeleteTarget(ticket);
        }}
      />
      <DeleteFaultDialog
        ticket={deleteTarget}
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      />
    </FaultDialogsContext.Provider>
  );
}

export function useFaultDialogs(): FaultDialogsContextValue {
  const context = useContext(FaultDialogsContext);
  if (!context) {
    throw new Error("useFaultDialogs must be used inside FaultDialogProvider");
  }
  return context;
}
