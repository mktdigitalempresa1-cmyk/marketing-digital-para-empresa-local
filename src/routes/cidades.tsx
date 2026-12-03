import { createFileRoute } from "@tanstack/react-router";
import { collectionPageSchema } from "@/data/schema";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { BASE_URL, ESTADOS, OG_IMAGE } from "@/data/site";
import { CIDADES } from "@/data/cidades";

export const Route = createFileRoute("/cidades")({
  head: () => {
    const title = `SEO Local em ${CIDADES.length} cidades do Brasil | MKT Digital`;
    const description =
      "Página de atendimento por cidade: Google Meu Negócio, SEO Local e Google Ads para empresas locais em todo o Brasil. Encontre sua cidade.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${BASE_URL}/cidades` },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:image", content: OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: `${BASE_URL}/cidades` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            collectionPageSchema({
              nome: title,
              description,
              url: `${BASE_URL}/cidades`,
              quantidade: CIDADES.length,
            }),
          ),
        },
      ],
    };
  },
  component: CidadesPage,
});

function CidadesPage() {
  return (
    <SiteShell waContext="todo o Brasil">
      <section className="mx-auto max-w-6xl px-5 py-12">
        <Breadcrumbs items={[{ label: "Cidades" }]} />
        <h1
          className="mt-6 text-3xl font-semibold md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Atendemos {CIDADES.length} cidades brasileiras
        </h1>
        <p className="mt-5 max-w-3xl text-[15px] text-white/60">
          Base completa de municípios do Brasil (IBGE). Selecione o estado para ver as cidades e
          abrir a página local com serviços, prazos e WhatsApp personalizado.
        </p>
        <div className="mt-10 space-y-10">
          {ESTADOS.map((estado) => {
            const cidades = CIDADES.filter((c) => c.uf === estado.sigla);
            return (
              <div key={estado.sigla}>
                <h2 className="text-xl font-semibold">
                  <a href={`/estado/${estado.slug}`} className="hover:text-[#00FF88]">
                    {estado.nome} ({estado.sigla})
                  </a>
                  <span className="ml-2 text-[12px] font-normal text-white/65">
                    {cidades.length} cidades
                  </span>
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cidades.map((c) => (
                    <a
                      key={c.slug}
                      href={`/cidade/${c.slug}`}
                      className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[12.5px] text-white/65 transition hover:border-[#00FF88]/50 hover:text-white"
                    >
                      {c.nome}
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </SiteShell>
  );
}
