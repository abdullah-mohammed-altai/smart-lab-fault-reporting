import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { faultTicketService } from "@/services/faultTicketService";
import { labService } from "@/services/labService";
import type {
  CreateFaultTicketInput,
  FaultTicket,
  Lab,
  UpdateFaultTicketInput,
} from "@/types";

interface FaultTicketsContextValue {
  tickets: FaultTicket[];
  labs: Lab[];
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  createTicket: (input: CreateFaultTicketInput) => Promise<FaultTicket>;
  updateTicket: (
    id: string,
    input: UpdateFaultTicketInput,
  ) => Promise<FaultTicket>;
  deleteTicket: (id: string) => Promise<void>;
}

const FaultTicketsContext = createContext<FaultTicketsContextValue | null>(null);

function messageFromError(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Something went wrong while loading the prototype data.";
}

export function FaultTicketsProvider({ children }: { children: ReactNode }) {
  const [tickets, setTickets] = useState<FaultTicket[]>([]);
  const [labs, setLabs] = useState<Lab[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [nextTickets, nextLabs] = await Promise.all([
        faultTicketService.list(),
        labService.list(),
      ]);
      setTickets(nextTickets);
      setLabs(nextLabs);
    } catch (caught) {
      setError(messageFromError(caught));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const createTicket = useCallback(async (input: CreateFaultTicketInput) => {
    const created = await faultTicketService.create(input);
    setTickets((current) => [created, ...current]);
    return created;
  }, []);

  const updateTicket = useCallback(
    async (id: string, input: UpdateFaultTicketInput) => {
      const updated = await faultTicketService.update(id, input);
      setTickets((current) =>
        current.map((ticket) => (ticket.id === id ? updated : ticket)),
      );
      return updated;
    },
    [],
  );

  const deleteTicket = useCallback(async (id: string) => {
    await faultTicketService.remove(id);
    setTickets((current) => current.filter((ticket) => ticket.id !== id));
  }, []);

  const value = useMemo<FaultTicketsContextValue>(
    () => ({
      tickets,
      labs,
      isLoading,
      error,
      refresh,
      createTicket,
      updateTicket,
      deleteTicket,
    }),
    [
      tickets,
      labs,
      isLoading,
      error,
      refresh,
      createTicket,
      updateTicket,
      deleteTicket,
    ],
  );

  return (
    <FaultTicketsContext.Provider value={value}>
      {children}
    </FaultTicketsContext.Provider>
  );
}

export function useFaultTickets(): FaultTicketsContextValue {
  const context = useContext(FaultTicketsContext);
  if (!context) {
    throw new Error("useFaultTickets must be used inside FaultTicketsProvider");
  }
  return context;
}
