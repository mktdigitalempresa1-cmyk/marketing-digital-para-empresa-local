import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { BASE_URL, OG_IMAGE } from "@/data/site";
import { CIDADES } from "@/data/cidades";
import { TEMAS_LOCAIS } from "@/data/blog-local";
import { collectionPageSchema } from "@/data/schema";
import { clampTitle } from "@/lib/seo";

const DESTAQUES = [
  "campinas-sp",
  "sumare-sp",
  "hortolandia-sp",
  "americana-sp",
  "indaiatuba-sp",
  "valinhos-sp",
  "vinhedo-sp",
  "paulinia-sp",
  "santa-barbara-doeste-sp",
  "monte-mor-sp",
  "nova-odessa-sp",
  "sao-paulo-sp",
  "rio-de-janeiro-rj",
  "belo-horizonte-mg",
  "curitiba-pr",
  "porto-alegre-rs",
  "salvador-ba",
  "fortaleza-ce",
  "recife-pe",
  "brasilia-df",
  "goiania-go",
  "manaus-am",
  "belem-pa",
  "florianopolis-sc",
];

export const Route = createFileRoute("/blog/local/")({
  head: () => {
    const title = clampTitle("Guias de Google Meu Negócio e SEO local por cidade", "Blog");
    const description =
      "Artigos por cidade sobre gestão de Google Meu Negócio, recuperação de perfil suspenso e SEO local para aparecer no Google e nas respostas de IA.";
    const url = `${BASE_URL}/blog/local`;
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
            collectionPageSchema({
              nome: title,
              description,
              url,
              quantidade: TEMAS_LOCAIS.length * CIDADES.length,
            }),
          ),
        },
      ],
    };
  },
  component: BlogLocalIndex,
});

function BlogLocalIndex() {
  const destaques = DESTAQUES.map((slug) => CIDADES.find((c) => c.slug === slug)).filter(
    (c): c is NonNullable<typeof c> => Boolean(c),
  );

  return (
    <SiteShell waContext="todo o Brasil" tipo="blog_local">
      <section className="mx-auto max-w-6xl px-5 py-12">
        <Breadcrumbs items={[{ label: "Blog", to: "/blog" }, { label: "Guias por cidade" }]} />
        <h1
          className="mt-6 text-3xl font-semibold md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Guias por cidade: Google Meu Negócio e SEO local
        </h1>
        <p className="mt-5 max-w-3xl text-[15px] text-white/65">
          Três guias completos escritos para a realidade de cada município brasileiro: a rotina de
          gestão do perfil, o passo a passo para recuperar um perfil suspenso e o plano de SEO local
          para aparecer no Google e ser citado por ChatGPT e Gemini.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {TEMAS_LOCAIS.map((t) => (
            <div
              key={t.slug}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
            >
              <h2 className="text-[15.5px] font-semibold">{t.nome}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-white/65">{t.resumo}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-xl font-semibold md:text-2xl">Cidades em destaque</h2>
        <p className="mt-2 text-[14px] text-white/60">
          Os guias existem para todos os {CIDADES.length.toLocaleString("pt-BR")} municípios do
          Brasil. Abaixo, as cidades onde atendemos com mais frequência.
        </p>

        <div className="mt-6 space-y-6">
          {destaques.map((c) => (
            <div key={c.slug} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <h3 className="text-[15px] font-semibold text-white/90">
                {c.nome} - {c.uf}
              </h3>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px]">
                {TEMAS_LOCAIS.map((t) => (
                  <Link
                    key={t.slug}
                    to="/blog/local/$tema/$cidade"
                    params={{ tema: t.slug, cidade: c.slug }}
                    className="text-white/65 hover:text-[#00FF88]"
                  >
                    {t.nome} →
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-[13.5px] text-white/55">
          Não encontrou sua cidade?{" "}
          <Link to="/cidades" className="text-[#00FF88] hover:underline">
            Veja a lista completa de cidades
          </Link>{" "}
          — cada uma tem os três guias publicados.
        </p>
      </section>
    </SiteShell>
  );
}
