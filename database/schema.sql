-- ============================================================================
-- Smart Lab Fault Reporting & Tracking System
-- Draft PostgreSQL schema for manual Supabase setup
-- ============================================================================
--
-- Review before executing. This draft defines exactly the two application
-- tables described in the project brief:
--   1. public.labs
--   2. public.fault_tickets
--
-- The frontend prototype does not run this file and does not connect to
-- Supabase. Authentication, Row Level Security policies, and server-side
-- ticket-number generation are deliberately left for the integration stage.
-- ============================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- 1. Laboratories
-- ---------------------------------------------------------------------------
create table if not exists public.labs (
  id          uuid primary key default gen_random_uuid(),
  lab_code    varchar(32)  not null unique,
  lab_name    varchar(120) not null,
  building    varchar(160) not null,
  created_at  timestamptz  not null default now()
);

comment on table public.labs is
  'Teaching laboratories covered by the fault reporting system.';

-- ---------------------------------------------------------------------------
-- 2. Fault tickets
-- ---------------------------------------------------------------------------
create table if not exists public.fault_tickets (
  id              uuid primary key default gen_random_uuid(),
  ticket_number   varchar(32)  not null unique,
  lab_id          uuid         not null references public.labs (id)
                               on update cascade
                               on delete restrict,
  equipment_name  varchar(160) not null,
  title           varchar(160) not null,
  description     text         not null,
  priority        varchar(16)  not null
                               check (priority in ('Low', 'Medium', 'High')),
  status          varchar(16)  not null default 'Open'
                               check (status in ('Open', 'In Progress', 'Resolved')),
  reported_by     varchar(120) not null,
  created_at      timestamptz  not null default now(),
  updated_at      timestamptz  not null default now()
);

comment on table public.fault_tickets is
  'One laboratory fault report. Each ticket belongs to exactly one lab.';

-- Common query paths: filtered lists, dashboard counts and lab drill-down.
create index if not exists idx_fault_tickets_lab_id
  on public.fault_tickets (lab_id);

create index if not exists idx_fault_tickets_status
  on public.fault_tickets (status);

create index if not exists idx_fault_tickets_priority
  on public.fault_tickets (priority);

create index if not exists idx_fault_tickets_created_at
  on public.fault_tickets (created_at desc);

-- ---------------------------------------------------------------------------
-- Optional seed data
-- Safe to remove if the laboratories will be entered another way.
-- UUIDs match src/data/sampleData.ts, which makes a later migration easier.
-- ---------------------------------------------------------------------------
insert into public.labs (id, lab_code, lab_name, building, created_at)
values
  (
    '6f1c9a2e-1b7d-4c3a-9e01-000000000001',
    'LAB-NET-01',
    'Computer Networks Laboratory',
    'Engineering Building, Room 204',
    '2025-09-01T08:00:00Z'
  ),
  (
    '6f1c9a2e-1b7d-4c3a-9e01-000000000002',
    'LAB-CS-02',
    'Computer Systems Laboratory',
    'Computing Centre, Room 118',
    '2025-09-01T08:00:00Z'
  ),
  (
    '6f1c9a2e-1b7d-4c3a-9e01-000000000003',
    'LAB-EL-03',
    'Electronics Laboratory',
    'Engineering Building, Room 112',
    '2025-09-01T08:00:00Z'
  ),
  (
    '6f1c9a2e-1b7d-4c3a-9e01-000000000004',
    'LAB-SE-04',
    'Software Engineering Laboratory',
    'Innovation Wing, Room 305',
    '2025-09-01T08:00:00Z'
  )
on conflict (lab_code) do nothing;

-- ---------------------------------------------------------------------------
-- Integration notes (not executed by this draft)
-- ---------------------------------------------------------------------------
-- 1. `updated_at` is currently maintained by the application when a ticket is
--    edited. If you prefer database ownership, add a small trigger later.
-- 2. Generate `ticket_number` on the server inside a transaction and retry on
--    the unique constraint. Do not trust a number produced in the browser.
-- 3. Row Level Security is intentionally not enabled here. Design the
--    student / technician / administrator roles first, then add RLS policies
--    and test them with real Supabase JWTs.
-- 4. Keep the Supabase service-role key off the frontend. A browser client
--    may only use the public anon/publishable key, protected by RLS.
-- ============================================================================
