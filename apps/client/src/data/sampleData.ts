import type { FaultTicket, Lab } from "@/types";

/**
 * DEMONSTRATION DATA — NOT A DATABASE.
 *
 * These records are loaded into memory on every page refresh. They are
 * realistic teaching-lab incidents so the prototype can be presented
 * without external services. When Supabase is connected, this module
 * should be removed in favour of `labService` and `faultTicketService`.
 */

export const sampleLabs: Lab[] = [
  {
    id: "6f1c9a2e-1b7d-4c3a-9e01-000000000001",
    lab_code: "LAB-NET-01",
    lab_name: "Computer Networks Laboratory",
    building: "Engineering Building, Room 204",
    created_at: "2025-09-01T08:00:00.000Z",
  },
  {
    id: "6f1c9a2e-1b7d-4c3a-9e01-000000000002",
    lab_code: "LAB-CS-02",
    lab_name: "Computer Systems Laboratory",
    building: "Computing Centre, Room 118",
    created_at: "2025-09-01T08:00:00.000Z",
  },
  {
    id: "6f1c9a2e-1b7d-4c3a-9e01-000000000003",
    lab_code: "LAB-EL-03",
    lab_name: "Electronics Laboratory",
    building: "Engineering Building, Room 112",
    created_at: "2025-09-01T08:00:00.000Z",
  },
  {
    id: "6f1c9a2e-1b7d-4c3a-9e01-000000000004",
    lab_code: "LAB-SE-04",
    lab_name: "Software Engineering Laboratory",
    building: "Innovation Wing, Room 305",
    created_at: "2025-09-01T08:00:00.000Z",
  },
];

export const sampleFaultTickets: FaultTicket[] = [
  {
    id: "a1f4c2d8-7e11-4b62-9c31-000000001048",
    ticket_number: "FT-2026-1048",
    lab_id: "6f1c9a2e-1b7d-4c3a-9e01-000000000001",
    equipment_name: "Dell OptiPlex 7090 — Workstation 14",
    title: "Desktop PC will not power on",
    description:
      "Workstation 14 does not power on. The power LED stays off and the monitor reports no signal. Other machines on the same bench are working, so the issue appears isolated to this unit.",
    priority: "High",
    status: "Open",
    reported_by: "Ama Mensah",
    created_at: "2026-11-30T08:42:00.000Z",
    updated_at: "2026-11-30T08:42:00.000Z",
  },
  {
    id: "a1f4c2d8-7e11-4b62-9c31-000000001047",
    ticket_number: "FT-2026-1047",
    lab_id: "6f1c9a2e-1b7d-4c3a-9e01-000000000001",
    equipment_name: "Cisco Catalyst 2960 — Switch Rack B",
    title: "Network switch intermittently dropping connections",
    description:
      "Bench 5 and Bench 6 lose network connectivity for several seconds at a time during practical sessions. The uplink indicator on Switch Rack B flickers when the drop occurs.",
    priority: "High",
    status: "In Progress",
    reported_by: "Daniel Okafor",
    created_at: "2026-11-29T16:10:00.000Z",
    updated_at: "2026-11-30T07:55:00.000Z",
  },
  {
    id: "a1f4c2d8-7e11-4b62-9c31-000000001046",
    ticket_number: "FT-2026-1046",
    lab_id: "6f1c9a2e-1b7d-4c3a-9e01-000000000002",
    equipment_name: "HP LaserJet Pro M404dn — Printer 2",
    title: "Laboratory printer jams on every print job",
    description:
      "Printer 2 pulls paper from Tray 1 at an angle and jams before reaching the fuser. The error clears after opening the rear door, but the next job jams in the same place.",
    priority: "Medium",
    status: "In Progress",
    reported_by: "Priya Nair",
    created_at: "2026-11-29T10:25:00.000Z",
    updated_at: "2026-11-29T15:40:00.000Z",
  },
  {
    id: "a1f4c2d8-7e11-4b62-9c31-000000001045",
    ticket_number: "FT-2026-1045",
    lab_id: "6f1c9a2e-1b7d-4c3a-9e01-000000000002",
    equipment_name: "Dell UltraSharp U2422H — Workstation 07",
    title: "Monitor displays vertical lines",
    description:
      "The monitor at Workstation 07 shows several green vertical lines across the right third of the screen. The lines remain after swapping the display cable with a known working one.",
    priority: "Low",
    status: "Open",
    reported_by: "Liam Chen",
    created_at: "2026-11-28T14:05:00.000Z",
    updated_at: "2026-11-28T14:05:00.000Z",
  },
  {
    id: "a1f4c2d8-7e11-4b62-9c31-000000001044",
    ticket_number: "FT-2026-1044",
    lab_id: "6f1c9a2e-1b7d-4c3a-9e01-000000000001",
    equipment_name: "Wall port N-22 — Bench 5",
    title: "Ethernet wall port has no link",
    description:
      "The wall port labelled N-22 does not provide a link light on any lab machine. A different cable was tested and the port still fails to negotiate a connection.",
    priority: "Medium",
    status: "Resolved",
    reported_by: "Sofia Alvarez",
    created_at: "2026-11-27T09:15:00.000Z",
    updated_at: "2026-11-28T11:20:00.000Z",
  },
  {
    id: "a1f4c2d8-7e11-4b62-9c31-000000001043",
    ticket_number: "FT-2026-1043",
    lab_id: "6f1c9a2e-1b7d-4c3a-9e01-000000000003",
    equipment_name: "Tektronix TBS2000 — Bench 3",
    title: "Oscilloscope channel 2 not reading input",
    description:
      "Channel 2 displays a flat trace even when connected to a known 1 kHz test signal. Channel 1 works correctly with the same probe and cable.",
    priority: "High",
    status: "In Progress",
    reported_by: "Noah Williams",
    created_at: "2026-11-26T13:40:00.000Z",
    updated_at: "2026-11-29T09:10:00.000Z",
  },
  {
    id: "a1f4c2d8-7e11-4b62-9c31-000000001042",
    ticket_number: "FT-2026-1042",
    lab_id: "6f1c9a2e-1b7d-4c3a-9e01-000000000004",
    equipment_name: "VMware host SE-01",
    title: "Development VM fails to start",
    description:
      "The Ubuntu development VM used for the cloud computing practical stops at the boot screen with a disk I/O error. Other virtual machines on host SE-01 start normally.",
    priority: "High",
    status: "Open",
    reported_by: "Fatima Zahra",
    created_at: "2026-11-26T09:05:00.000Z",
    updated_at: "2026-11-26T09:05:00.000Z",
  },
  {
    id: "a1f4c2d8-7e11-4b62-9c31-000000001041",
    ticket_number: "FT-2026-1041",
    lab_id: "6f1c9a2e-1b7d-4c3a-9e01-000000000003",
    equipment_name: "Hakko FX-888D — Bench 6",
    title: "Soldering station temperature unstable",
    description:
      "The soldering iron heats normally but the displayed temperature fluctuates by more than 40 °C while idle. The tip was replaced and the fault continues.",
    priority: "Medium",
    status: "Resolved",
    reported_by: "Ethan Park",
    created_at: "2026-11-25T11:30:00.000Z",
    updated_at: "2026-11-27T14:05:00.000Z",
  },
  {
    id: "a1f4c2d8-7e11-4b62-9c31-000000001040",
    ticket_number: "FT-2026-1040",
    lab_id: "6f1c9a2e-1b7d-4c3a-9e01-000000000004",
    equipment_name: "Workstation SE-12 — Keyboard and mouse",
    title: "Keyboard and mouse unresponsive at workstation",
    description:
      "Neither the keyboard nor the mouse responds after signing in to Workstation SE-12. The devices work when connected to the neighbouring workstation.",
    priority: "Low",
    status: "Resolved",
    reported_by: "Grace Mwangi",
    created_at: "2026-11-24T15:20:00.000Z",
    updated_at: "2026-11-25T10:15:00.000Z",
  },
  {
    id: "a1f4c2d8-7e11-4b62-9c31-000000001039",
    ticket_number: "FT-2026-1039",
    lab_id: "6f1c9a2e-1b7d-4c3a-9e01-000000000004",
    equipment_name: "Epson EB-L200SW — Seminar Area",
    title: "Projector cannot connect to instructor laptop",
    description:
      "The seminar-area projector does not detect the instructor laptop over HDMI. The projector works with the installed podium PC, and the laptop works with another display.",
    priority: "Medium",
    status: "Open",
    reported_by: "Omar Haddad",
    created_at: "2026-11-24T08:50:00.000Z",
    updated_at: "2026-11-24T08:50:00.000Z",
  },
  {
    id: "a1f4c2d8-7e11-4b62-9c31-000000001038",
    ticket_number: "FT-2026-1038",
    lab_id: "6f1c9a2e-1b7d-4c3a-9e01-000000000001",
    equipment_name: "Patch panel port N-07 — Bench 2",
    title: "Patch cable damaged at bench 2",
    description:
      "The patch cable connecting Bench 2 to port N-07 has a exposed inner wire near the RJ-45 connector. The connection drops whenever the cable is moved.",
    priority: "Low",
    status: "Resolved",
    reported_by: "Isabella Rossi",
    created_at: "2026-11-22T10:35:00.000Z",
    updated_at: "2026-11-23T09:30:00.000Z",
  },
  {
    id: "a1f4c2d8-7e11-4b62-9c31-000000001037",
    ticket_number: "FT-2026-1037",
    lab_id: "6f1c9a2e-1b7d-4c3a-9e01-000000000003",
    equipment_name: "APC Smart-UPS 1500 — Rack 1",
    title: "UPS beeping and showing battery fault",
    description:
      "The rack UPS emits a continuous warning tone and the battery indicator is red. The connected equipment remains powered, but the display reports that the battery has failed.",
    priority: "High",
    status: "Resolved",
    reported_by: "Kwame Boateng",
    created_at: "2026-11-21T12:00:00.000Z",
    updated_at: "2026-11-24T16:25:00.000Z",
  },
];
