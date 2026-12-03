import { createFileRoute, notFound } from "@tanstack/react-router";
import { LocalPage } from "@/components/LocalPage";
import { BASE_URL, ESTADOS, NICHOS, nichoBySlug, OG_IMAGE } from "@/data/site";
import { CIDADES } from "@/data/cidades";
import { localBusinessPageSchema } from "@/data/schema";
import { clampTitle } from "@/lib/seo";

export const Route = createFileRoute("/nicho/$slug")({
  loader: ({ params }) => {
    const nicho = nichoBySlug(params.slug);
    if (!nicho) throw notFound();
    return { nicho };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Nicho não encontrado" }, { name: "robots", content: "noindex" }] };
    }
    const { nome, plural } = loaderData.nicho;
    const title = clampTitle(`Mais Clientes para ${plural}`, "Google Maps e SEO");
    const description = `Como ${plural.toLowerCase()} aparecem em 1º no Google e recebem mais ligações e WhatsApp todos os dias. Análise gratuita e sem compromisso.`;
    const url = `${BASE_URL}/nicho/${params.slug}`;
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
              nome: `MKT Digital Para Empresa Local - Marketing para ${plural}`,
              description,
              url,
              area: { tipo: "Country", nome: "Brasil" },
            }),
          ),
        },
      ],
    };
  },
  component: NichoPage,
});

const CAPITAIS = [
  "sao-paulo-sp",
  "rio-de-janeiro-rj",
  "belo-horizonte-mg",
  "curitiba-pr",
  "porto-alegre-rs",
  "salvador-ba",
  "recife-pe",
  "fortaleza-ce",
  "brasilia-df",
  "goiania-go",
  "manaus-am",
  "belem-pa",
  "campinas-sp",
  "florianopolis-sc",
  "vitoria-es",
  "natal-rn",
  "joao-pessoa-pb",
  "maceio-al",
  "cuiaba-mt",
  "campo-grande-ms",
];

function NichoPage() {
  const { nicho } = Route.useLoaderData();
  const cidades = CAPITAIS.map((s) => CIDADES.find((c) => c.slug === s)).filter(Boolean) as {
    nome: string;
    uf: string;
    slug: string;
  }[];

  return (
    <LocalPage
      tipo="nicho"
      h1={`Marketing Digital para ${nicho.plural}`}
      intro={`Somos especialistas em posicionamento local para ${nicho.plural.toLowerCase()}. Estruturamos Google Meu Negócio, SEO Local e Google Ads para transformar buscas em ${nicho.dor}. Atendimento 100% online em todo o Brasil, com sede em Campinas - SP.`}
      local="todo o Brasil"
      nicho={nicho.nome}
      breadcrumbs={[{ label: "Nichos", to: "/nichos" }, { label: nicho.nome }]}
      bullets={[
        `Categoria e serviços do perfil configurados para ${nicho.nome.toLowerCase()}`,
        `Palavras-chave de intenção comercial do segmento de ${nicho.plural.toLowerCase()}`,
        `Campanhas de Google Ads calibradas para gerar ${nicho.dor}`,
        "Gestão de avaliações: mais prova social que o concorrente",
        "Landing page com oferta clara e WhatsApp em destaque",
        "Relatório mensal com ligações, rotas e mensagens",
      ]}
      faq={[
        {
          q: `Funciona para ${nicho.plural.toLowerCase()} de cidade pequena?`,
          a: "Sim — em cidades menores a concorrência no mapa costuma ser menor, então o ganho de posição tende a ser mais rápido.",
        },
        {
          q: "Vocês trabalham com concorrente direto na mesma cidade?",
          a: "Não. Mantemos exclusividade por segmento e cidade para garantir resultado e ética com o cliente.",
        },
      ]}
      linkGroups={[
        {
          title: `${nicho.plural} por cidade`,
          items: cidades.map((c) => ({
            label: `${nicho.nome} em ${c.nome}`,
            href: `/cidade/${c.slug}`,
          })),
        },
        {
          title: "Atendimento por estado",
          items: ESTADOS.map((e) => ({ label: e.nome, href: `/estado/${e.slug}` })),
        },
        {
          title: "Outros segmentos",
          items: NICHOS.filter((n) => n.slug !== nicho.slug).map((n) => ({
            label: n.nome,
            href: `/nicho/${n.slug}`,
          })),
        },
      ]}
    />
  );
}
