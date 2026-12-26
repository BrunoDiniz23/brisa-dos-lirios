import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarHeart, Flower2 } from "lucide-react";
import { LiriosLogo } from "@/components/lirios/lirios-logo";
import { MandalaBloom, MandalaDivider } from "@/components/lirios/lirios-mandala";
import { LiriosProductCard } from "@/components/lirios/lirios-product-card";
import { LIRIOS_MEDIA } from "@/components/lirios/lirios-media";
import { LiriosStudioSection } from "@/components/lirios/lirios-studio-section";
import {
  LIRIOS_BRAND,
  LIRIOS_PRODUCTS,
  LOOKBOOK_ITEMS,
  formatBRL,
  type LiriosCategory,
} from "@/lib/lirios-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brisa dos Lírios | Biquínis Autorais & Design de Sobrancelhas e Cílios" },
      {
        name: "description",
        content:
          "Vitrine oficial da Brisa dos Lírios: biquínis autorais em tons suaves, saídas leves e agendamento online de design de sobrancelhas e cílios com Letícia.",
      },
      {
        property: "og:title",
        content: "Brisa dos Lírios | Biquínis Autorais & Estúdio Letícia",
      },
      {
        property: "og:description",
        content:
          "Moda praia delicada e estúdio de sobrancelhas e cílios em Fortaleza.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomeVitrine,
});

function HomeVitrine() {
  const [category, setCategory] = useState<"todos" | LiriosCategory>("todos");

  const visibleProducts =
    category === "todos"
      ? LIRIOS_PRODUCTS
      : LIRIOS_PRODUCTS.filter((p) => p.category === category);

  return (
    <div>
      {/* Hero solar e delicado com molduras quadradas e mandala animada */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:px-8">
          <div className="relative flex flex-col justify-between gap-7 py-2">
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-wide text-rose">
                {LIRIOS_BRAND.city} · Moda praia autoral & beleza do olhar
              </p>

              <LiriosLogo size="hero" animated />

              <h1 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.08] text-foreground">
                Leveza de pôr do sol, flores e olhar natural.
              </h1>

              <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
                Biquínis autorais macios em tons serenos e o estúdio de design de sobrancelhas e cílios da Letícia — feito com carinho para quem ama detalhes delicados.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a href="#vitrine" className="btn-petal-primary h-12 px-7 text-sm">
                  <Flower2 className="size-4" aria-hidden="true" />
                  Explorar vitrine
                </a>
                <a href="#agendar-form" className="btn-petal-secondary h-12 px-6 text-sm">
                  <CalendarHeart className="size-4 text-rose" aria-hidden="true" />
                  Agendar sobrancelhas
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-5 text-xs font-medium text-muted-foreground">
              <span>
                Entrega grátis em Fortaleza acima de{" "}
                {formatBRL(LIRIOS_BRAND.freeShippingThresholdCents)}
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <a
                href={LIRIOS_BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-foreground hover:text-rose hover:underline underline-offset-4"
              >
                {LIRIOS_BRAND.instagramHandle}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Composição de molduras quadradas com halo de mandala girando devagar */}
          <div className="relative mx-auto w-full max-w-[540px] lg:max-w-none">
            <MandalaBloom className="absolute -top-10 -left-10 z-0 size-44 opacity-55 sm:size-56" />
            <div className="relative z-10 grid grid-cols-2 items-start gap-3.5 sm:gap-4">
              <div className="flex flex-col gap-3.5 sm:gap-4">
                <div className="frame-square-floral">
                  <div className="aspect-square overflow-hidden rounded-xl bg-surface">
                    <img
                      src={LIRIOS_MEDIA.hero}
                      alt="Biquíni canelado pérola ao lado de lírios brancos sob luz natural"
                      referrerPolicy="no-referrer"
                      className="size-full object-cover"
                    />
                  </div>
                </div>
                <div className="frame-square-floral">
                  <div className="aspect-square overflow-hidden rounded-xl bg-surface">
                    <img
                      src={LIRIOS_MEDIA.brows}
                      alt="Ambiente suave do estúdio de design de sobrancelhas da Letícia"
                      referrerPolicy="no-referrer"
                      className="size-full object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3.5 sm:mt-8 sm:gap-4">
                <div className="frame-square-floral">
                  <div className="aspect-square overflow-hidden rounded-xl bg-surface">
                    <img
                      src={LIRIOS_MEDIA.lookbook}
                      alt="Varanda clara com chapéu de palha e biquíni sálvia à brisa do mar"
                      referrerPolicy="no-referrer"
                      className="size-full object-cover"
                    />
                  </div>
                </div>
                <div className="frame-square-floral">
                  <div className="aspect-square overflow-hidden rounded-xl bg-surface">
                    <img
                      src={LIRIOS_MEDIA.banner}
                      alt="Lírios brancos iluminados pela luz suave do fim de tarde"
                      referrerPolicy="no-referrer"
                      className="size-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MandalaDivider className="my-2" />

      {/* Vitrine da Coleção */}
      <section id="vitrine" className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-rose">
              Vitrine de temporada
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.1] text-foreground">
              Biquínis autorais & saídas leves
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              role="tablist"
              aria-label="Filtrar vitrine"
              className="inline-flex rounded-full border border-border bg-card/80 p-1 backdrop-blur-sm"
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
            <Link
              to="/colecao"
              className="whitespace-nowrap text-xs font-semibold text-foreground underline underline-offset-4 hover:text-rose"
            >
              Ver catálogo completo
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product) => (
            <LiriosProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <MandalaDivider />

      {/* Estúdio Letícia — Sobrancelhas & Cílios + Agendamento Online */}
      <LiriosStudioSection />

      <MandalaDivider />

      {/* Lookbook / Universo Brisa dos Lírios em molduras quadradas */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-rose">
              Universo {LIRIOS_BRAND.instagramHandle}
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.3vw,2.75rem)] leading-[1.1] text-foreground">
              Notas de pôr do sol, textura e calma
            </h2>
          </div>
          <a
            href={LIRIOS_BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-petal-secondary h-10 shrink-0 whitespace-nowrap px-5 text-xs"
          >
            Acompanhar no Instagram
            <ArrowUpRight className="size-3.5 text-rose" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LOOKBOOK_ITEMS.map((item) => (
            <figure key={item.id} className="space-y-3">
              <div className="frame-square-floral">
                <div className="aspect-square overflow-hidden rounded-xl bg-surface">
                  <img
                    src={LIRIOS_MEDIA[item.imageKey]}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="size-full object-cover transition-transform duration-300 hover:scale-[1.04]"
                  />
                </div>
              </div>
              <figcaption className="space-y-0.5 px-1">
                <p className="font-display text-lg text-foreground">{item.title}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Banner final encantador com mandala suave e moldura quadrada */}
      <section className="mx-auto max-w-[1200px] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="card-sunset relative overflow-hidden p-8 sm:p-12">
          <MandalaBloom
            reverse
            className="absolute -right-16 -bottom-16 size-64 opacity-35 sm:size-80"
          />
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
            <div className="space-y-5">
              <LiriosLogo size="md" animated />
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.12] text-foreground">
                Feita para quem ama leveza, flores e cuidado nos detalhes.
              </h2>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
                Cada biquíni nasce em pequena tiragem com tecidos macios e proteção UV50+. No estúdio, cada atendimento de sobrancelhas e cílios é pensado com calma para respeitar o seu traço natural.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link to="/agendar" className="btn-petal-primary h-11 px-6 text-sm">
                  <CalendarHeart className="size-4" aria-hidden="true" />
                  Ver horários livres
                </Link>
                <Link to="/colecao" className="btn-petal-secondary h-11 px-6 text-sm">
                  Explorar coleção
                </Link>
              </div>
            </div>
            <div className="frame-square-floral mx-auto w-full max-w-[340px]">
              <div className="aspect-square overflow-hidden rounded-xl bg-surface">
                <img
                  src={LIRIOS_MEDIA.kit}
                  alt="Kit presenteável Brisa dos Lírios em algodão cru e fita suave"
                  referrerPolicy="no-referrer"
                  className="size-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
