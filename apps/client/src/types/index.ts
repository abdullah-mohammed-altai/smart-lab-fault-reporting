/**
 * Domain types mirror the two-table PostgreSQL design documented in
 * `database/schema.sql`. Field names intentionally match the future
 * `labs` and `fault_tickets` columns so Supabase rows can replace the
 * sample records without reshaping the UI.
 */

export const FAULT_STATUSES = ["Open", "In Progress", "Resolved"] as const;
export const FAULT_PRIORITIES = ["Low", "Medium", "High"] as const;

export type FaultStatus = (typeof FAULT_STATUSES)[number];
export type FaultPriority = (typeof FAULT_PRIORITIES)[number];

export interface Lab {
  id: string;
  lab_code: string;
  lab_name: string;
  building: string;
  created_at: string;
}

export interface FaultTicket {
  id: string;
  ticket_number: string;
  lab_id: string;
  equipment_name: string;
  title: string;
  description: string;
  priority: FaultPriority;
  status: FaultStatus;
  reported_by: string;
  created_at: string;
  updated_at: string;
}

/** Fields a reporter can supply when creating a ticket. */
export type CreateFaultTicketInput = Pick<
  FaultTicket,
  | "lab_id"
  | "equipment_name"
  | "title"
  | "description"
  | "priority"
  | "reported_by"
  | "status"
>;

/** Fields an administrator can amend on an existing ticket. */
export type UpdateFaultTicketInput = Partial<
  Pick<
    FaultTicket,
    | "lab_id"
    | "equipment_name"
    | "title"
    | "description"
    | "priority"
    | "reported_by"
    | "status"
  >
>;

export interface FaultFilters {
  query: string;
  labCode: string;
  status: FaultStatus | "all";
  priority: FaultPriority | "all";
}

export interface FaultStats {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
}

export interface LabTicketSummary {
  lab: Lab;
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
}
