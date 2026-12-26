import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { useLiriosBag } from "@/hooks/use-lirios-bag";
import { LIRIOS_BRAND } from "@/lib/lirios-data";
import { LiriosBagDrawer } from "./lirios-bag-drawer";
import { LilyBlossomMark, LiriosLogo } from "./lirios-logo";
import { SunsetFloraBackdrop } from "./lirios-mandala";

export function LiriosShell({ children }: { children: ReactNode }) {
  const { count, setOpen } = useLiriosBag();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen flex-col text-foreground">
      <SunsetFloraBackdrop />

      <header className="sticky top-0 z-40 border-b border-border bg-card/72 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-2 px-3 sm:gap-6 sm:px-6 lg:gap-8 lg:px-8">
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobileMenuOpen}
              className="grid size-10 shrink-0 place-items-center rounded-full text-foreground transition-colors hover:bg-rose-soft/70 md:hidden"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>

            <Link to="/" aria-label="Brisa dos Lírios — início" className="shrink-0">
              <LiriosLogo size="sm" animated />
            </Link>
          </div>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 text-sm font-semibold text-muted-foreground md:flex"
          >
            <Link
              to="/"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-rose hover:underline underline-offset-4 [&.active]:text-foreground [&.active]:underline"
              activeOptions={{ exact: true }}
            >
              Vitrine
            </Link>
            <Link
              to="/colecao"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-rose hover:underline underline-offset-4 [&.active]:text-foreground [&.active]:underline"
            >
              Biquínis
            </Link>
            <Link
              to="/agendar"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-rose hover:underline underline-offset-4 [&.active]:text-foreground [&.active]:underline"
            >
              Agendar
            </Link>
            <a
              href="/#estudio"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-rose hover:underline underline-offset-4"
            >
              Estúdio
            </a>
            <Link
              to="/painel"
              className="shrink-0 whitespace-nowrap transition-colors hover:text-rose hover:underline underline-offset-4 [&.active]:text-foreground [&.active]:underline"
            >
              Painel
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={count > 0 ? `Abrir sacola com ${count} itens` : "Abrir sacola vazia"}
            className="btn-petal-secondary h-10 shrink-0 whitespace-nowrap px-3.5 text-xs sm:px-5"
          >
            <ShoppingBag className="size-4 text-rose" aria-hidden="true" />
            <span className="hidden sm:inline">Sacola</span>
            <span className="tabular-nums text-rose">{count}</span>
          </button>
        </div>

        {mobileMenuOpen ? (
          <nav
            aria-label="Menu mobile"
            className="flex flex-col border-t border-border bg-card/95 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur-md md:hidden"
          >
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-border py-3"
            >
              Vitrine principal
            </Link>
            <Link
              to="/colecao"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-border py-3"
            >
              Biquínis & Saídas
            </Link>
            <Link
              to="/agendar"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-border py-3"
            >
              Agendar sobrancelhas e cílios
            </Link>
            <Link
              to="/painel"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3"
            >
              Painel da loja & agenda
            </Link>
          </nav>
        ) : null}
      </header>

      <main className="relative z-10 flex-1">{children}</main>

      <footer className="relative z-10 border-t border-border bg-card/60 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] lg:px-8">
          <div className="space-y-4">
            <LiriosLogo size="md" animated />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Moda praia autoral em tons suaves e estúdio de design de sobrancelhas e cílios por {LIRIOS_BRAND.founder}. Feito com delicadeza e cuidado em {LIRIOS_BRAND.city}.
            </p>
            <p className="text-xs font-medium text-muted-foreground">{LIRIOS_BRAND.hours}</p>
          </div>

          <div className="flex flex-col items-start gap-2.5 text-sm font-medium text-foreground">
            <p className="text-xs font-semibold text-muted-foreground">Navegação</p>
            <Link to="/" className="hover:text-rose hover:underline underline-offset-4">
              Vitrine principal
            </Link>
            <Link to="/colecao" className="hover:text-rose hover:underline underline-offset-4">
              Coleção de biquínis
            </Link>
            <Link to="/agendar" className="hover:text-rose hover:underline underline-offset-4">
              Agendar sobrancelhas & cílios
            </Link>
            <Link to="/painel" className="hover:text-rose hover:underline underline-offset-4">
              Painel de gestão
            </Link>
          </div>

          <div className="flex flex-col items-start gap-2.5 text-sm font-medium text-foreground">
            <p className="text-xs font-semibold text-muted-foreground">Atendimento</p>
            <a
              href={`https://wa.me/${LIRIOS_BRAND.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-rose hover:underline underline-offset-4"
            >
              WhatsApp {LIRIOS_BRAND.whatsappDisplay}
            </a>
            <a
              href={LIRIOS_BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-rose hover:underline underline-offset-4"
            >
              Instagram {LIRIOS_BRAND.instagramHandle}
            </a>
            <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
              <ThemeToggle className="rounded-full border-input bg-card text-foreground hover:bg-rose-soft" />
              <span>Alternar pôr do sol claro / entardecer</span>
            </div>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-muted-foreground sm:px-6 lg:px-8">
            <p className="inline-flex items-center gap-2 font-medium">
              <LilyBlossomMark className="size-4" />
              <span>Brisa dos Lírios · {LIRIOS_BRAND.city}</span>
            </p>
            <p>2026</p>
          </div>
        </div>
      </footer>

      <LiriosBagDrawer />
    </div>
  );
}
