import { useState } from "react";
import { Check, Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useLiriosBag } from "@/hooks/use-lirios-bag";
import {
  LIRIOS_BRAND,
  buildLiriosOrderWhatsAppUrl,
  formatBRL,
} from "@/lib/lirios-data";
import { addRecord } from "@/lib/lirios-store";
import { LIRIOS_MEDIA } from "./lirios-media";

type ConfirmedOrder = {
  code: string;
  totalCents: number;
  whatsappUrl: string;
  customerName: string;
};

export function LiriosBagDrawer() {
  const { items, open, setOpen, updateQty, removeItem, clear } = useLiriosBag();
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [cep, setCep] = useState("");
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);

  const subtotalCents = items.reduce((sum, i) => sum + i.product.priceCents * i.quantity, 0);
  const qualifiesFreeShipping = subtotalCents >= LIRIOS_BRAND.freeShippingThresholdCents;
  const shippingCents =
    items.length === 0 || qualifiesFreeShipping ? 0 : LIRIOS_BRAND.standardShippingCents;
  const totalCents = subtotalCents + shippingCents;
  const missingForFreeCents = Math.max(0, LIRIOS_BRAND.freeShippingThresholdCents - subtotalCents);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;

    const cleanName = customerName.trim();
    const cleanPhone = phone.trim();
    const cleanCep = cep.replace(/\D/g, "");

    if (cleanName.length < 2) {
      setError("Informe seu nome para registrarmos o pedido.");
      return;
    }
    if (cleanPhone.replace(/\D/g, "").length < 10) {
      setError("Informe um WhatsApp válido com DDD.");
      return;
    }
    if (cleanCep.length !== 8) {
      setError("Informe um CEP válido com 8 números.");
      return;
    }

    setError("");
    const code = `BL-${String(Date.now()).slice(-4)}`;
    const summary = items
      .map((i) => `${i.quantity}x ${i.product.name} (${i.size})`)
      .join(", ");

    addRecord({
      date: new Date().toISOString().slice(0, 10),
      line: "biquinis",
      kind: "receita",
      amountCents: totalCents,
      description: `Pedido ${code}: ${summary}`,
      channel: "Vitrine online",
      status: "confirmado",
      source: "pedido_site",
      customerName: cleanName,
    });

    const whatsappUrl = buildLiriosOrderWhatsAppUrl({
      customerName: cleanName,
      phone: cleanPhone,
      cep: `${cleanCep.slice(0, 5)}-${cleanCep.slice(5)}`,
      items: items.map((i) => ({
        name: i.product.name,
        size: i.size,
        quantity: i.quantity,
        priceCents: i.product.priceCents,
      })),
      subtotalCents,
      shippingCents,
      totalCents,
    });

    setConfirmed({
      code,
      totalCents,
      whatsappUrl,
      customerName: cleanName,
    });
    clear();
    setCustomerName("");
    setPhone("");
    setCep("");
    toast.success(`Pedido ${code} registrado com sucesso.`);
  }

  function handleOpenChange(next: boolean) {
    if (!next && confirmed) setConfirmed(null);
    setOpen(next);
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 border-l border-border bg-background p-0 text-foreground sm:max-w-[440px]"
      >
        <SheetHeader className="border-b border-border px-6 py-5 text-left">
          <SheetTitle className="font-display text-2xl font-medium text-foreground">
            Sua sacola
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            Entrega grátis em Fortaleza acima de {formatBRL(LIRIOS_BRAND.freeShippingThresholdCents)}.
          </SheetDescription>
        </SheetHeader>

        {confirmed ? (
          <div className="flex flex-1 flex-col justify-center gap-6 px-6 py-10">
            <div className="grid size-12 place-items-center rounded-full bg-sage-soft text-sage">
              <Check className="size-6" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                Pedido confirmado · {confirmed.code}
              </p>
              <h3 className="font-display text-3xl leading-tight text-foreground">
                Obrigada, {confirmed.customerName}.
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Seu pedido de{" "}
                <span className="font-bold tabular-nums text-foreground">
                  {formatBRL(confirmed.totalCents)}
                </span>{" "}
                já está salvo no painel da Brisa dos Lírios. Clique abaixo para combinar pagamento e entrega pelo WhatsApp.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={confirmed.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-petal-primary h-11 px-5 text-sm"
              >
                Confirmar pelo WhatsApp
              </a>
              <button
                type="button"
                onClick={() => handleOpenChange(false)}
                className="btn-petal-secondary h-10 px-5 text-sm"
              >
                Continuar vendo a vitrine
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-4 px-6 py-10">
            <p className="font-display text-2xl text-foreground">Sua sacola está vazia.</p>
            <p className="text-sm text-muted-foreground">
              Escolha um biquíni, saída ou kit presenteável para começar seu pedido.
            </p>
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="btn-petal-secondary mt-2 h-10 px-5 text-sm"
            >
              Ver coleção
            </button>
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-y-auto">
            <div className="divide-y divide-border px-6">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.size}`} className="flex gap-4 py-4">
                  <div className="size-20 shrink-0 overflow-hidden rounded-xl border border-border bg-surface p-0.5">
                    <img
                      src={LIRIOS_MEDIA[item.product.imageKey]}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="size-full rounded-[10px] object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Tam. {item.size} · {item.product.toneLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.product.id, item.size)}
                        aria-label={`Remover ${item.product.name} tamanho ${item.size}`}
                        className="p-1 text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-full border border-input bg-card">
                        <button
                          type="button"
                          onClick={() => updateQty(item.product.id, item.size, -1)}
                          aria-label={`Diminuir quantidade de ${item.product.name}`}
                          className="grid size-8 place-items-center rounded-l-full text-foreground hover:bg-rose-soft"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.product.id, item.size, 1)}
                          aria-label={`Aumentar quantidade de ${item.product.name}`}
                          className="grid size-8 place-items-center rounded-r-full text-foreground hover:bg-rose-soft"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-bold tabular-nums text-foreground">
                        {formatBRL(item.product.priceCents * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border bg-rose-soft/60 px-6 py-3.5 text-xs font-medium text-muted-foreground">
              {qualifiesFreeShipping
                ? "Entrega grátis liberada para Fortaleza."
                : `Faltam ${formatBRL(missingForFreeCents)} para entrega grátis em Fortaleza.`}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5" noValidate>
              <div className="space-y-1.5 border-b border-border pb-4 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatBRL(subtotalCents)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Entrega estimada</span>
                  <span className="tabular-nums">
                    {shippingCents === 0 ? "Grátis" : formatBRL(shippingCents)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 text-base font-bold text-foreground">
                  <span>Total</span>
                  <span className="tabular-nums">{formatBRL(totalCents)}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label htmlFor="lirios-bag-name" className="block text-xs font-semibold text-foreground">
                    Seu nome
                  </label>
                  <input
                    id="lirios-bag-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex.: Ana Beatriz"
                    className="mt-1 h-10 w-full rounded-xl border border-input bg-card px-3 text-sm text-foreground"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="lirios-bag-phone" className="block text-xs font-semibold text-foreground">
                      WhatsApp
                    </label>
                    <input
                      id="lirios-bag-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(85) 99999-9999"
                      className="mt-1 h-10 w-full rounded-xl border border-input bg-card px-3 text-sm text-foreground"
                    />
                  </div>
                  <div>
                    <label htmlFor="lirios-bag-cep" className="block text-xs font-semibold text-foreground">
                      CEP
                    </label>
                    <input
                      id="lirios-bag-cep"
                      type="text"
                      inputMode="numeric"
                      value={cep}
                      onChange={(e) => setCep(e.target.value)}
                      placeholder="60175-000"
                      className="mt-1 h-10 w-full rounded-xl border border-input bg-card px-3 text-sm text-foreground"
                    />
                  </div>
                </div>
              </div>

              {error ? (
                <p role="alert" className="text-xs font-semibold text-rose">
                  {error}
                </p>
              ) : null}

              <button type="submit" className="btn-petal-primary h-11 w-full px-5 text-sm">
                Finalizar pedido · {formatBRL(totalCents)}
              </button>
            </form>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
