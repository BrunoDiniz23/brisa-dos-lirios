import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useLiriosBag } from "@/hooks/use-lirios-bag";
import { formatBRL, type LiriosProduct, type LiriosSize } from "@/lib/lirios-data";
import { LIRIOS_MEDIA } from "./lirios-media";

export function LiriosProductCard({ product }: { product: LiriosProduct }) {
  const { addItem } = useLiriosBag();
  const [selectedSize, setSelectedSize] = useState<LiriosSize>(
    product.sizes[1] ?? product.sizes[0]!,
  );

  return (
    <article className="card-sunset group flex flex-col justify-between p-4 transition-transform duration-200 hover:-translate-y-0.5 sm:p-5">
      <div>
        {/* Moldura quadrada delicada */}
        <Link
          to="/peca/$slug"
          params={{ slug: product.slug }}
          className="block rounded-2xl border border-border bg-background/70 p-2 transition-colors group-hover:border-rose/35"
        >
          <div className="aspect-square overflow-hidden rounded-xl bg-surface">
            <img
              src={LIRIOS_MEDIA[product.imageKey]}
              alt={`${product.name} em tom ${product.toneLabel}`}
              referrerPolicy="no-referrer"
              className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
            />
          </div>
        </Link>

        <div className="mt-4 flex items-baseline justify-between gap-3">
          <p className="text-xs font-medium text-muted-foreground">
            {product.categoryLabel} · {product.toneLabel}
          </p>
          <span className="text-[15px] font-bold tabular-nums text-foreground">
            {formatBRL(product.priceCents)}
          </span>
        </div>

        <Link to="/peca/$slug" params={{ slug: product.slug }} className="block">
          <h3 className="mt-1 font-display text-[1.45rem] leading-snug text-foreground transition-colors group-hover:text-rose">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {product.summary}
        </p>
      </div>

      <div className="mt-5 space-y-3 border-t border-border pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-muted-foreground">Tamanho</span>
          <div className="flex items-center gap-1.5">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                aria-pressed={selectedSize === size}
                aria-label={`Selecionar tamanho ${size} para ${product.name}`}
                className={`h-8 min-w-8 rounded-full border px-2.5 text-xs font-semibold transition-all ${
                  selectedSize === size
                    ? "border-rose bg-rose text-primary-foreground shadow-sm"
                    : "border-input bg-card text-foreground hover:border-rose/50 hover:bg-rose-soft"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[1fr_auto] gap-2">
          <button
            type="button"
            onClick={() => addItem(product, selectedSize)}
            className="btn-petal-primary h-10 px-4 text-xs"
          >
            <ShoppingBag className="size-3.5" aria-hidden="true" />
            Adicionar
          </button>
          <Link
            to="/peca/$slug"
            params={{ slug: product.slug }}
            className="btn-petal-secondary h-10 px-4 text-xs"
          >
            Detalhes
          </Link>
        </div>
      </div>
    </article>
  );
}
