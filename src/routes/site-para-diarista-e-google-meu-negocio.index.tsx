import { createFileRoute } from "@tanstack/react-router";
import { PaginaServico } from "@/components/PaginaServico";
import { diaristaMeta, diaristaProps } from "@/data/paginas-servico";
import { BASE_URL, OG_IMAGE } from "@/data/site";
import { localBusinessPageSchema } from "@/data/schema";

const LOCAL = "Campinas e região";
const PATH = "/site-para-diarista-e-google-meu-negocio";

export const Route = createFileRoute("/site-para-diarista-e-google-meu-negocio/")({
  head: () => {
    const title = "Site para Diarista + Google Meu Negócio | Agenda Lotada";
    const { description } = diaristaMeta(LOCAL);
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
              nome: "Site para diarista + gestão de Google Meu Negócio",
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
      {...diaristaProps(LOCAL, [
        { label: "Nichos", to: "/nichos" },
        { label: "Site para diarista + Google" },
      ])}
    />
  );
}
