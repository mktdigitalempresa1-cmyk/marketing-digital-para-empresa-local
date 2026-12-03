import { createFileRoute } from "@tanstack/react-router";
import { PaginaServico } from "@/components/PaginaServico";
import { perfilSuspensoMeta, suspensoProps } from "@/data/paginas-servico";
import { BASE_URL, OG_IMAGE } from "@/data/site";
import { localBusinessPageSchema } from "@/data/schema";

const LOCAL = "Campinas e todo o Brasil";
const PATH = "/perfil-suspenso-google-meu-negocio";

export const Route = createFileRoute("/perfil-suspenso-google-meu-negocio/")({
  head: () => {
    const title = "Meu Perfil Foi Suspenso no Google? Como Recuperar";
    const { description } = perfilSuspensoMeta(LOCAL);
    const url = `${BASE_URL}${PATH}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:image", content: OG_IMAGE },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            localBusinessPageSchema({
              nome: "Recuperação de perfil suspenso no Google Meu Negócio",
              description,
              url,
            }),
          ),
        },
      ],
    };
  },
  component: Page,
});

function Page() {
  return (
    <PaginaServico
      {...suspensoProps(LOCAL, [
        { label: "Serviços", to: "/nichos" },
        { label: "Perfil suspenso no Google" },
      ])}
      h1="Meu perfil foi suspenso no Google? Como recuperar — chaveiro, guincho e advogado"
    />
  );
}
