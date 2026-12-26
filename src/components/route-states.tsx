import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="wrap py-24 text-center">
      <h1 className="text-4xl">A maré virou por aqui</h1>
      <p className="mx-auto mt-3 max-w-md text-muted-foreground">Não conseguimos carregar esta página. Tente de novo.</p>
      <Button
        className="mt-6"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Tentar de novo
      </Button>
    </div>
  );
}

export function RouteNotFound() {
  return (
    <div className="wrap py-24 text-center">
      <h1 className="text-4xl">Não achamos essa página</h1>
      <p className="mx-auto mt-3 max-w-md text-muted-foreground">Ela pode ter saído do ar ou mudado de lugar.</p>
      <Button asChild className="mt-6">
        <Link to="/">Voltar ao início</Link>
      </Button>
    </div>
  );
}
