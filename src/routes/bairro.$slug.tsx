import { createFileRoute, notFound } from "@tanstack/react-router";
import { LocalPage } from "@/components/LocalPage";
import { BASE_URL, NICHOS, bairroBySlug, BAIRROS, OG_IMAGE } from "@/data/site";
import { localBusinessPageSchema } from "@/data/schema";
import { clampTitle } from "@/lib/seo";

export const Route = createFileRoute("/bairro/$slug")({
  loader: ({ params }) => {
    const bairro = bairroBySlug(params.slug);
    if (!bairro) throw notFound();
    return { bairro };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Bairro não encontrado" }, { name: "robots", content: "noindex" }] };
    }
    const { nome, cidade, uf } = loaderData.bairro;
    const title = clampTitle(`SEO Local no ${nome}, ${cidade} - ${uf}`, "MKT Digital");
    const description = `Marketing digital para empresas do ${nome}, em ${cidade} - ${uf}. Google Meu Negócio, SEO Local e Google Ads focados em buscas "perto de mim". Análise gratuita.`;
    const url = `${BASE_URL}/bairro/${params.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:image", content: OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            localBusinessPageSchema({
              nome: `MKT Digital Para Empresa Local - ${nome}, ${cidade}`,
              description,
              url,
              area: { tipo: "Place", nome: `${nome}, ${cidade} - ${uf}` },
            }),
          ),
        },
      ],
    };
  },
  component: BairroPage,
});

function BairroPage() {
  const { bairro } = Route.useLoaderData();
  const local = `${bairro.nome}, ${bairro.cidade} - ${bairro.uf}`;
  const outros = BAIRROS.filter((b) => b.slug !== bairro.slug);

  return (
    <LocalPage
      tipo="bairro"
      h1={`Marketing Digital e Google Meu Negócio no ${bairro.nome}`}
      intro={`Empresas do ${bairro.nome}, em ${bairro.cidade} - ${bairro.uf}, disputam as buscas "perto de mim" todos os dias. Estruturamos seu perfil no Google, SEO local por bairro e campanhas de Google Ads com raio de atendimento preciso para captar quem está a poucos minutos da sua porta.`}
      local={local}
      breadcrumbs={[{ label: "Bairros", to: "/bairros" }, { label: bairro.nome }]}
      bullets={[
        `Otimização para buscas "${bairro.nome}" + serviço + "perto de mim"`,
        `Segmentação por raio no Google Ads a partir do ${bairro.nome}`,
        "Fotos, posts e avaliações trabalhados semanalmente",
        "Conteúdo local citando pontos de referência do bairro",
        "Página de bairro otimizada e rápida",
        "Acompanhamento mensal de posição no mapa",
      ]}
      faq={[
        {
          q: `Dá para ranquear apenas no ${bairro.nome}?`,
          a: `Sim. A busca local considera proximidade, então trabalhamos conteúdo e sinais específicos do ${bairro.nome} para capturar quem pesquisa ali por perto.`,
        },
        {
          q: "E se eu atendo todo o município?",
          a: `Combinamos a página de bairro com a página de ${bairro.cidade}, cobrindo tanto a busca hiperlocal quanto a busca por toda a cidade.`,
        },
      ]}
      linkGroups={[
        {
          title: "Nichos atendidos no bairro",
          items: NICHOS.map((n) => ({ label: n.nome, href: `/nicho/${n.slug}` })),
        },
        {
          title: "Outros bairros atendidos",
          items: outros.map((b) => ({ label: `${b.nome} (${b.uf})`, href: `/bairro/${b.slug}` })),
        },
      ]}
    />
  );
}
