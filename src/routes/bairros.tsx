import { createFileRoute } from "@tanstack/react-router";
import { collectionPageSchema } from "@/data/schema";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { BAIRROS, BASE_URL, OG_IMAGE } from "@/data/site";

export const Route = createFileRoute("/bairros")({
  head: () => {
    const title = "SEO Local por bairro: buscas 'perto de mim' | MKT Digital";
    const description =
      "Páginas de bairro para capturar buscas hiperlocais. Veja os bairros atendidos em Campinas, Rio de Janeiro, Belo Horizonte, São Paulo, Curitiba e mais.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${BASE_URL}/bairros` },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:image", content: OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: `${BASE_URL}/bairros` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            collectionPageSchema({
              nome: title,
              description,
              url: `${BASE_URL}/bairros`,
              quantidade: BAIRROS.length,
            }),
          ),
        },
      ],
    };
  },
  component: BairrosPage,
});

function BairrosPage() {
  return (
    <SiteShell waContext="meu bairro">
      <section className="mx-auto max-w-6xl px-5 py-12">
        <Breadcrumbs items={[{ label: "Bairros" }]} />
        <h1
          className="mt-6 text-3xl font-semibold md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Bairros atendidos
        </h1>
        <p className="mt-5 max-w-3xl text-[15px] text-white/60">
          Quem pesquisa "perto de mim" decide em minutos. Trabalhamos páginas e campanhas por bairro
          para capturar essa intenção antes do concorrente.
        </p>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BAIRROS.map((b) => (
            <a
              key={b.slug}
              href={`/bairro/${b.slug}`}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition hover:border-[#00FF88]/40"
            >
              <div className="text-[15px] font-semibold">{b.nome}</div>
              <div className="mt-1 text-[12.5px] text-white/65">
                {b.cidade} - {b.uf}
              </div>
            </a>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
