import { createFileRoute } from "@tanstack/react-router";
import { PaginaServico } from "@/components/PaginaServico";
import { gestaoMeta, gestaoProps } from "@/data/paginas-servico";
import { BASE_URL, OG_IMAGE } from "@/data/site";
import { localBusinessPageSchema } from "@/data/schema";

const LOCAL = "Campinas";
const PATH = "/gestao-google-meu-negocio-campinas";

export const Route = createFileRoute("/gestao-google-meu-negocio-campinas")({
  head: () => {
    const { description } = gestaoMeta(LOCAL);
    const title = "Gestão Google Meu Negócio em Campinas | Topo do Maps";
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
              nome: `Gestão Google Meu Negócio em ${LOCAL}`,
              description,
              url,
              area: { tipo: "City", nome: LOCAL },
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
      {...gestaoProps(LOCAL, [
        { label: "Serviços", to: "/nichos" },
        { label: `Gestão Google Meu Negócio em ${LOCAL}` },
      ])}
    />
  );
}
