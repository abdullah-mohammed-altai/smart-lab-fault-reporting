import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  (import.meta.env.VITE_SUPABASE_URL as string) ||
  'https://owzpiwcwalzgoufmkbgg.supabase.co';

const supabaseAnonKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string) ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im93enBpd2N3YWx6Z291Zm1rYmdnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxNDU5MTUsImV4cCI6MjExMTcyMTkxNX0.0EQ3LlSJ7Wr6d3lsKuF7KnuDGx6F4ZL5gNkozAbODV8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);