import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/lirios")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true });
  },
  component: () => null,
});
