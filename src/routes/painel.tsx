import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Download, Plus, RotateCcw, Search, Trash2 } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { formatBRL, formatDatePt } from "@/lib/lirios-data";
import {
  ALL_LIRIOS_LINES,
  INITIAL_LIRIOS_RECORDS,
  LIRIOS_LINE_META,
  addRecord,
  computeMonthlySeries,
  computeRevenueByLine,
  computeSummary,
  filterRecords,
  loadRecords,
  recordsToCsv,
  removeRecord,
  resetRecords,
  updateRecordStatus,
  type LiriosLineFilter,
  type LiriosPeriodFilter,
  type LiriosRecord,
  type LiriosRecordKind,
  type LiriosRecordStatus,
  type LiriosRevenueLine,
} from "@/lib/lirios-store";

export const Route = createFileRoute("/painel")({
  head: () => ({
    meta: [
      { title: "Painel da Loja & Agenda | Brisa dos Lírios" },
      {
        name: "description",
        content:
          "Controle de vendas de biquínis, agendamentos de sobrancelhas e cílios e acompanhamento financeiro da Brisa dos Lírios.",
      },
      { property: "og:title", content: "Painel | Brisa dos Lírios" },
      {
        property: "og:description",
        content: "Acompanhe faturamento, pedidos e agenda do Estúdio Letícia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PainelPage,
});

const STATUS_LABELS: Record<LiriosRecordStatus, string> = {
  agendado: "Agendado",
  confirmado: "Confirmado",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

function formatPct(value: number): string {
  return `${value.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
}

function PainelPage() {
  const [records, setRecords] = useState<LiriosRecord[]>(INITIAL_LIRIOS_RECORDS);
  const [lineFilter, setLineFilter] = useState<LiriosLineFilter>("all");
  const [period, setPeriod] = useState<LiriosPeriodFilter>("year");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [formLine, setFormLine] = useState<LiriosRevenueLine>("biquinis");
  const [formKind, setFormKind] = useState<LiriosRecordKind>("receita");
  const [formDate, setFormDate] = useState("2026-12-26");
  const [formTime, setFormTime] = useState("");
  const [formAmount, setFormAmount] = useState("");
  const [formChannel, setFormChannel] = useState("WhatsApp");
  const [formDesc, setFormDesc] = useState("");
  const [formStatus, setFormStatus] = useState<LiriosRecordStatus>("confirmado");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setRecords(loadRecords());
    const sync = () => setRecords(loadRecords());
    window.addEventListener("lirios-store-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("lirios-store-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const periodAll = useMemo(
    () => filterRecords(records, { line: "all", period, referenceDate: "2026-12-26" }),
    [records, period],
  );

  const filteredActive = useMemo(
    () =>
      filterRecords(records, {
        line: lineFilter,
        period,
        referenceDate: "2026-12-26",
        search,
      }),
    [records, lineFilter, period, search],
  );

  const ledgerRows = useMemo(
    () =>
      filterRecords(records, {
        line: lineFilter,
        period,
        referenceDate: "2026-12-26",
        search,
        includeCancelled: true,
      }).sort((a, b) => b.date.localeCompare(a.date)),
    [records, lineFilter, period, search],
  );

  const summary = useMemo(() => computeSummary(periodAll), [periodAll]);
  const lineBreakdown = useMemo(() => computeRevenueByLine(filteredActive), [filteredActive]);
  const monthlySeries = useMemo(() => computeMonthlySeries(records, 2026), [records]);

  function handleAddSubmit(e: React.FormEvent) {
    e.preventDefault();
    const numeric = Number(formAmount.replace(/\./g, "").replace(",", "."));
    if (!Number.isFinite(numeric) || numeric <= 0) {
      setFormError("Informe um valor maior que zero.");
      return;
    }
    if (formDesc.trim().length < 3) {
      setFormError("Informe uma descrição curta.");
      return;
    }
    setFormError("");
    const updated = addRecord({
      date: formDate || "2026-12-26",
      ...(formTime.trim() ? { timeSlot: formTime.trim() } : {}),
      line: formLine,
      kind: formKind,
      amountCents: Math.round(numeric * 100),
      description: formDesc.trim(),
      channel: formChannel.trim() || "Direto",
      status: formStatus,
      source: "manual",
    });
    setRecords(updated);
    setFormAmount("");
    setFormDesc("");
    setFormTime("");
    setShowForm(false);
    toast.success("Lançamento registrado no painel.");
  }

  function handleExportCsv() {
    const csv = recordsToCsv(ledgerRows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `brisa-dos-lirios-${period}-${lineFilter}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exportado.");
  }

  return (
    <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="space-y-4 border-b border-border pb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-rose">Gestão Brisa dos Lírios</p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] text-foreground">
              Receita, pedidos e agenda
            </h1>
            <p className="text-sm text-muted-foreground">
              Acompanhe vendas de biquínis e atendimentos de sobrancelhas e cílios em um só lugar.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="btn-petal-primary h-9 shrink-0 whitespace-nowrap px-4 text-xs"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              Novo lançamento
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="btn-petal-secondary h-9 shrink-0 whitespace-nowrap px-4 text-xs"
            >
              <Download className="size-3.5 text-rose" aria-hidden="true" />
              Exportar CSV
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filtrar frente"
            className="inline-flex rounded-full border border-border bg-card/80 p-1 backdrop-blur-sm"
          >
            {(
              [
                { id: "all", label: "Tudo" },
                { id: "biquinis", label: "Biquínis" },
                { id: "sobrancelhas", label: "Sobrancelhas" },
                { id: "cilios", label: "Cílios" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={lineFilter === tab.id}
                onClick={() => setLineFilter(tab.id)}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  lineFilter === tab.id
                    ? "bg-rose text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <select
            aria-label="Selecionar período"
            value={period}
            onChange={(e) => setPeriod(e.target.value as LiriosPeriodFilter)}
            className="h-9 rounded-full border border-input bg-card/85 px-4 text-xs font-semibold text-foreground"
          >
            <option value="month">Dezembro 2026</option>
            <option value="quarter">4º Trimestre</option>
            <option value="year">Ano 2026</option>
          </select>
        </div>
      </div>

      {showForm ? (
        <form
          onSubmit={handleAddSubmit}
          className="card-sunset p-6"
          noValidate
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-2xl text-foreground">Registrar movimentação</h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Fechar
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="pn-line" className="block text-xs font-medium text-muted-foreground">
                Frente
              </label>
              <select
                id="pn-line"
                value={formLine}
                onChange={(e) => setFormLine(e.target.value as LiriosRevenueLine)}
                className="mt-1 h-9 w-full border border-input bg-background px-2.5 text-sm text-foreground"
              >
                {ALL_LIRIOS_LINES.map((l) => (
                  <option key={l} value={l}>
                    {LIRIOS_LINE_META[l].label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="pn-kind" className="block text-xs font-medium text-muted-foreground">
                Tipo
              </label>
              <select
                id="pn-kind"
                value={formKind}
                onChange={(e) => setFormKind(e.target.value as LiriosRecordKind)}
                className="mt-1 h-9 w-full border border-input bg-background px-2.5 text-sm text-foreground"
              >
                <option value="receita">Receita</option>
                <option value="despesa">Despesa</option>
              </select>
            </div>
            <div>
              <label htmlFor="pn-amount" className="block text-xs font-medium text-muted-foreground">
                Valor (R$)
              </label>
              <input
                id="pn-amount"
                type="text"
                inputMode="decimal"
                value={formAmount}
                onChange={(e) => setFormAmount(e.target.value)}
                placeholder="Ex.: 189,00"
                className="mt-1 h-9 w-full border border-input bg-background px-2.5 text-sm tabular-nums text-foreground"
              />
            </div>
            <div>
              <label htmlFor="pn-date" className="block text-xs font-medium text-muted-foreground">
                Data
              </label>
              <input
                id="pn-date"
                type="date"
                value={formDate}
                onChange={(e) => setFormDate(e.target.value)}
                className="mt-1 h-9 w-full border border-input bg-background px-2.5 text-sm tabular-nums text-foreground"
              />
            </div>
            <div>
              <label htmlFor="pn-time" className="block text-xs font-medium text-muted-foreground">
                Horário (opcional)
              </label>
              <input
                id="pn-time"
                type="text"
                value={formTime}
                onChange={(e) => setFormTime(e.target.value)}
                placeholder="Ex.: 15:30"
                className="mt-1 h-9 w-full border border-input bg-background px-2.5 text-sm tabular-nums text-foreground"
              />
            </div>
            <div>
              <label htmlFor="pn-channel" className="block text-xs font-medium text-muted-foreground">
                Canal
              </label>
              <input
                id="pn-channel"
                type="text"
                value={formChannel}
                onChange={(e) => setFormChannel(e.target.value)}
                className="mt-1 h-9 w-full border border-input bg-background px-2.5 text-sm text-foreground"
              />
            </div>
            <div>
              <label htmlFor="pn-status" className="block text-xs font-medium text-muted-foreground">
                Status
              </label>
              <select
                id="pn-status"
                value={formStatus}
                onChange={(e) => setFormStatus(e.target.value as LiriosRecordStatus)}
                className="mt-1 h-9 w-full border border-input bg-background px-2.5 text-sm text-foreground"
              >
                <option value="confirmado">Confirmado</option>
                <option value="concluido">Concluído</option>
                <option value="agendado">Agendado</option>
              </select>
            </div>
            <div>
              <label htmlFor="pn-desc" className="block text-xs font-medium text-muted-foreground">
                Descrição
              </label>
              <input
                id="pn-desc"
                type="text"
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                placeholder="Ex.: Conjunto Lírio Pérola"
                className="mt-1 h-9 w-full border border-input bg-background px-2.5 text-sm text-foreground"
              />
            </div>
          </div>
          {formError ? (
            <p role="alert" className="mt-3 text-xs font-medium text-rose">
              {formError}
            </p>
          ) : null}
          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="btn-petal-secondary h-9 px-4 text-xs"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-petal-primary h-9 px-5 text-xs"
            >
              Salvar
            </button>
          </div>
        </form>
      ) : null}

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card-sunset p-5">
          <p className="text-xs font-medium text-muted-foreground">Receita total</p>
          <p className="mt-2 text-2xl font-bold tabular-nums text-foreground">
            {formatBRL(summary.totalRevenueCents)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground tabular-nums">
            Líquido: {formatBRL(summary.netProfitCents)}
          </p>
        </div>
        <div className="card-sunset p-5">
          <p className="text-xs font-semibold text-rose">Biquínis & Moda Praia</p>
          <p className="mt-2 text-2xl font-bold tabular-nums text-foreground">
            {formatBRL(summary.biquinisCents)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground tabular-nums">
            {summary.totalRevenueCents > 0
              ? formatPct((summary.biquinisCents / summary.totalRevenueCents) * 100)
              : "0,0%"}{" "}
            da receita
          </p>
        </div>
        <div className="card-sunset p-5">
          <p className="text-xs font-semibold text-champagne">Design de Sobrancelhas</p>
          <p className="mt-2 text-2xl font-bold tabular-nums text-foreground">
            {formatBRL(summary.sobrancelhasCents)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground tabular-nums">
            {summary.totalRevenueCents > 0
              ? formatPct((summary.sobrancelhasCents / summary.totalRevenueCents) * 100)
              : "0,0%"}{" "}
            da receita
          </p>
        </div>
        <div className="card-sunset p-5">
          <p className="text-xs font-semibold text-sage">Cílios</p>
          <p className="mt-2 text-2xl font-bold tabular-nums text-foreground">
            {formatBRL(summary.ciliosCents)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground tabular-nums">
            {summary.scheduledCount} agendamento(s) aberto(s)
          </p>
        </div>
      </div>

      {/* Gráfico + Origem */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)]">
        <section className="card-sunset p-5">
          <div className="mb-4">
            <h2 className="font-display text-2xl text-foreground">Evolução mensal (2026)</h2>
            <p className="text-xs text-muted-foreground">
              Biquínis, sobrancelhas e cílios somados mês a mês.
            </p>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySeries} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) =>
                    v >= 1000
                      ? `R$${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k`
                      : `R$${Math.round(v)}`
                  }
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    borderColor: "var(--border)",
                    borderRadius: "2px",
                    fontSize: "12px",
                    color: "var(--foreground)",
                  }}
                  formatter={(value: number, name: string) => [
                    value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
                    name === "biquinis"
                      ? "Biquínis"
                      : name === "sobrancelhas"
                        ? "Sobrancelhas"
                        : "Cílios",
                  ]}
                />
                <Legend
                  formatter={(v) =>
                    v === "biquinis" ? "Biquínis" : v === "sobrancelhas" ? "Sobrancelhas" : "Cílios"
                  }
                  wrapperStyle={{ fontSize: "12px" }}
                />
                {lineFilter === "all" || lineFilter === "biquinis" ? (
                  <Bar dataKey="biquinis" stackId="s" fill="var(--rose)" />
                ) : null}
                {lineFilter === "all" || lineFilter === "sobrancelhas" ? (
                  <Bar dataKey="sobrancelhas" stackId="s" fill="var(--champagne)" />
                ) : null}
                {lineFilter === "all" || lineFilter === "cilios" ? (
                  <Bar dataKey="cilios" stackId="s" fill="var(--sage)" />
                ) : null}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="card-sunset flex flex-col justify-between p-5">
          <div>
            <h2 className="font-display text-2xl text-foreground">De onde vem a receita</h2>
            <p className="text-xs text-muted-foreground">
              Participação por frente no período selecionado.
            </p>
            <div className="mt-6 space-y-5">
              {lineBreakdown.map((item) => (
                <div key={item.line} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="font-medium text-foreground">{item.label}</span>
                    <span className="tabular-nums text-foreground">
                      <span className="font-bold">{formatBRL(item.revenueCents)}</span>
                      <span className="ml-2 text-xs text-muted-foreground">
                        {formatPct(item.sharePct)}
                      </span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(100, Math.max(item.sharePct, item.revenueCents > 0 ? 3 : 0))}%`,
                        backgroundColor: item.colorVar,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
            Pedidos da vitrine e agendamentos de sobrancelhas ou cílios são registrados automaticamente aqui. Os valores iniciais são ilustrativos para visualização imediata.
          </p>
        </section>
      </div>

      {/* Tabela */}
      <section className="card-sunset overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl text-foreground">
              Pedidos & agendamentos ({ledgerRows.length})
            </h2>
            <p className="text-xs text-muted-foreground">
              Atualize o status inline conforme cada atendimento ou entrega é concluído.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar cliente ou peça..."
                aria-label="Buscar lançamentos"
                className="h-9 w-52 rounded-full border border-input bg-background/85 pr-4 pl-8 text-xs text-foreground"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setRecords(resetRecords());
                toast.success("Base inicial restaurada.");
              }}
              className="btn-petal-secondary h-9 px-3.5 text-xs"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Restaurar base
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="border-b border-border bg-surface text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">Data</th>
                <th className="px-4 py-3 font-semibold">Frente</th>
                <th className="px-4 py-3 font-semibold">Descrição</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 text-right font-semibold">Valor</th>
                <th className="px-4 py-3 text-right font-semibold">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {ledgerRows.map((row) => (
                <tr key={row.id} className="hover:bg-rose-soft/35">
                  <td className="whitespace-nowrap px-4 py-3 tabular-nums text-muted-foreground">
                    {formatDatePt(row.date)}
                    {row.timeSlot ? ` · ${row.timeSlot}` : ""}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-foreground">
                    {LIRIOS_LINE_META[row.line].shortLabel}
                  </td>
                  <td className="max-w-[320px] truncate px-4 py-3 text-foreground">
                    {row.description}
                    {row.customerName && !row.description.includes(row.customerName) ? (
                      <span className="ml-1.5 font-medium text-rose">· {row.customerName}</span>
                    ) : null}
                    <span className="ml-1.5 text-muted-foreground">· {row.channel}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <select
                      aria-label={`Status de ${row.description}`}
                      value={row.status}
                      onChange={(e) =>
                        setRecords(updateRecordStatus(row.id, e.target.value as LiriosRecordStatus))
                      }
                      className="h-7 rounded-full border border-input bg-background/85 px-2.5 text-[11px] font-semibold text-foreground"
                    >
                      {Object.entries(STATUS_LABELS).map(([k, label]) => (
                        <option key={k} value={k}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td
                    className={`whitespace-nowrap px-4 py-3 text-right font-semibold tabular-nums ${
                      row.status === "cancelado"
                        ? "line-through text-muted-foreground"
                        : row.kind === "despesa"
                          ? "text-rose"
                          : "text-foreground"
                    }`}
                  >
                    {row.kind === "despesa" ? "− " : ""}
                    {formatBRL(row.amountCents)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setRecords(removeRecord(row.id));
                        toast.success("Registro removido.");
                      }}
                      aria-label={`Excluir ${row.description}`}
                      className="inline-flex size-7 items-center justify-center text-muted-foreground hover:bg-surface hover:text-rose"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
