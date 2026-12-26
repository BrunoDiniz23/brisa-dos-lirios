import { useEffect, useState } from "react";
import { CalendarHeart, Check } from "lucide-react";
import { toast } from "sonner";
import {
  STUDIO_SERVICES,
  STUDIO_TIME_SLOTS,
  buildLiriosBookingWhatsAppUrl,
  formatBRL,
  formatDatePt,
  formatDuration,
  type StudioServiceCategory,
} from "@/lib/lirios-data";
import {
  INITIAL_LIRIOS_RECORDS,
  addRecord,
  getBookedSlotsForDate,
  loadRecords,
  type LiriosRecord,
} from "@/lib/lirios-store";
import { LIRIOS_MEDIA } from "./lirios-media";

function tomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

type BookingConfirmation = {
  serviceName: string;
  date: string;
  timeSlot: string;
  customerName: string;
  priceCents: number;
  whatsappUrl: string;
};

type LiriosStudioSectionProps = {
  compactHeading?: boolean;
  initialCategory?: "todos" | StudioServiceCategory;
};

export function LiriosStudioSection({
  compactHeading = false,
  initialCategory = "todos",
}: LiriosStudioSectionProps) {
  const [records, setRecords] = useState<LiriosRecord[]>(INITIAL_LIRIOS_RECORDS);
  const [categoryFilter, setCategoryFilter] = useState<"todos" | StudioServiceCategory>(
    initialCategory,
  );
  const [selectedServiceId, setSelectedServiceId] = useState<string>(STUDIO_SERVICES[0]!.id);
  const [date, setDate] = useState<string>(tomorrowIso());
  const [timeSlot, setTimeSlot] = useState<string>(STUDIO_TIME_SLOTS[0]);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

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

  const bookedSlots = getBookedSlotsForDate(records, date);

  useEffect(() => {
    if (bookedSlots.includes(timeSlot)) {
      const firstFree = STUDIO_TIME_SLOTS.find((s) => !bookedSlots.includes(s));
      if (firstFree) setTimeSlot(firstFree);
    }
  }, [date, bookedSlots, timeSlot]);

  const visibleServices =
    categoryFilter === "todos"
      ? STUDIO_SERVICES
      : STUDIO_SERVICES.filter((s) => s.category === categoryFilter);

  const selectedService =
    STUDIO_SERVICES.find((s) => s.id === selectedServiceId) ?? STUDIO_SERVICES[0]!;

  function handleSelectAndScroll(serviceId: string) {
    setSelectedServiceId(serviceId);
    setConfirmation(null);
    const el = document.getElementById("agendar-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = customerName.trim();
    const cleanPhone = phone.trim();

    if (!date) {
      setError("Escolha uma data para o seu atendimento.");
      return;
    }
    if (bookedSlots.includes(timeSlot)) {
      setError("Este horário já está reservado. Escolha outro horário disponível.");
      return;
    }
    if (cleanName.length < 2) {
      setError("Informe seu nome para reservarmos o horário.");
      return;
    }
    if (cleanPhone.replace(/\D/g, "").length < 10) {
      setError("Informe um WhatsApp válido com DDD.");
      return;
    }

    setError("");
    const updated = addRecord({
      date,
      timeSlot,
      line: selectedService.category,
      kind: "receita",
      amountCents: selectedService.priceCents,
      description: `${selectedService.name} — ${cleanName} (${timeSlot})`,
      channel: "Agenda online",
      status: "agendado",
      source: "agenda_estudio",
      customerName: cleanName,
      serviceId: selectedService.id,
    });
    setRecords(updated);

    const whatsappUrl = buildLiriosBookingWhatsAppUrl({
      serviceName: selectedService.name,
      priceCents: selectedService.priceCents,
      durationMin: selectedService.durationMin,
      date,
      timeSlot,
      customerName: cleanName,
      phone: cleanPhone,
      notes,
    });

    setConfirmation({
      serviceName: selectedService.name,
      date,
      timeSlot,
      customerName: cleanName,
      priceCents: selectedService.priceCents,
      whatsappUrl,
    });
    setCustomerName("");
    setPhone("");
    setNotes("");
    toast.success(`Horário de ${selectedService.name} reservado.`);
  }

  return (
    <section id="estudio" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col gap-7">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wide text-rose">
                Estúdio Letícia · Beleza natural do olhar
              </p>
              {compactHeading ? (
                <h1 className="font-display text-[clamp(2.25rem,4.3vw,3.55rem)] leading-[1.06] text-foreground">
                  Sobrancelhas e cílios com traço leve.
                </h1>
              ) : (
                <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.1] text-foreground">
                  Sobrancelhas e cílios com traço leve e respeito ao seu rosto.
                </h2>
              )}
              <p className="max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                Atendimento individualizado com hora marcada em ambiente iluminado e sereno. Escolha entre design personalizado, henna, brow lamination ou extensões delicadas de cílios.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="frame-square-floral">
                <div className="aspect-square overflow-hidden rounded-xl bg-surface">
                  <img
                    src={LIRIOS_MEDIA.brows}
                    alt="Ambiente do Estúdio Letícia preparado para design de sobrancelhas"
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                  />
                </div>
              </div>
              <div className="frame-square-floral">
                <div className="aspect-square overflow-hidden rounded-xl bg-surface">
                  <img
                    src={LIRIOS_MEDIA.lashes}
                    alt="Materiais delicados para extensão e cuidado de cílios"
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                  />
                </div>
              </div>
              <div className="frame-square-floral col-span-2 sm:col-span-1">
                <div className="aspect-square overflow-hidden rounded-xl bg-surface">
                  <img
                    src={LIRIOS_MEDIA.ritual}
                    alt="Ritual de sobrancelhas com pinça dourada, sérum botânico e pétala de lírio"
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="card-sunset flex flex-col p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <h3 className="font-display text-2xl text-foreground">Menu de serviços</h3>
              <div
                role="tablist"
                aria-label="Filtrar serviços do estúdio"
                className="flex items-center gap-1 rounded-full border border-border bg-background/70 p-1"
              >
                {(
                  [
                    { id: "todos", label: "Todos" },
                    { id: "sobrancelhas", label: "Sobrancelhas" },
                    { id: "cilios", label: "Cílios" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={categoryFilter === tab.id}
                    onClick={() => setCategoryFilter(tab.id)}
                    className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      categoryFilter === tab.id
                        ? "bg-rose text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-border">
              {visibleServices.map((srv) => {
                const isSelected = srv.id === selectedServiceId;
                return (
                  <div key={srv.id} className="flex items-start justify-between gap-4 py-4">
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-semibold text-foreground">{srv.name}</p>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {srv.description}
                      </p>
                      <p className="text-xs text-muted-foreground tabular-nums">
                        {srv.categoryLabel} · {formatDuration(srv.durationMin)} · {srv.highlights[0]}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span className="text-sm font-semibold tabular-nums text-foreground">
                        {formatBRL(srv.priceCents)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectAndScroll(srv.id)}
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                          isSelected
                            ? "bg-rose-soft text-rose"
                            : "text-muted-foreground hover:bg-surface hover:text-foreground"
                        }`}
                      >
                        {isSelected ? "Selecionado" : "Agendar"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Agendamento de sobrancelhas e cílios */}
        <div id="agendar-form" className="mt-16 border-t border-border pt-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-wide text-muted-foreground">
                Agendamento online · Terça a sábado
              </p>
              <h3 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.1] text-foreground">
                Reserve seu horário para sobrancelhas ou cílios.
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Horários já ocupados aparecem bloqueados automaticamente para evitar conflito na agenda. Ao solicitar, você recebe o resumo e o botão direto para confirmar com a Letícia pelo WhatsApp.
              </p>
              {bookedSlots.length > 0 ? (
                <p className="text-xs text-muted-foreground">
                  {bookedSlots.length} horário(s) já reservado(s) para {formatDatePt(date)}:{" "}
                  <span className="tabular-nums text-foreground">{bookedSlots.join(", ")}</span>.
                </p>
              ) : (
                <p className="text-xs text-sage">
                  Todos os horários estão livres para {formatDatePt(date)}.
                </p>
              )}
            </div>

            <div className="card-sunset p-6 sm:p-8">
              {confirmation ? (
                <div className="space-y-5">
                  <div className="inline-flex size-12 items-center justify-center rounded-full bg-sage-soft text-sage">
                    <Check className="size-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-muted-foreground">
                      Pré-reserva registrada · {formatDatePt(confirmation.date)} às{" "}
                      {confirmation.timeSlot}
                    </p>
                    <h4 className="font-display text-2xl text-foreground">
                      Esperamos você, {confirmation.customerName}.
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {confirmation.serviceName} ·{" "}
                      <span className="font-semibold tabular-nums text-foreground">
                        {formatBRL(confirmation.priceCents)}
                      </span>
                      . Seu horário já aparece na agenda e no painel da Brisa dos Lírios.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={confirmation.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-petal-primary h-11 px-6 text-sm"
                    >
                      Confirmar pelo WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="btn-petal-secondary h-11 px-6 text-sm"
                    >
                      Fazer outro agendamento
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-5" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="studio-service-select"
                        className="block text-xs font-medium text-foreground"
                      >
                        Serviço desejado
                      </label>
                      <select
                        id="studio-service-select"
                        value={selectedServiceId}
                        onChange={(e) => setSelectedServiceId(e.target.value)}
                        className="mt-1 h-10 w-full rounded-xl border border-input bg-background/85 px-3 text-sm text-foreground"
                      >
                        {STUDIO_SERVICES.map((srv) => (
                          <option key={srv.id} value={srv.id}>
                            {srv.name} — {formatBRL(srv.priceCents)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="studio-date"
                        className="block text-xs font-semibold text-foreground"
                      >
                        Data preferida
                      </label>
                      <input
                        id="studio-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="mt-1 h-10 w-full rounded-xl border border-input bg-background/85 px-3 text-sm tabular-nums text-foreground"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-foreground">
                      Horário disponível
                    </span>
                    <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-8">
                      {STUDIO_TIME_SLOTS.map((slot) => {
                        const isBooked = bookedSlots.includes(slot);
                        const isSelected = timeSlot === slot && !isBooked;
                        return (
                          <button
                            key={slot}
                            type="button"
                            disabled={isBooked}
                            onClick={() => setTimeSlot(slot)}
                            aria-pressed={isSelected}
                            className={`h-9 rounded-full border text-xs font-semibold tabular-nums transition-all ${
                              isBooked
                                ? "cursor-not-allowed border-border bg-surface text-muted-foreground/45 line-through"
                                : isSelected
                                  ? "border-rose bg-rose text-primary-foreground shadow-sm"
                                  : "border-input bg-background/80 text-foreground hover:border-rose/50 hover:bg-rose-soft"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="studio-name"
                        className="block text-xs font-semibold text-foreground"
                      >
                        Seu nome
                      </label>
                      <input
                        id="studio-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex.: Camila Souza"
                        className="mt-1 h-10 w-full rounded-xl border border-input bg-background/85 px-3 text-sm text-foreground"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="studio-phone"
                        className="block text-xs font-semibold text-foreground"
                      >
                        WhatsApp
                      </label>
                      <input
                        id="studio-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(85) 99999-9999"
                        className="mt-1 h-10 w-full rounded-xl border border-input bg-background/85 px-3 text-sm text-foreground"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="studio-notes"
                      className="block text-xs font-semibold text-foreground"
                    >
                      Observações (opcional)
                    </label>
                    <input
                      id="studio-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex.: preferência de henna, primeira vez ou sensibilidade"
                      className="mt-1 h-10 w-full rounded-xl border border-input bg-background/85 px-3 text-sm text-foreground"
                    />
                  </div>

                  {error ? (
                    <p role="alert" className="text-xs font-semibold text-rose">
                      {error}
                    </p>
                  ) : null}

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {selectedService.name} · {formatDuration(selectedService.durationMin)} ·{" "}
                      <span className="font-bold text-foreground">
                        {formatBRL(selectedService.priceCents)}
                      </span>
                    </p>
                    <button type="submit" className="btn-petal-primary h-11 px-6 text-sm">
                      <CalendarHeart className="size-4" aria-hidden="true" />
                      Solicitar agendamento
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
