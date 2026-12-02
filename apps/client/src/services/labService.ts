import { supabase } from '@/lib/supabase';
import type { Lab } from '@/types';

interface SupabaseLabRow {
  id: string;
  name: string;
  code: string;
  building: string;
  capacity?: number;
  status?: string;
  created_at: string;
}

function mapRowToLab(row: SupabaseLabRow): Lab {
  return {
    id: row.id,
    lab_code: row.code,
    lab_name: row.name,
    building: row.building,
    created_at: row.created_at,
  };
}

export const labService = {
  async list(): Promise<Lab[]> {
    const { data, error } = await supabase
      .from('labs')
      .select('id, name, code, building, capacity, status, created_at')
      .order('code', { ascending: true });

    if (error) throw new Error(error.message);
    return ((data ?? []) as SupabaseLabRow[]).map(mapRowToLab);
  },
};