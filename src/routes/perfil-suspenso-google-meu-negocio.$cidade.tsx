import { createFileRoute, notFound } from "@tanstack/react-router";
import { PaginaServico } from "@/components/PaginaServico";
import { perfilSuspensoMeta, suspensoProps } from "@/data/paginas-servico";
import { BASE_URL, OG_IMAGE, estadoBySlug } from "@/data/site";
import { cidadeBySlug } from "@/data/cidades";
import { localBusinessPageSchema } from "@/data/schema";

export const Route = createFileRoute("/perfil-suspenso-google-meu-negocio/$cidade")({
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
    const { title, description } = perfilSuspensoMeta(local);
    const url = `${BASE_URL}/perfil-suspenso-google-meu-negocio/${params.cidade}`;
    return {
      meta: [
        { title: `${title} | ${loaderData.cidade.nome}` },
        { name: "description", content: description },
        { property: "og:title", content: `${title} | ${loaderData.cidade.nome}` },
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
              nome: `Recuperação de perfil suspenso no Google em ${local}`,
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
      {...suspensoProps(local, [
        { label: "Cidades", to: "/cidades" },
        {
          label: estado?.nome ?? cidade.uf,
          to: `/estado/${estado?.slug ?? cidade.uf.toLowerCase()}`,
        },
        { label: `Perfil suspenso em ${cidade.nome}` },
      ])}
      h1={`Meu perfil foi suspenso no Google em ${cidade.nome}? Como recuperar`}
    />
  );
}
