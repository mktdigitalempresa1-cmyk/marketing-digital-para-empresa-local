import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/gestao-google-meu-negocio/")({
  loader: () => {
    throw redirect({ to: "/gestao-google-meu-negocio-campinas" });
  },
});
