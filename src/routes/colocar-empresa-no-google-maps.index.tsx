import { createFileRoute } from "@tanstack/react-router";
import { PaginaServico } from "@/components/PaginaServico";
import { mapsMeta, mapsProps } from "@/data/paginas-servico";
import { BASE_URL, OG_IMAGE } from "@/data/site";
import { localBusinessPageSchema } from "@/data/schema";

const LOCAL = "Campinas e todo o Brasil";
const PATH = "/colocar-empresa-no-google-maps";

export const Route = createFileRoute("/colocar-empresa-no-google-maps/")({
  head: () => {
    const title = "Como Colocar Empresa no Google Maps em 48h Verificada";
    const { description } = mapsMeta(LOCAL);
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
              nome: "Cadastro e verificação de empresa no Google Maps",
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
      {...mapsProps(LOCAL, [
        { label: "Serviços", to: "/nichos" },
        { label: "Colocar empresa no Google Maps" },
      ])}
    />
  );
}
