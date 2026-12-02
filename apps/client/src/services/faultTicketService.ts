import { supabase } from '@/lib/supabase';
import type {
  CreateFaultTicketInput,
  FaultPriority,
  FaultStatus,
  FaultTicket,
  UpdateFaultTicketInput,
} from '@/types';

interface SupabaseTicketRow {
  id: string;
  lab_id: string;
  title: string;
  description: string;
  device_code: string | null;
  severity: string | null;
  status: string | null;
  reporter_name: string | null;
  created_at: string;
  updated_at: string;
}

function normalizeStatus(status: string | null | undefined): FaultStatus {
  const normalized = (status ?? '').toLowerCase();
  if (normalized === 'in_progress' || normalized === 'in progress') return 'In Progress';
  if (normalized === 'resolved') return 'Resolved';
  return 'Open';
}

function toDbStatus(status: FaultStatus | undefined): string {
  if (status === 'In Progress') return 'in_progress';
  if (status === 'Resolved') return 'resolved';
  return 'open';
}

function normalizePriority(severity: string | null | undefined): FaultPriority {
  const normalized = (severity ?? '').toLowerCase();
  if (normalized === 'high' || normalized === 'critical') return 'High';
  if (normalized === 'medium') return 'Medium';
  return 'Low';
}

function toDbSeverity(priority: FaultPriority | undefined): string {
  if (priority === 'High') return 'high';
  if (priority === 'Medium') return 'medium';
  return 'low';
}

function mapRowToTicket(row: SupabaseTicketRow): FaultTicket {
  return {
    id: row.id,
    ticket_number: `FLT-${row.id.slice(0, 6).toUpperCase()}`,
    lab_id: row.lab_id,
    equipment_name: row.device_code || 'General Equipment',
    title: row.title,
    description: row.description,
    priority: normalizePriority(row.severity),
    status: normalizeStatus(row.status),
    reported_by: row.reporter_name || 'Lab User',
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

export const faultTicketService = {
  async list(): Promise<FaultTicket[]> {
    const { data, error } = await supabase
      .from('fault_tickets')
      .select('id, lab_id, title, description, device_code, severity, status, reporter_name, created_at, updated_at')
      .order('created_at', { ascending: false });

    if (error) throw new Error(error.message);
    return ((data ?? []) as SupabaseTicketRow[]).map(mapRowToTicket);
  },

  async create(input: CreateFaultTicketInput): Promise<FaultTicket> {
    const payload = {
      lab_id: input.lab_id,
      title: input.title,
      description: input.description,
      device_code: input.equipment_name || null,
      severity: toDbSeverity(input.priority),
      status: toDbStatus(input.status ?? 'Open'),
      reporter_name: input.reported_by || 'Lab User',
    };

    const { data, error } = await supabase
      .from('fault_tickets')
      .insert(payload)
      .select('id, lab_id, title, description, device_code, severity, status, reporter_name, created_at, updated_at')
      .single();

    if (error) throw new Error(error.message);
    return mapRowToTicket(data as SupabaseTicketRow);
  },

  async update(id: string, input: UpdateFaultTicketInput): Promise<FaultTicket> {
    const payload: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };

    if (input.lab_id !== undefined) payload.lab_id = input.lab_id;
    if (input.title !== undefined) payload.title = input.title;
    if (input.description !== undefined) payload.description = input.description;
    if (input.equipment_name !== undefined) payload.device_code = input.equipment_name;
    if (input.priority !== undefined) payload.severity = toDbSeverity(input.priority);
    if (input.status !== undefined) payload.status = toDbStatus(input.status);
    if (input.reported_by !== undefined) payload.reporter_name = input.reported_by;

    const { data, error } = await supabase
      .from('fault_tickets')
      .update(payload)
      .eq('id', id)
      .select('id, lab_id, title, description, device_code, severity, status, reporter_name, created_at, updated_at')
      .single();

    if (error) throw new Error(error.message);
    return mapRowToTicket(data as SupabaseTicketRow);
  },

  async remove(id: string): Promise<void> {
    const { error } = await supabase
      .from('fault_tickets')
      .delete()
      .eq('id', id);

    if (error) throw new Error(error.message);
  },
};