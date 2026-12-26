import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { LiriosProductCard } from "@/components/lirios/lirios-product-card";
import { LIRIOS_PRODUCTS, type LiriosCategory } from "@/lib/lirios-data";

export const Route = createFileRoute("/colecao")({
  head: () => ({
    meta: [
      { title: "Coleção de Biquínis & Saídas | Brisa dos Lírios" },
      {
        name: "description",
        content:
          "Explore todos os biquínis autorais, saídas em linho e kits presenteáveis da Brisa dos Lírios com entrega em Fortaleza.",
      },
      { property: "og:title", content: "Coleção | Brisa dos Lírios" },
      {
        property: "og:description",
        content: "Biquínis canelados, crinkle, drapeados e saídas leves em tons suaves.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ColecaoPage,
});

type SortOption = "destaques" | "menor-preco" | "maior-preco";

function ColecaoPage() {
  const [category, setCategory] = useState<"todos" | LiriosCategory>("todos");
  const [tone, setTone] = useState<string>("todos");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("destaques");

  const tones = useMemo(
    () => Array.from(new Set(LIRIOS_PRODUCTS.map((p) => p.toneLabel))),
    [],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = LIRIOS_PRODUCTS.filter((p) => {
      if (category !== "todos" && p.category !== category) return false;
      if (tone !== "todos" && p.toneLabel !== tone) return false;
      if (q) {
        const hay = `${p.name} ${p.summary} ${p.toneLabel} ${p.fabric}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (sort === "menor-preco") return [...list].sort((a, b) => a.priceCents - b.priceCents);
    if (sort === "maior-preco") return [...list].sort((a, b) => b.priceCents - a.priceCents);
    return list;
  }, [category, tone, search, sort]);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-medium tracking-wide text-rose">Moda praia autoral</p>
        <h1 className="font-display text-[clamp(2.3rem,4.5vw,3.6rem)] leading-[1.06] text-foreground">
          Coleção Brisa dos Lírios
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
          Peças autorais em pequena tiragem com proteção UV50+, forro macio duplo e acabamento pensado para acompanhar dias leves ao sol.
        </p>
      </div>

      <div className="flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Categorias da coleção"
          className="inline-flex self-start rounded-full border border-border bg-card/80 p-1 backdrop-blur-sm"
        >
          {(
            [
              { id: "todos", label: "Todos" },
              { id: "biquinis", label: "Biquínis" },
              { id: "saidas", label: "Saídas" },
              { id: "kits", label: "Kits" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={category === tab.id}
              onClick={() => setCategory(tab.id)}
              className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                category === tab.id
                  ? "bg-rose text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar peça ou tecido..."
              aria-label="Buscar na coleção"
              className="h-9 w-52 rounded-full border border-input bg-card/85 pr-4 pl-8 text-xs text-foreground"
            />
          </div>

          <select
            aria-label="Filtrar por tom"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="h-9 rounded-full border border-input bg-card/85 px-4 text-xs font-medium text-foreground"
          >
            <option value="todos">Todos os tons</option>
            {tones.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            aria-label="Ordenar peças"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="h-9 rounded-full border border-input bg-card/85 px-4 text-xs font-medium text-foreground"
          >
            <option value="destaques">Destaques</option>
            <option value="menor-preco">Menor preço</option>
            <option value="maior-preco">Maior preço</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card-sunset px-6 py-16 text-center">
          <p className="font-display text-2xl text-foreground">Nenhuma peça encontrada.</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Limpe os filtros para ver toda a coleção disponível.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("todos");
              setTone("todos");
              setSearch("");
            }}
            className="btn-petal-secondary mt-5 h-10 px-5 text-xs"
          >
            Mostrar todas as peças
          </button>
        </div>
      ) : (
        <div className="mt-4 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <LiriosProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
