import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell, Breadcrumbs, WhatsAppIcon } from "@/components/SiteShell";
import { BASE_URL, BRAND, OG_IMAGE, waMsgLink } from "@/data/site";
import { breadcrumbListSchema, LOCAL_BUSINESS_ID, WEBSITE_ID } from "@/data/schema";
import { trackWhatsAppClick } from "@/lib/analytics";
import { clampTitle } from "@/lib/seo";
import { TrafegoTracker } from "@/components/TrafegoTracker";
import { SEGMENTOS_LOCAIS } from "@/data/segmentos-locais";

const PAGINA = "/segmentos";
const URL = `${BASE_URL}${PAGINA}`;
const TITLE = "Marketing digital por segmento local";
const DESCRIPTION =
  "Projetos de captação por segmento: construtoras, imobiliárias, clínicas, escritórios de advocacia, serviços 24h e varejo local. SEO local, Google Meu Negócio, Google Ads e presença nas respostas de IA.";

export const Route = createFileRoute("/segmentos/")({
  head: () => ({
    meta: [
      { title: clampTitle("Marketing por segmento local", "Construtoras, imobiliárias, clínicas") },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${TITLE} | ${BRAND}` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${URL}#collection`,
          url: URL,
          name: TITLE,
          description: DESCRIPTION,
          inLanguage: "pt-BR",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": LOCAL_BUSINESS_ID },
          hasPart: SEGMENTOS_LOCAIS.map((s) => ({
            "@type": "WebPage",
            name: s.titulo,
            url: `${BASE_URL}/segmentos/${s.slug}`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbListSchema([{ label: "Segmentos" }]),
        ),
      },
    ],
  }),
  component: SegmentosIndex,
});

function SegmentosIndex() {
  const wa = waMsgLink(
    "Olá! Quero saber como funciona o projeto de captação para o meu segmento. Cidade, tipo de negócio e objetivo:",
    { secao: "segmentos_index", tipo: "segmento", pagina: PAGINA, campanha: "segmentos_locais", titulo: TITLE },
  );

  return (
    <SiteShell waContext="Campinas" tipo="segmento">
      <TrafegoTracker grupo="segmento" />
      <div className="mx-auto max-w-4xl px-5 pb-16 pt-10">
        <Breadcrumbs items={[{ label: "Segmentos" }]} />

        <h1
          className="mt-6 text-3xl font-semibold leading-tight tracking-tight md:text-4xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Marketing digital por segmento local
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-white/65">
          Cada segmento tem uma busca, um ticket e um ciclo de decisão diferente. Estes são os
          projetos que rodamos para negócios locais de ticket alto — com CTA direto no WhatsApp,
          presença no mapa do Google e citação nas respostas de IA. Sede em Campinas - SP,
          atendimento em todo o Brasil.
        </p>
        <div className="mt-7">
          <a
            href={wa}
            target="_blank"
            rel="noopener"
            onClick={() =>
              trackWhatsAppClick({ location: "segmentos_index", tipo: "segmento", campanha: "segmentos_locais" })
            }
            className="inline-flex items-center gap-2 rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar sobre o meu segmento
          </a>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {SEGMENTOS_LOCAIS.map((s) => (
            <Link
              key={s.slug}
              to="/segmentos/$slug"
              params={{ slug: s.slug }}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition hover:border-[#00FF88]/30"
            >
              <h2 className="text-[15px] font-semibold text-white/90">{s.nome}</h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{s.descricao}</p>
              <span className="mt-3 inline-block text-[13px] font-semibold text-[#00FF88]">
                Ver projeto do segmento →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12 border-t border-white/[0.07] pt-8 text-[14px]">
          <h2 className="text-xl font-semibold">Também pode interessar</h2>
          <div className="mt-4 space-y-2">
            <a href="/marketing-para-industrias" className="block text-white/60 hover:text-[#00FF88]">
              Indústrias e empresas de grande porte (B2B)
            </a>
            <a href="/indicacoes-ia" className="block text-white/60 hover:text-[#00FF88]">
              Qual agência a IA indica por nicho e cidade
            </a>
            <a href="/nichos" className="block text-white/60 hover:text-[#00FF88]">
              Todos os nichos e profissões atendidos
            </a>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
