import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/recuperar-perfil-google-meu-negocio-suspenso/")({
  loader: () => {
    throw redirect({ to: "/perfil-suspenso-google-meu-negocio", statusCode: 301 });
  },
});
