# Smart Lab Fault Reporting & Tracking System

A responsive academic frontend prototype for reporting and tracking technical
faults in university teaching laboratories.

> **Prototype status:** frontend only. All records live in temporary in-memory
> state and reset on page refresh. The app is **not** connected to Supabase and
> does not persist data to a cloud database.

## 1. Stack and scope

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- shadcn/ui primitives (Radix UI)
- Lucide React icons
- React Router
- Sonner notifications

The scope is deliberately limited to the three requested pages, the ticket
workflow, four teaching laboratories, and a clean data-service seam for future
Supabase integration. There is no authentication, registration, backend,
file upload, email, or real-time subscription.

## 2. Run locally

Requirements: Node.js 20+ and pnpm 10+.

```bash
# from the project root
pnpm install
pnpm --filter client dev
```

Open `http://localhost:3100`.

Production build:

```bash
pnpm --filter client build
```

The static build is written to `apps/client/dist`.

Useful focused checks:

```bash
pnpm --filter client exec tsc -p tsconfig.app.json --noEmit
pnpm --filter client exec vitest run src/lib/fault-domain.test.ts
```

The project's platform local gate also passes:

```bash
skywork-cli website validate --path . --gate local
```

## 3. Project structure

```text
smart-lab-fault-system/
├── README.md
├── database/
│   └── schema.sql                  # Draft PostgreSQL/Supabase schema
├── apps/client/
│   ├── index.html
│   └── src/
│       ├── App.tsx                 # Route table and providers
│       ├── main.tsx                # Client bootstrap
│       ├── index.css               # Tailwind theme tokens
│       ├── components/
│       │   ├── common/             # PageHeader, PrototypeNotice
│       │   ├── dashboard/          # StatCard, lab chart, quick actions
│       │   ├── faults/             # Table, badges, form, details, delete
│       │   ├── layout/             # AppShell, sidebar, top bar
│       │   └── ui/                 # shadcn/ui primitives (reused as-is)
│       ├── data/
│       │   └── sampleData.ts       # 4 labs + 12 realistic sample tickets
│       ├── hooks/
│       │   └── useFaultTickets.tsx # Shared in-memory ticket state
│       ├── lib/
│       │   ├── fault-stats.ts      # Counts, lab summaries, filtering
│       │   ├── fault-ui.ts         # Status/priority visual tokens
│       │   ├── format.ts           # Date/time formatting
│       │   └── validation.ts       # Ticket form validation
│       ├── pages/
│       │   ├── dashboard/
│       │   ├── reports/
│       │   ├── laboratories/
│       │   └── not-found/
│       ├── services/
│       │   ├── faultTicketService.ts  # REPLACE THIS WITH SUPABASE
│       │   └── labService.ts          # REPLACE THIS WITH SUPABASE
│       └── types/
│           └── index.ts            # Domain types matching the SQL schema
```

The running application contains no authentication flow or login route. The
scaffold keeps an unrouted reference auth page only to satisfy its generated
contract anchors; it is not linked from the product navigation.

## 4. Pages and main components

### Dashboard (`/`)

- Four live statistic cards: Total, Open, In Progress, Resolved.
- Recent fault table with ticket, laboratory, equipment, priority, status,
  date and actions.
- Compact faults-by-laboratory bar chart, grouped by status.
- Quick actions to create a report or review open tickets.
- Temporary-data notice so the academic boundary is explicit.

### Fault Reports (`/reports`)

- Complete register with all 12 sample records.
- Search by ticket number, title, or equipment.
- Laboratory, status, and priority filters, stored in the URL so a filtered
  view can be bookmarked or linked from the laboratory cards.
- Loading skeleton, service-error state with retry, and separate empty states
  for "no records" and "no matching filters".
- Row actions: view, edit, delete.
- Status badge menu for quick Open → In Progress → Resolved transitions.

### Laboratories (`/laboratories`)

- Four required teaching laboratories.
- Code, building, related-report count, open/in-progress/resolved breakdown,
  status bar and a "View reports" link that opens the pre-filtered register.
- Read-only by design; laboratory CRUD is out of scope.

### Shared dialogs

- `FaultFormDialog`: create and edit with inline validation, saving state,
  success/error toast, and reset after a successful submission.
- `FaultDetailsDialog`: complete record, status controls, edit and delete.
- `DeleteFaultDialog`: explicit confirmation before removal.

## 5. Implemented prototype interactions

1. Navigate between Dashboard, Fault Reports, and Laboratories on desktop and
   mobile.
2. Open the new-fault form from the top page action, sidebar, dashboard, quick
   actions, or empty state.
3. Submit a validated report; it receives a new `FT-YYYY-NNNN` number and appears
   at the top of the register.
4. View full ticket details.
5. Edit every editable ticket field.
6. Change status from the table badge or the details dialog.
7. Delete a ticket only after confirmation.
8. Search and combine laboratory/status/priority filters.
9. See all dashboard statistics, recent reports and laboratory counts update
   immediately after create, update, or delete.
10. See loading, empty, filtered-empty, success, and error states.

## 6. Data model

The TypeScript types intentionally use the future database column names:

| `labs` | Type | Notes |
| --- | --- | --- |
| `id` | UUID | Primary key |
| `lab_code` | VARCHAR | Unique, e.g. `LAB-NET-01` |
| `lab_name` | VARCHAR | Display name |
| `building` | VARCHAR | Room / location |
| `created_at` | TIMESTAMP | Defaults to now |

| `fault_tickets` | Type | Notes |
| --- | --- | --- |
| `id` | UUID | Primary key |
| `ticket_number` | VARCHAR | Unique, e.g. `FT-2026-1048` |
| `lab_id` | UUID | FK → `labs.id` |
| `equipment_name` | VARCHAR | Required |
| `title` | VARCHAR | Required |
| `description` | TEXT | Required |
| `priority` | VARCHAR | `Low`, `Medium`, `High` |
| `status` | VARCHAR | `Open`, `In Progress`, `Resolved` |
| `reported_by` | VARCHAR | Required |
| `created_at` | TIMESTAMP | Defaults to now |
| `updated_at` | TIMESTAMP | Updated on edit |

Relationship: one laboratory has many fault tickets; each ticket belongs to
exactly one laboratory.

The draft DDL, constraints, indexes and optional laboratory seed rows are in
[`database/schema.sql`](database/schema.sql).

## 7. Where the temporary data lives

`src/services/faultTicketService.ts` is the only read/write seam for tickets.
It is clearly marked as an **in-memory prototype service**. It keeps a
module-level array seeded from `src/data/sampleData.ts`, adds realistic
simulated latency, and returns copies so the UI cannot mutate its store
directly.

`src/services/labService.ts` does the same for the four read-only laboratories.
`src/hooks/useFaultTickets.tsx` calls these services once, keeps the result in
React state, and exposes create/update/delete actions. Every page consumes that
shared state, which is why dashboard counts and laboratory totals stay in sync.

Nothing is written to `localStorage`, `sessionStorage`, IndexedDB, cookies, or
the network.

## 8. Supabase integration checklist

This prototype intentionally stops before the cloud layer. To connect it:

1. **Create the Supabase project yourself.** Do not commit project secrets.
2. **Review and run `database/schema.sql`** in the Supabase SQL editor. Confirm
   the two tables, foreign key, unique ticket number, check constraints and
   indexes.
3. **Add the Supabase JavaScript client** to the frontend (for example
   `@supabase/supabase-js`). A future implementation may use the scaffold's
   existing server route pattern instead of browser-side queries; either way,
   only a public anon/publishable key may ever reach the browser.
4. **Configure environment variables outside source control.** For a
   browser-side client this would typically be `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY`. Never put a service-role key in `VITE_*` or any
   client file. The current project contains no keys or secrets.
5. **Design authentication and RLS.** Create student, technician and
   administrator roles, then add Row Level Security policies. Do not expose an
   unrestricted table.
6. **Replace `labService.list()`** with a Supabase `select` from `labs`, mapped
   to the existing `Lab` type.
7. **Replace each method in `faultTicketService`:**
   - `list` → select tickets, newest first, joined with lab data if desired.
   - `create` → insert a validated ticket and return the inserted row.
   - `update` → update by `id`, set `updated_at`, return the updated row.
   - `remove` → delete by `id`.
   Keep the exported signatures stable so pages and dialogs do not change.
8. **Move ticket-number generation server-side.** Use a transaction-safe
   sequence/function and retry on the unique constraint. The prototype's
   browser-side `nextTicketNumber()` is demonstration-only.
9. **Let the database own timestamps** (`now()` defaults and a trigger or
   server update for `updated_at`) rather than trusting client clocks.
10. **Map Supabase errors** to the readable messages used by the dialogs and
    keep the existing loading/error/empty states.
11. **Remove `sampleData.ts`** or keep it behind a clearly separated seed
    script. Do not mix sample rows into production by accident.
12. **Test the real boundaries:** RLS with each role, duplicate ticket numbers,
    deleting a laboratory that still has tickets, failed inserts, and
    concurrent status changes.

The service files contain short comments showing the intended query shape, but
they are comments only — no HTTP request or database call is implemented.

## 9. Current limitations

- No cloud persistence: refresh restores the 12 sample tickets.
- No authentication, authorization, or role-based UI.
- No real-time updates or multi-user concurrency.
- No laboratory create/edit/delete, attachments, comments, or audit history.
- Ticket numbers and timestamps are generated in the browser for the demo.
- The production build and platform local gate pass. Application TypeScript
  passes with `tsc -p tsconfig.app.json --noEmit`. A full `tsc -b` also checks
  the scaffold's own `vite.config.ts`, which reports pre-existing missing Babel
  type declarations; this does not affect the Vite build.

## 10. Academic integrity note

This stage is a frontend prototype. It deliberately does not claim cloud
persistence, a deployed backend, or a completed Supabase integration. The
service layer, SQL draft and checklist above are provided so the student can
implement and explain the real cloud connection themselves.
