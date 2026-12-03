import { createFileRoute, notFound } from "@tanstack/react-router";
import { LocalPage } from "@/components/LocalPage";
import { BASE_URL, NICHOS, estadoBySlug, OG_IMAGE } from "@/data/site";
import { cidadesDoEstado } from "@/data/cidades";
import { localBusinessPageSchema } from "@/data/schema";
import { clampTitle } from "@/lib/seo";

export const Route = createFileRoute("/estado/$uf")({
  loader: ({ params }) => {
    const estado = estadoBySlug(params.uf);
    if (!estado) throw notFound();
    return { estado };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Estado não encontrado" }, { name: "robots", content: "noindex" }] };
    }
    const { nome, sigla } = loaderData.estado;
    const title = clampTitle(`1º no Google Maps em ${nome} (${sigla})`, "SEO Local");
    const description = `Empresas de ${nome} (${sigla}) em 1º no Google Maps em 30 a 60 dias: Google Meu Negócio, SEO Local e Google Ads. Análise gratuita no WhatsApp.`;
    const url = `${BASE_URL}/estado/${params.uf}`;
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
              area: { tipo: "State", nome: `${nome} (${sigla})` },
            }),
          ),
        },
      ],
    };
  },
  component: EstadoPage,
});

function EstadoPage() {
  const { estado } = Route.useLoaderData();
  const cidades = cidadesDoEstado(estado.sigla);
  const local = `${estado.nome} - ${estado.sigla}`;

  return (
    <LocalPage
      tipo="estado"
      h1={`Sua empresa em 1º no Google em ${estado.nome} (${estado.sigla})`}
      intro={`Atendemos empresas de todas as ${cidades.length} cidades de ${estado.nome} (${estado.sigla}), região ${estado.regiao}. Colocamos seu negócio em primeiro lugar no Google Maps e na busca local, com foco em ligações, mensagens no WhatsApp e orçamentos.`}
      local={local}
      breadcrumbs={[{ label: "Estados", to: "/estados" }, { label: estado.nome }]}
      bullets={[
        `Otimização completa do perfil no Google Meu Negócio para empresas de ${estado.sigla}`,
        `Pesquisa de palavras-chave locais por cidade e bairro de ${estado.nome}`,
        "Campanhas de Google Ads Search, Local e Performance Max com foco em ligação e WhatsApp",
        "Gestão de avaliações e postagens semanais estratégicas",
        "Site ou landing page rápida, otimizada para Google e integrada ao WhatsApp",
        "Relatório mensal com posições, ligações, rotas e mensagens geradas",
      ]}
      faq={[
        {
          q: `Vocês atendem empresas de ${estado.nome} presencialmente?`,
          a: `O atendimento é 100% online, com equipe em Campinas - SP. Isso permite atender empresas de qualquer cidade de ${estado.nome} com a mesma qualidade e agilidade.`,
        },
        {
          q: `Em quanto tempo minha empresa aparece em primeiro no Google em ${estado.sigla}?`,
          a: "No Google Meu Negócio os primeiros avanços aparecem entre 30 e 60 dias. SEO orgânico consolida entre 3 e 6 meses. Google Ads gera resultados no mesmo dia da ativação.",
        },
      ]}
      linkGroups={[
        {
          title: `Principais cidades de ${estado.nome}`,
          items: cidades.slice(0, 120).map((c) => ({
            label: c.nome,
            href: `/cidade/${c.slug}`,
          })),
        },
        {
          title: "Nichos e profissões atendidas",
          items: NICHOS.map((n) => ({ label: n.nome, href: `/nicho/${n.slug}` })),
        },
      ]}
    />
  );
}
