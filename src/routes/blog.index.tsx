import { createFileRoute, Link } from "@tanstack/react-router";
import { collectionPageSchema } from "@/data/schema";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { BASE_URL, POSTS, OG_IMAGE } from "@/data/site";

export const Route = createFileRoute("/blog/")({
  head: () => {
    const title = "Blog de SEO Local e Google Meu Negócio | MKT Digital";
    const description =
      "Guias práticos de SEO Local, Google Meu Negócio, Google Ads e conversão no WhatsApp para empresas locais brasileiras.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${BASE_URL}/blog` },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:image", content: OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: `${BASE_URL}/blog` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            collectionPageSchema({
              nome: title,
              description,
              url: `${BASE_URL}/blog`,
              quantidade: POSTS.length,
            }),
          ),
        },
      ],
    };
  },
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <SiteShell waContext="todo o Brasil">
      <section className="mx-auto max-w-6xl px-5 py-12">
        <Breadcrumbs items={[{ label: "Blog" }]} />
        <h1
          className="mt-6 text-3xl font-semibold md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Blog: posicionamento local na prática
        </h1>
        <p className="mt-5 max-w-3xl text-[15px] text-white/60">
          {POSTS.length} guias sobre Google Meu Negócio, SEO Local, Google Ads e conversão no
          WhatsApp — escritos a partir do que aplicamos em clientes reais.
        </p>
        <Link
          to="/blog/local"
          className="mt-8 block rounded-2xl border border-[#00FF88]/30 bg-gradient-to-br from-[#00FF88]/10 to-white/[0.02] p-5 transition hover:border-[#00FF88]/60"
        >
          <h2 className="text-[15.5px] font-semibold text-white/90">
            Guias por cidade: Google Meu Negócio, perfil suspenso e SEO local
          </h2>
          <p className="mt-2 text-[13px] leading-relaxed text-white/65">
            Três guias completos escritos para a realidade de cada município brasileiro, com o passo
            a passo aplicado na sua cidade. Ver os guias locais →
          </p>
        </Link>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {POSTS.map((p) => (
            <a
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition hover:border-[#00FF88]/40"
            >
              <h2 className="text-[15.5px] font-semibold">{p.title}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-white/65">{p.description}</p>
            </a>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
