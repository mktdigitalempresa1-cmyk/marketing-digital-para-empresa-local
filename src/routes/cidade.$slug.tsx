import { createFileRoute, notFound } from "@tanstack/react-router";
import { LocalPage } from "@/components/LocalPage";
import { BASE_URL, NICHOS, estadoBySlug, OG_IMAGE } from "@/data/site";
import { cidadeBySlug, cidadesDoEstado } from "@/data/cidades";
import { localBusinessPageSchema } from "@/data/schema";
import { clampTitle } from "@/lib/seo";

export const Route = createFileRoute("/cidade/$slug")({
  loader: ({ params }) => {
    const cidade = cidadeBySlug(params.slug);
    if (!cidade) throw notFound();
    return { cidade };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Cidade não encontrada" }, { name: "robots", content: "noindex" }] };
    }
    const { nome, uf } = loaderData.cidade;
    const title = clampTitle(`1º no Google Maps em ${nome} - ${uf}`, "Google Meu Negócio");
    const description = `Sua empresa em 1º no Google em ${nome} - ${uf} em 30 a 60 dias: Google Meu Negócio, SEO Local e Google Ads. Análise gratuita no WhatsApp.`;
    const url = `${BASE_URL}/cidade/${params.slug}`;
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
              nome: `MKT Digital Para Empresa Local - ${nome}`,
              description,
              url,
              area: { tipo: "City", nome },
            }),
          ),
        },
      ],
    };
  },
  component: CidadePage,
});

function CidadePage() {
  const { cidade } = Route.useLoaderData();
  const estado = estadoBySlug(cidade.uf);
  const local = `${cidade.nome} - ${cidade.uf}`;
  const vizinhas = cidadesDoEstado(cidade.uf)
    .filter((c) => c.slug !== cidade.slug)
    .slice(0, 60);

  return (
    <LocalPage
      tipo="cidade"
      h1={`Como aparecer em 1º no Google em ${cidade.nome} (${cidade.uf})`}
      intro={`Sua empresa em ${cidade.nome} (${cidade.uf}) pode ser a primeira opção quando o cliente pesquisa no Google. Trabalhamos SEO Local, gestão de perfil no Google Meu Negócio e Google Ads com foco total em ligações, mensagens no WhatsApp e orçamentos — atendimento 100% online.`}
      local={local}
      breadcrumbs={[
        { label: "Estados", to: "/estados" },
        { label: estado?.nome ?? cidade.uf, to: `/estado/${estado?.slug ?? cidade.uf.toLowerCase()}` },
        { label: cidade.nome },
      ]}
      bullets={[
        `Perfil no Google Meu Negócio otimizado para buscas em ${cidade.nome}`,
        `Palavras-chave locais de ${cidade.nome} e bairros da região`,
        "Google Ads local com foco em ligação e WhatsApp",
        "Gestão de avaliações e postagens semanais",
        "Landing page rápida focada em conversão",
        "Relatório mensal de posições e contatos gerados",
      ]}
      faq={[
        {
          q: `Como aparecer em primeiro lugar no Google em ${cidade.nome}?`,
          a: `Otimizamos categoria principal, informações, fotos, postagens e avaliações do seu perfil, além de conteúdo local específico de ${cidade.nome}. Isso fortalece os sinais de relevância e destaque que o Google usa para ordenar o mapa.`,
        },
        {
          q: "Quanto tempo leva para trazer clientes?",
          a: "Google Meu Negócio: 30 a 60 dias. SEO orgânico: 3 a 6 meses. Google Ads: no mesmo dia da ativação.",
        },
        {
          q: `Atendem qualquer segmento em ${cidade.nome}?`,
          a: "Sim. Atendemos clínicas, consultórios, advogados, dentistas, veterinários, comércio, prestadores de serviço e profissionais liberais de todos os portes.",
        },
      ]}
      linkGroups={[
        {
          title: `Nichos atendidos em ${cidade.nome}`,
          items: NICHOS.map((n) => ({
            label: `${n.nome} em ${cidade.nome}`,
            href: `/nicho/${n.slug}`,
          })),
        },
        {
          title: `Outras cidades de ${estado?.nome ?? cidade.uf}`,
          items: vizinhas.map((c) => ({ label: c.nome, href: `/cidade/${c.slug}` })),
        },
      ]}
    />
  );
}
