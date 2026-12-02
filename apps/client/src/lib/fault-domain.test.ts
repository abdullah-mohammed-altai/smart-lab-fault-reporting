import { describe, expect, it } from "vitest";
import { sampleFaultTickets, sampleLabs } from "@/data/sampleData";
import {
  calculateFaultStats,
  filterFaultTickets,
  summariseLabs,
} from "@/lib/fault-stats";
import { validateFaultForm } from "@/lib/validation";

describe("fault domain helpers", () => {
  it("counts each status and the total", () => {
    expect(calculateFaultStats(sampleFaultTickets)).toEqual({
      total: 12,
      open: 4,
      inProgress: 3,
      resolved: 5,
    });
  });

  it("summarises tickets by laboratory without losing empty labs", () => {
    const summaries = summariseLabs(sampleLabs, sampleFaultTickets);
    expect(summaries).toHaveLength(4);
    expect(summaries.find((item) => item.lab.lab_code === "LAB-NET-01")?.total).toBe(4);
    expect(summaries.find((item) => item.lab.lab_code === "LAB-CS-02")?.open).toBe(1);
  });

  it("searches title and ticket number, then combines filters", () => {
    const byTicket = filterFaultTickets(sampleFaultTickets, sampleLabs, {
      query: "FT-2026-1043",
      labCode: "all",
      status: "all",
      priority: "all",
    });
    expect(byTicket).toHaveLength(1);
    expect(byTicket[0]?.title).toContain("Oscilloscope");

    const combined = filterFaultTickets(sampleFaultTickets, sampleLabs, {
      query: "network",
      labCode: "LAB-NET-01",
      status: "In Progress",
      priority: "High",
    });
    expect(combined).toHaveLength(1);
    expect(combined[0]?.ticket_number).toBe("FT-2026-1047");
  });

  it("rejects an empty submission and accepts a complete report", () => {
    expect(
      validateFaultForm({
        lab_id: "",
        equipment_name: "",
        title: "",
        description: "",
        priority: "Medium",
        status: "Open",
        reported_by: "",
      }),
    ).toMatchObject({
      lab_id: expect.any(String),
      equipment_name: expect.any(String),
      title: expect.any(String),
      description: expect.any(String),
      reported_by: expect.any(String),
    });

    expect(
      validateFaultForm({
        lab_id: sampleLabs[0]?.id ?? "",
        equipment_name: "Dell OptiPlex 7090",
        title: "Workstation will not boot",
        description:
          "The workstation shows no display output and the power indicator remains off.",
        priority: "High",
        status: "Open",
        reported_by: "Ama Mensah",
      }),
    ).toEqual({});
  });
});
