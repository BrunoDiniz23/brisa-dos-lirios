import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MandalaDivider } from "@/components/lirios/lirios-mandala";
import { LiriosStudioSection } from "@/components/lirios/lirios-studio-section";
import { formatBRL, formatDatePt } from "@/lib/lirios-data";
import { INITIAL_LIRIOS_RECORDS, loadRecords, type LiriosRecord } from "@/lib/lirios-store";

export const Route = createFileRoute("/agendar")({
  head: () => ({
    meta: [
      { title: "Agendar Sobrancelhas & Cílios | Brisa dos Lírios" },
      {
        name: "description",
        content:
          "Agende design personalizado de sobrancelhas, henna, brow lamination, lash lifting ou extensão de cílios com a Letícia.",
      },
      { property: "og:title", content: "Agendamento | Estúdio Letícia · Brisa dos Lírios" },
      {
        property: "og:description",
        content: "Horários online de terça a sábado para design de sobrancelhas e cílios.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AgendarPage,
});

function AgendarPage() {
  const [records, setRecords] = useState<LiriosRecord[]>(INITIAL_LIRIOS_RECORDS);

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

  const upcoming = records
    .filter(
      (r) =>
        (r.line === "sobrancelhas" || r.line === "cilios") &&
        r.status === "agendado" &&
        r.timeSlot,
    )
    .sort((a, b) => `${a.date} ${a.timeSlot}`.localeCompare(`${b.date} ${b.timeSlot}`))
    .slice(0, 6);

  return (
    <div>
      <LiriosStudioSection compactHeading />

      <MandalaDivider />

      <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="card-sunset p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="text-xs font-semibold text-rose">Agenda atual</p>
              <h2 className="font-display text-3xl text-foreground">
                Próximos horários reservados
              </h2>
            </div>
            <Link
              to="/painel"
              className="btn-petal-secondary h-9 px-4 text-xs"
            >
              Gerenciar no painel
            </Link>
          </div>

          {upcoming.length === 0 ? (
            <p className="py-10 text-sm text-muted-foreground">
              Nenhum horário agendado no momento. Escolha um serviço acima para reservar.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {upcoming.map((row) => (
                <div
                  key={row.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm"
                >
                  <div className="space-y-0.5">
                    <p className="font-semibold text-foreground">{row.description}</p>
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {formatDatePt(row.date)} às {row.timeSlot} ·{" "}
                      {row.line === "sobrancelhas" ? "Sobrancelhas" : "Cílios"}
                    </p>
                  </div>
                  <span className="font-bold tabular-nums text-foreground">
                    {formatBRL(row.amountCents)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
