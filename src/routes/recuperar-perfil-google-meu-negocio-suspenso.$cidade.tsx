import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/recuperar-perfil-google-meu-negocio-suspenso/$cidade")({
  loader: ({ params }) => {
    throw redirect({
      to: "/perfil-suspenso-google-meu-negocio/$cidade",
      params: { cidade: params.cidade },
      statusCode: 301,
    });
  },
});
