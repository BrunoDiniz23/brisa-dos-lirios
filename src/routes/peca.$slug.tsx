import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus } from "lucide-react";
import { LIRIOS_MEDIA } from "@/components/lirios/lirios-media";
import { LiriosProductCard } from "@/components/lirios/lirios-product-card";
import { useLiriosBag } from "@/hooks/use-lirios-bag";
import {
  LIRIOS_BRAND,
  LIRIOS_PRODUCTS,
  SIZE_GUIDE,
  formatBRL,
  type LiriosSize,
} from "@/lib/lirios-data";

export const Route = createFileRoute("/peca/$slug")({
  loader: ({ params }) => {
    const product = LIRIOS_PRODUCTS.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    return {
      meta: [
        { title: p ? `${p.name} | Brisa dos Lírios` : "Peça | Brisa dos Lírios" },
        {
          name: "description",
          content: p?.summary ?? "Peça autoral Brisa dos Lírios.",
        },
        { property: "og:title", content: p?.name ?? "Brisa dos Lírios" },
        { property: "og:description", content: p?.summary ?? "" },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { product } = Route.useLoaderData();
  const { addItem, setOpen } = useLiriosBag();
  const [activeImageKey, setActiveImageKey] = useState(product.galleryKeys[0] ?? product.imageKey);
  const [selectedSize, setSelectedSize] = useState<LiriosSize>(
    product.sizes[1] ?? product.sizes[0]!,
  );
  const [quantity, setQuantity] = useState(1);
  const [showGuide, setShowGuide] = useState(false);

  const related = LIRIOS_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  function handleAdd() {
    addItem(product, selectedSize, quantity);
    setOpen(true);
  }

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        to="/colecao"
        className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Voltar para a coleção
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
        {/* Galeria em moldura quadrada */}
        <div className="space-y-4">
          <div className="frame-square-floral">
            <div className="aspect-square overflow-hidden rounded-xl bg-surface">
              <img
                src={LIRIOS_MEDIA[activeImageKey]}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="size-full object-cover"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {product.galleryKeys.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveImageKey(key)}
                aria-label={`Ver foto ${key} de ${product.name}`}
                className={`aspect-square overflow-hidden rounded-2xl border-2 bg-card/80 p-1 transition-all ${
                  activeImageKey === key
                    ? "border-rose opacity-100 shadow-sm"
                    : "border-transparent opacity-75 hover:opacity-100"
                }`}
              >
                <img
                  src={LIRIOS_MEDIA[key]}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="size-full rounded-xl object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Módulo de compra */}
        <div className="card-sunset space-y-6 p-6 sm:p-8 lg:sticky lg:top-24">
          <div className="space-y-2 border-b border-border pb-6">
            <p className="text-xs text-muted-foreground">
              {product.categoryLabel} · {product.toneLabel} · {product.availabilityNote}
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.08] text-foreground">
              {product.name}
            </h1>
            <p className="text-xl font-semibold tabular-nums text-foreground">
              {formatBRL(product.priceCents)}
            </p>
            <p className="pt-2 text-sm leading-relaxed text-muted-foreground">
              {product.details}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-foreground">Escolha o tamanho</span>
              <button
                type="button"
                onClick={() => setShowGuide((v) => !v)}
                className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                {showGuide ? "Ocultar tabela de medidas" : "Tabela de medidas"}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={selectedSize === size}
                  className={`h-11 min-w-14 rounded-full border px-4 text-sm font-semibold transition-all ${
                    selectedSize === size
                      ? "border-rose bg-rose text-primary-foreground shadow-sm"
                      : "border-input bg-card text-foreground hover:border-rose/50 hover:bg-rose-soft"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            {showGuide ? (
              <div className="rounded-2xl border border-border bg-background/75 p-4">
                <table className="w-full text-left text-xs tabular-nums">
                  <thead className="border-b border-border text-muted-foreground">
                    <tr>
                      <th className="py-1.5 font-semibold">Tam.</th>
                      <th className="py-1.5 font-semibold">Busto</th>
                      <th className="py-1.5 font-semibold">Cintura</th>
                      <th className="py-1.5 font-semibold">Quadril</th>
                      <th className="py-1.5 font-semibold">Ref.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-foreground">
                    {SIZE_GUIDE.map((row) => (
                      <tr key={row.size}>
                        <td className="py-1.5 font-semibold">{row.size}</td>
                        <td className="py-1.5">{row.bust}</td>
                        <td className="py-1.5">{row.waist}</td>
                        <td className="py-1.5">{row.hip}</td>
                        <td className="py-1.5 text-muted-foreground">{row.ref}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex h-11 items-center rounded-full border border-input bg-card">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Diminuir quantidade"
                className="grid size-11 place-items-center rounded-l-full text-foreground hover:bg-rose-soft"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-10 text-center text-sm font-bold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Aumentar quantidade"
                className="grid size-11 place-items-center rounded-r-full text-foreground hover:bg-rose-soft"
              >
                <Plus className="size-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="btn-petal-primary h-11 flex-1 px-6 text-sm"
            >
              Adicionar à sacola · {formatBRL(product.priceCents * quantity)}
            </button>
          </div>

          <div className="space-y-4 border-t border-border pt-6 text-xs text-muted-foreground">
            <div>
              <p className="font-semibold text-foreground">Tecido & acabamento</p>
              <p className="mt-1">{product.fabric}</p>
            </div>
            <div>
              <p className="font-semibold text-foreground">Cuidados com a peça</p>
              <ul className="mt-1 list-disc space-y-1 pl-4">
                {product.careNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
            <p>
              Entrega grátis em Fortaleza acima de{" "}
              {formatBRL(LIRIOS_BRAND.freeShippingThresholdCents)}.
            </p>
          </div>
        </div>
      </div>

      {/* Peças relacionadas */}
      <section className="mt-20 border-t border-border pt-16">
        <h2 className="font-display text-3xl text-foreground">Você também pode gostar</h2>
        <div className="mt-10 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <LiriosProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
