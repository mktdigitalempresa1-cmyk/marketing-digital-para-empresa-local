import { createFileRoute } from "@tanstack/react-router";
import { collectionPageSchema } from "@/data/schema";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { BASE_URL, NICHOS, OG_IMAGE } from "@/data/site";

export const Route = createFileRoute("/nichos")({
  head: () => {
    const title = "Marketing Local por Nicho e Profissão | 40 Segmentos";
    const description =
      "Estratégia de Google Meu Negócio, SEO Local e Google Ads por segmento: dentistas, advogados, clínicas, oficinas, restaurantes, prestadores de serviço e mais.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${BASE_URL}/nichos` },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:image", content: OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: `${BASE_URL}/nichos` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            collectionPageSchema({
              nome: title,
              description,
              url: `${BASE_URL}/nichos`,
              quantidade: NICHOS.length,
            }),
          ),
        },
      ],
    };
  },
  component: NichosPage,
});

const GRUPOS: [string, typeof NICHOS][] = (() => {
  const mapa = new Map<string, typeof NICHOS>();
  for (const n of NICHOS) {
    const grupo = n.grupo ?? "Comércio, serviços e profissionais liberais";
    const atual = mapa.get(grupo) ?? [];
    atual.push(n);
    mapa.set(grupo, atual);
  }
  return [...mapa.entries()];
})();

function NichosPage() {
  return (
    <SiteShell waContext="todo o Brasil">
      <section className="mx-auto max-w-6xl px-5 py-12">
        <Breadcrumbs items={[{ label: "Nichos" }]} />
        <h1
          className="mt-6 text-3xl font-semibold md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Nichos e profissões que atendemos
        </h1>
        <p className="mt-5 max-w-3xl text-[15px] text-white/60">
          Cada segmento tem uma jornada de busca diferente. Escolha o seu e veja a estratégia que
          usamos para gerar ligações, mensagens no WhatsApp e orçamentos.
        </p>
        <a
          href="/marketing-para-industrias"
          className="mt-6 inline-block rounded-full border border-[#00FF88]/40 px-5 py-2.5 text-[13.5px] font-medium text-[#00FF88] transition hover:bg-[#00FF88]/10"
        >
          Indústrias e empresas de grande porte: captação B2B →
        </a>
        {GRUPOS.map(([grupo, itens]) => (
          <div key={grupo} className="mt-12">
            <h2 className="text-xl font-semibold text-[#00FF88] md:text-2xl">{grupo}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {itens.map((n) => (
                <a
                  key={n.slug}
                  href={`/nicho/${n.slug}`}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition hover:border-[#00FF88]/40"
                >
                  <div className="text-[15px] font-semibold">{n.plural}</div>
                  <div className="mt-1 text-[12.5px] text-white/65">Foco em {n.dor}</div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </section>
    </SiteShell>
  );
}
