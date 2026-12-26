import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { LiriosShell } from "@/components/lirios/lirios-shell";
import { Toaster } from "@/components/ui/sonner";
import { LiriosBagProvider } from "@/hooks/use-lirios-bag";
import { reportLovableError } from "@/lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-6xl text-foreground">404</p>
      <h1 className="mt-4 font-display text-3xl text-foreground">Página não encontrada</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        O endereço que você procura não existe ou foi movido.
      </p>
      <Link to="/" className="btn-petal-primary mt-7 h-11 px-6 text-sm">
        Voltar para a vitrine
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-3xl text-foreground">Esta página não carregou</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Algo inesperado aconteceu. Tente recarregar ou volte para a página inicial.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="btn-petal-primary h-10 px-5 text-sm"
        >
          Tentar novamente
        </button>
        <Link to="/" className="btn-petal-secondary h-10 px-5 text-sm">
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Brisa dos Lírios | Moda Praia Autoral & Design de Sobrancelhas e Cílios" },
      {
        name: "description",
        content:
          "Biquínis autorais de toque leve, saídas em linho e estúdio de design de sobrancelhas e cílios por Letícia em Fortaleza.",
      },
      { name: "author", content: "Brisa dos Lírios" },
      { name: "theme-color", content: "#fdece2" },
      { property: "og:site_name", content: "Brisa dos Lírios" },
      {
        property: "og:title",
        content: "Brisa dos Lírios | Moda Praia Autoral & Estúdio Letícia",
      },
      {
        property: "og:description",
        content:
          "Coleção autoral de biquínis, saídas e agendamento online de design de sobrancelhas e cílios.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Quicksand:wght@400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        children:
          "try{if(localStorage.getItem('brisa-tema')==='escuro')document.documentElement.classList.add('dark')}catch(e){}",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LiriosBagProvider>
        <LiriosShell>
          <Outlet />
        </LiriosShell>
        <Toaster position="top-center" />
      </LiriosBagProvider>
    </QueryClientProvider>
  );
}
