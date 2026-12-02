import type {
  FaultFilters,
  FaultStats,
  FaultTicket,
  Lab,
  LabTicketSummary,
} from "@/types";

export const emptyStats: FaultStats = {
  total: 0,
  open: 0,
  inProgress: 0,
  resolved: 0,
};

export function calculateFaultStats(tickets: FaultTicket[]): FaultStats {
  return tickets.reduce<FaultStats>(
    (stats, ticket) => {
      stats.total += 1;
      if (ticket.status === "Open") stats.open += 1;
      if (ticket.status === "In Progress") stats.inProgress += 1;
      if (ticket.status === "Resolved") stats.resolved += 1;
      return stats;
    },
    { ...emptyStats },
  );
}

export function summariseLabs(labs: Lab[], tickets: FaultTicket[]): LabTicketSummary[] {
  return labs.map((lab) => {
    const labTickets = tickets.filter((ticket) => ticket.lab_id === lab.id);
    return {
      lab,
      total: labTickets.length,
      open: labTickets.filter((ticket) => ticket.status === "Open").length,
      inProgress: labTickets.filter((ticket) => ticket.status === "In Progress")
        .length,
      resolved: labTickets.filter((ticket) => ticket.status === "Resolved")
        .length,
    };
  });
}

export function filterFaultTickets(
  tickets: FaultTicket[],
  labs: Lab[],
  filters: FaultFilters,
): FaultTicket[] {
  const query = filters.query.trim().toLowerCase();
  const labId =
    filters.labCode === "all"
      ? null
      : labs.find((lab) => lab.lab_code === filters.labCode)?.id ?? null;

  return tickets.filter((ticket) => {
    const matchesQuery =
      query.length === 0 ||
      ticket.title.toLowerCase().includes(query) ||
      ticket.ticket_number.toLowerCase().includes(query) ||
      ticket.equipment_name.toLowerCase().includes(query);
    const matchesLab = labId === null || ticket.lab_id === labId;
    const matchesStatus =
      filters.status === "all" || ticket.status === filters.status;
    const matchesPriority =
      filters.priority === "all" || ticket.priority === filters.priority;

    return matchesQuery && matchesLab && matchesStatus && matchesPriority;
  });
}

export function countActiveFilters(filters: FaultFilters): number {
  return [
    filters.query.trim().length > 0,
    filters.labCode !== "all",
    filters.status !== "all",
    filters.priority !== "all",
  ].filter(Boolean).length;
}
