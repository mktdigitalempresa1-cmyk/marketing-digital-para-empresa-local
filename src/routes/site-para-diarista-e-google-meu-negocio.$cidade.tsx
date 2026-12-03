import { createFileRoute, notFound } from "@tanstack/react-router";
import { PaginaServico } from "@/components/PaginaServico";
import { diaristaMeta, diaristaProps } from "@/data/paginas-servico";
import { BASE_URL, OG_IMAGE, estadoBySlug } from "@/data/site";
import { cidadeBySlug } from "@/data/cidades";
import { localBusinessPageSchema } from "@/data/schema";

export const Route = createFileRoute("/site-para-diarista-e-google-meu-negocio/$cidade")({
  loader: ({ params }) => {
    const cidade = cidadeBySlug(params.cidade);
    if (!cidade) throw notFound();
    return { cidade };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Cidade não encontrada" }, { name: "robots", content: "noindex" }] };
    }
    const local = `${loaderData.cidade.nome} - ${loaderData.cidade.uf}`;
    const { title, description } = diaristaMeta(local);
    const url = `${BASE_URL}/site-para-diarista-e-google-meu-negocio/${params.cidade}`;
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
              nome: `Site para diarista em ${local} + Google Meu Negócio`,
              description,
              url,
              area: { tipo: "City", nome: loaderData.cidade.nome },
            }),
          ),
        },
      ],
    };
  },
  component: Page,
});

function Page() {
  const { cidade } = Route.useLoaderData();
  const estado = estadoBySlug(cidade.uf);
  const local = `${cidade.nome} - ${cidade.uf}`;
  return (
    <PaginaServico
      {...diaristaProps(local, [
        { label: "Cidades", to: "/cidades" },
        {
          label: estado?.nome ?? cidade.uf,
          to: `/estado/${estado?.slug ?? cidade.uf.toLowerCase()}`,
        },
        { label: `Site para diarista em ${cidade.nome}` },
      ])}
    />
  );
}
