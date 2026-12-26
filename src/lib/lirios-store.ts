export type LiriosRevenueLine = "biquinis" | "sobrancelhas" | "cilios";
export type LiriosRecordKind = "receita" | "despesa";
export type LiriosRecordStatus = "agendado" | "confirmado" | "concluido" | "cancelado";
export type LiriosRecordSource = "pedido_site" | "agenda_estudio" | "manual" | "exemplo";
export type LiriosPeriodFilter = "month" | "quarter" | "year";
export type LiriosLineFilter = "all" | LiriosRevenueLine;

export type LiriosRecord = {
  id: string;
  date: string; // YYYY-MM-DD
  timeSlot?: string; // HH:MM for appointments
  line: LiriosRevenueLine;
  kind: LiriosRecordKind;
  amountCents: number;
  description: string;
  channel: string;
  status: LiriosRecordStatus;
  source: LiriosRecordSource;
  customerName?: string;
  serviceId?: string;
};

export const LIRIOS_STORE_KEY = "brisa-lirios-store-v1";

export const LIRIOS_LINE_META: Record<
  LiriosRevenueLine,
  { label: string; shortLabel: string; colorVar: string }
> = {
  biquinis: {
    label: "Biquínis & Moda Praia",
    shortLabel: "Biquínis",
    colorVar: "var(--rose)",
  },
  sobrancelhas: {
    label: "Design de Sobrancelhas",
    shortLabel: "Sobrancelhas",
    colorVar: "var(--champagne)",
  },
  cilios: {
    label: "Design & Extensão de Cílios",
    shortLabel: "Cílios",
    colorVar: "var(--sage)",
  },
};

export const ALL_LIRIOS_LINES: LiriosRevenueLine[] = ["biquinis", "sobrancelhas", "cilios"];

const MONTH_LABELS = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

/** Registros iniciais ilustrativos de 2026 até que pedidos e agendamentos reais sejam adicionados. */
export const INITIAL_LIRIOS_RECORDS: LiriosRecord[] = [
  { id: "lr-01", date: "2026-07-11", line: "biquinis", kind: "receita", amountCents: 148000, description: "Pedidos coleção Pérola & Sálvia", channel: "Instagram", status: "concluido", source: "exemplo" },
  { id: "lr-02", date: "2026-07-19", line: "sobrancelhas", kind: "receita", amountCents: 68000, description: "Atendimentos design e henna (semana)", channel: "Estúdio", status: "concluido", source: "exemplo" },
  { id: "lr-03", date: "2026-07-24", line: "cilios", kind: "receita", amountCents: 79000, description: "Lash Lifting e Fio a Fio (julho)", channel: "Estúdio", status: "concluido", source: "exemplo" },
  { id: "lr-04", date: "2026-07-28", line: "biquinis", kind: "despesa", amountCents: 52000, description: "Malha canelada UV50+ e aviamentos", channel: "Fornecedor", status: "concluido", source: "exemplo" },

  { id: "lr-05", date: "2026-08-09", line: "biquinis", kind: "receita", amountCents: 184000, description: "Vendas conjuntos agosto", channel: "WhatsApp", status: "concluido", source: "exemplo" },
  { id: "lr-06", date: "2026-08-18", line: "sobrancelhas", kind: "receita", amountCents: 81000, description: "Brow lamination e design personalizado", channel: "Estúdio", status: "concluido", source: "exemplo" },
  { id: "lr-07", date: "2026-08-25", line: "cilios", kind: "receita", amountCents: 94000, description: "Volume Brasileiro e manutenções", channel: "Estúdio", status: "concluido", source: "exemplo" },
  { id: "lr-08", date: "2026-08-27", line: "cilios", kind: "despesa", amountCents: 31000, description: "Fios Y, cola e pads descartáveis", channel: "Fornecedor", status: "concluido", source: "exemplo" },

  { id: "lr-09", date: "2026-09-12", line: "biquinis", kind: "receita", amountCents: 206000, description: "Coleção Brisa Rosa Antigo", channel: "Instagram", status: "concluido", source: "exemplo" },
  { id: "lr-10", date: "2026-09-20", line: "sobrancelhas", kind: "receita", amountCents: 74000, description: "Semana de atendimentos sobrancelhas", channel: "Estúdio", status: "concluido", source: "exemplo" },
  { id: "lr-11", date: "2026-09-26", line: "cilios", kind: "receita", amountCents: 91000, description: "Extensão Fio a Fio e Lash Lifting", channel: "Estúdio", status: "concluido", source: "exemplo" },

  { id: "lr-12", date: "2026-10-08", line: "biquinis", kind: "receita", amountCents: 238000, description: "Kits Verão e Saídas Pareô", channel: "Vitrine", status: "concluido", source: "exemplo" },
  { id: "lr-13", date: "2026-10-16", line: "sobrancelhas", kind: "receita", amountCents: 89000, description: "Design com henna e brow lamination", channel: "Estúdio", status: "concluido", source: "exemplo" },
  { id: "lr-14", date: "2026-10-24", line: "cilios", kind: "receita", amountCents: 112000, description: "Volume Brasileiro outubro", channel: "Estúdio", status: "concluido", source: "exemplo" },
  { id: "lr-15", date: "2026-10-29", line: "biquinis", kind: "despesa", amountCents: 76000, description: "Costura e saquinhos em algodão cru", channel: "Fornecedor", status: "concluido", source: "exemplo" },

  { id: "lr-16", date: "2026-11-10", line: "biquinis", kind: "receita", amountCents: 294000, description: "Pré-verão conjuntos autorais", channel: "Instagram", status: "concluido", source: "exemplo" },
  { id: "lr-17", date: "2026-11-19", line: "sobrancelhas", kind: "receita", amountCents: 98000, description: "Agenda completa sobrancelhas", channel: "Estúdio", status: "concluido", source: "exemplo" },
  { id: "lr-18", date: "2026-11-26", line: "cilios", kind: "receita", amountCents: 129000, description: "Fio a Fio e manutenções novembro", channel: "Estúdio", status: "concluido", source: "exemplo" },
  { id: "lr-19", date: "2026-11-28", line: "sobrancelhas", kind: "despesa", amountCents: 28000, description: "Henna profissional e séruns nutritivos", channel: "Fornecedor", status: "concluido", source: "exemplo" },

  { id: "lr-20", date: "2026-12-08", line: "biquinis", kind: "receita", amountCents: 215000, description: "Kit Lírio Pérola & Algodão (pedidos)", channel: "Vitrine", status: "confirmado", source: "exemplo" },
  { id: "lr-21", date: "2026-12-16", line: "biquinis", kind: "receita", amountCents: 149000, description: "Conjunto Duna Areia (pronta entrega)", channel: "WhatsApp", status: "confirmado", source: "exemplo" },
  { id: "lr-22", date: "2026-12-21", line: "cilios", kind: "receita", amountCents: 96000, description: "Volume Brasileiro e Lash Lifting — dez", channel: "Estúdio", status: "confirmado", source: "exemplo" },
  { id: "lr-23", date: "2026-12-27", timeSlot: "10:00", line: "sobrancelhas", kind: "receita", amountCents: 7500, description: "Design com Henna — Mariana C.", channel: "Agenda online", status: "agendado", source: "exemplo", customerName: "Mariana C.", serviceId: "srv-design-henna" },
  { id: "lr-24", date: "2026-12-27", timeSlot: "14:30", line: "cilios", kind: "receita", amountCents: 13500, description: "Lash Lifting — Beatriz L.", channel: "Agenda online", status: "agendado", source: "exemplo", customerName: "Beatriz L.", serviceId: "srv-lash-lifting" },
  { id: "lr-25", date: "2026-12-19", line: "biquinis", kind: "despesa", amountCents: 54000, description: "Fitas de seda e caixas presenteáveis", channel: "Fornecedor", status: "concluido", source: "exemplo" },
];

export function filterRecords(
  records: LiriosRecord[],
  options: {
    line?: LiriosLineFilter;
    period?: LiriosPeriodFilter;
    referenceDate?: string;
    search?: string;
    includeCancelled?: boolean;
  },
): LiriosRecord[] {
  const line = options.line ?? "all";
  const period = options.period ?? "year";
  const ref = options.referenceDate ?? "2026-12-26";
  const [refYearStr, refMonthStr] = ref.split("-");
  const refYear = Number(refYearStr) || 2026;
  const refMonth = Number(refMonthStr) || 12;
  const refQuarter = Math.floor((refMonth - 1) / 3);
  const query = options.search?.trim().toLowerCase() ?? "";

  return records.filter((r) => {
    if (!options.includeCancelled && r.status === "cancelado") return false;
    if (line !== "all" && r.line !== line) return false;

    const [yStr, mStr] = r.date.split("-");
    const y = Number(yStr);
    const m = Number(mStr);
    if (period === "month" && (y !== refYear || m !== refMonth)) return false;
    if (period === "quarter" && (y !== refYear || Math.floor((m - 1) / 3) !== refQuarter)) {
      return false;
    }
    if (period === "year" && y !== refYear) return false;

    if (query) {
      const hay = `${r.description} ${r.channel} ${r.customerName ?? ""} ${LIRIOS_LINE_META[r.line].label}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

export type LiriosSummary = {
  totalRevenueCents: number;
  totalExpenseCents: number;
  netProfitCents: number;
  biquinisCents: number;
  sobrancelhasCents: number;
  ciliosCents: number;
  scheduledCount: number;
  activeCount: number;
};

export function computeSummary(records: LiriosRecord[]): LiriosSummary {
  let totalRevenueCents = 0;
  let totalExpenseCents = 0;
  let biquinisCents = 0;
  let sobrancelhasCents = 0;
  let ciliosCents = 0;
  let scheduledCount = 0;
  let activeCount = 0;

  for (const r of records) {
    if (r.status === "cancelado") continue;
    activeCount += 1;
    if (r.status === "agendado") scheduledCount += 1;
    if (r.kind === "receita") {
      totalRevenueCents += r.amountCents;
      if (r.line === "biquinis") biquinisCents += r.amountCents;
      else if (r.line === "sobrancelhas") sobrancelhasCents += r.amountCents;
      else ciliosCents += r.amountCents;
    } else {
      totalExpenseCents += r.amountCents;
    }
  }

  return {
    totalRevenueCents,
    totalExpenseCents,
    netProfitCents: totalRevenueCents - totalExpenseCents,
    biquinisCents,
    sobrancelhasCents,
    ciliosCents,
    scheduledCount,
    activeCount,
  };
}

export function computeRevenueByLine(records: LiriosRecord[]) {
  const map: Record<LiriosRevenueLine, number> = {
    biquinis: 0,
    sobrancelhas: 0,
    cilios: 0,
  };
  let total = 0;
  for (const r of records) {
    if (r.status === "cancelado" || r.kind !== "receita") continue;
    map[r.line] += r.amountCents;
    total += r.amountCents;
  }
  return ALL_LIRIOS_LINES.map((line) => ({
    line,
    ...LIRIOS_LINE_META[line],
    revenueCents: map[line],
    sharePct: total > 0 ? (map[line] / total) * 100 : 0,
  })).sort((a, b) => b.revenueCents - a.revenueCents);
}

export function computeMonthlySeries(records: LiriosRecord[], year = 2026) {
  const buckets = MONTH_LABELS.map((label, idx) => ({
    month: String(idx + 1).padStart(2, "0"),
    label,
    biquinisCents: 0,
    sobrancelhasCents: 0,
    ciliosCents: 0,
  }));

  for (const r of records) {
    if (r.status === "cancelado" || r.kind !== "receita") continue;
    const [yStr, mStr] = r.date.split("-");
    if (Number(yStr) !== year) continue;
    const bucket = buckets[Number(mStr) - 1];
    if (!bucket) continue;
    if (r.line === "biquinis") bucket.biquinisCents += r.amountCents;
    else if (r.line === "sobrancelhas") bucket.sobrancelhasCents += r.amountCents;
    else bucket.ciliosCents += r.amountCents;
  }

  return buckets
    .filter((b, i) => i >= 6 || b.biquinisCents > 0 || b.sobrancelhasCents > 0 || b.ciliosCents > 0)
    .map((b) => ({
      month: b.month,
      label: b.label,
      biquinis: Math.round(b.biquinisCents) / 100,
      sobrancelhas: Math.round(b.sobrancelhasCents) / 100,
      cilios: Math.round(b.ciliosCents) / 100,
    }));
}

export function getBookedSlotsForDate(records: LiriosRecord[], date: string): string[] {
  return records
    .filter(
      (r) =>
        r.date === date &&
        r.timeSlot &&
        r.status !== "cancelado" &&
        (r.line === "sobrancelhas" || r.line === "cilios"),
    )
    .map((r) => r.timeSlot as string);
}

export function recordsToCsv(records: LiriosRecord[]): string {
  const header = ["Data", "Horário", "Frente", "Tipo", "Valor (R$)", "Canal", "Status", "Descrição"];
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const rows = records.map((r) => [
    r.date,
    r.timeSlot ?? "",
    LIRIOS_LINE_META[r.line].label,
    r.kind === "receita" ? "Receita" : "Despesa",
    (r.amountCents / 100).toFixed(2).replace(".", ","),
    r.channel,
    r.status,
    r.description,
  ]);
  return [header, ...rows].map((row) => row.map(esc).join(";")).join("\n");
}

export function loadRecords(): LiriosRecord[] {
  if (typeof window === "undefined") return INITIAL_LIRIOS_RECORDS;
  try {
    const raw = window.localStorage.getItem(LIRIOS_STORE_KEY);
    if (!raw) return INITIAL_LIRIOS_RECORDS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LiriosRecord[]) : INITIAL_LIRIOS_RECORDS;
  } catch {
    return INITIAL_LIRIOS_RECORDS;
  }
}

export function saveRecords(items: LiriosRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LIRIOS_STORE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent("lirios-store-updated"));
  } catch {
    // ignore storage errors
  }
}

export function addRecord(entry: Omit<LiriosRecord, "id"> & { id?: string }): LiriosRecord[] {
  const current = loadRecords();
  const next: LiriosRecord = {
    ...entry,
    id: entry.id ?? `lr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  };
  const updated = [next, ...current];
  saveRecords(updated);
  return updated;
}

export function updateRecordStatus(id: string, status: LiriosRecordStatus): LiriosRecord[] {
  const updated = loadRecords().map((r) => (r.id === id ? { ...r, status } : r));
  saveRecords(updated);
  return updated;
}

export function removeRecord(id: string): LiriosRecord[] {
  const updated = loadRecords().filter((r) => r.id !== id);
  saveRecords(updated);
  return updated;
}

export function resetRecords(): LiriosRecord[] {
  saveRecords(INITIAL_LIRIOS_RECORDS);
  return INITIAL_LIRIOS_RECORDS;
}
