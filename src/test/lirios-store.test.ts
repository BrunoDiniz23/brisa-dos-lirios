import { describe, expect, it } from "vitest";
import {
  computeMonthlySeries,
  computeRevenueByLine,
  computeSummary,
  filterRecords,
  getBookedSlotsForDate,
  recordsToCsv,
  type LiriosRecord,
} from "@/lib/lirios-store";

const SAMPLE: LiriosRecord[] = [
  {
    id: "1",
    date: "2026-12-10",
    line: "biquinis",
    kind: "receita",
    amountCents: 20000,
    description: "Conjunto Lírio Pérola",
    channel: "Vitrine",
    status: "confirmado",
    source: "pedido_site",
  },
  {
    id: "2",
    date: "2026-12-27",
    timeSlot: "10:00",
    line: "sobrancelhas",
    kind: "receita",
    amountCents: 7500,
    description: "Design com Henna",
    channel: "Agenda online",
    status: "agendado",
    source: "agenda_estudio",
  },
  {
    id: "3",
    date: "2026-12-27",
    timeSlot: "14:30",
    line: "cilios",
    kind: "receita",
    amountCents: 12500,
    description: "Lash Lifting",
    channel: "Agenda online",
    status: "agendado",
    source: "agenda_estudio",
  },
  {
    id: "4",
    date: "2026-12-27",
    timeSlot: "16:30",
    line: "cilios",
    kind: "receita",
    amountCents: 19000,
    description: "Cancelado",
    channel: "Agenda online",
    status: "cancelado",
    source: "agenda_estudio",
  },
  {
    id: "5",
    date: "2026-12-12",
    line: "biquinis",
    kind: "despesa",
    amountCents: 10000,
    description: "Tecido canelado",
    channel: "Fornecedor",
    status: "concluido",
    source: "manual",
  },
];

describe("lirios-store", () => {
  it("computes revenue, expenses, net profit, and scheduled count excluding cancelled", () => {
    const dec = filterRecords(SAMPLE, { period: "month", referenceDate: "2026-12-26" });
    const s = computeSummary(dec);
    expect(s.totalRevenueCents).toBe(40000);
    expect(s.totalExpenseCents).toBe(10000);
    expect(s.netProfitCents).toBe(30000);
    expect(s.biquinisCents).toBe(20000);
    expect(s.sobrancelhasCents).toBe(7500);
    expect(s.ciliosCents).toBe(12500);
    expect(s.scheduledCount).toBe(2);
  });

  it("calculates revenue breakdown percentages summing to 100%", () => {
    const breakdown = computeRevenueByLine(SAMPLE);
    expect(breakdown).toHaveLength(3);
    const totalPct = breakdown.reduce((sum, l) => sum + l.sharePct, 0);
    expect(totalPct).toBeCloseTo(100, 4);
  });

  it("returns only non-cancelled booked slots for a given date", () => {
    const slots = getBookedSlotsForDate(SAMPLE, "2026-12-27");
    expect(slots).toEqual(["10:00", "14:30"]);
  });

  it("builds monthly chart series across the 3 lines", () => {
    const series = computeMonthlySeries(SAMPLE, 2026);
    const dec = series.find((p) => p.month === "12");
    expect(dec?.biquinis).toBe(200);
    expect(dec?.sobrancelhas).toBe(75);
    expect(dec?.cilios).toBe(125);
  });

  it("exports semicolon-delimited CSV in pt-BR decimal format", () => {
    const csv = recordsToCsv([SAMPLE[1]!]);
    expect(csv).toContain("Design de Sobrancelhas");
    expect(csv).toContain("75,00");
    expect(csv).toContain("10:00");
  });
});
