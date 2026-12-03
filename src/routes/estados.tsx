import { createFileRoute } from "@tanstack/react-router";
import { collectionPageSchema } from "@/data/schema";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { BASE_URL, ESTADOS, OG_IMAGE } from "@/data/site";
import { cidadesDoEstado } from "@/data/cidades";

export const Route = createFileRoute("/estados")({
  head: () => {
    const title = "SEO Local nos 27 Estados do Brasil | 1º no Google Maps";
    const description =
      "Agência de SEO Local e Google Meu Negócio com atendimento nacional. Escolha seu estado e veja como posicionamos sua empresa em primeiro no Google.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${BASE_URL}/estados` },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:image", content: OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: `${BASE_URL}/estados` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            collectionPageSchema({
              nome: title,
              description,
              url: `${BASE_URL}/estados`,
              quantidade: ESTADOS.length,
            }),
          ),
        },
      ],
    };
  },
  component: EstadosPage,
});

function EstadosPage() {
  return (
    <SiteShell waContext="todo o Brasil">
      <section className="mx-auto max-w-6xl px-5 py-12">
        <Breadcrumbs items={[{ label: "Estados" }]} />
        <h1
          className="mt-6 text-3xl font-semibold md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Cobertura nacional: 27 estados
        </h1>
        <p className="mt-5 max-w-3xl text-[15px] text-white/60">
          Atendemos empresas locais de todos os estados brasileiros, 100% online, com sede em São
          Paulo - SP. Escolha seu estado e veja a página com serviços, prazos e principais cidades.
        </p>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ESTADOS.map((e) => (
            <a
              key={e.sigla}
              href={`/estado/${e.slug}`}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition hover:border-[#00FF88]/40"
            >
              <div className="text-[15px] font-semibold">
                {e.nome} <span className="text-white/65">({e.sigla})</span>
              </div>
              <div className="mt-1 text-[12.5px] text-white/65">
                {cidadesDoEstado(e.sigla).length} cidades • Região {e.regiao}
              </div>
            </a>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
