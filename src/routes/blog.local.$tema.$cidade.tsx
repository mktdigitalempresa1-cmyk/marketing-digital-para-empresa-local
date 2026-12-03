import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { SiteShell, Breadcrumbs, WhatsAppIcon } from "@/components/SiteShell";
import { BASE_URL, BRAND, OG_IMAGE, waMsgLink } from "@/data/site";
import { cidadeBySlug } from "@/data/cidades";
import { TEMAS_LOCAIS, temaLocalBySlug } from "@/data/blog-local";
import { breadcrumbListSchema, WEBSITE_ID, LOCAL_BUSINESS_ID } from "@/data/schema";
import { trackWhatsAppClick, trackFaqToggle } from "@/lib/analytics";
import { clampTitle } from "@/lib/seo";
import { FaqViewTracker } from "@/components/FaqViewTracker";
import { TrafegoTracker } from "@/components/TrafegoTracker";
import CapturaLeadForm from "@/components/CapturaLeadForm";

export const Route = createFileRoute("/blog/local/$tema/$cidade")({
  loader: ({ params }) => {
    const tema = temaLocalBySlug(params.tema);
    const cidade = cidadeBySlug(params.cidade);
    if (!tema || !cidade) throw notFound();
    return { tema: { slug: tema.slug, nome: tema.nome }, cidade, artigo: tema.artigo(cidade) };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Artigo não encontrado" }, { name: "robots", content: "noindex" }],
      };
    }
    const { artigo } = loaderData;
    const url = `${BASE_URL}/blog/local/${params.tema}/${params.cidade}`;

    return {
      meta: [
        { title: clampTitle(artigo.title, "MKT Digital") },
        { name: "description", content: artigo.description },
        { property: "og:title", content: artigo.title },
        { property: "og:description", content: artigo.description },
        { property: "og:type", content: "article" },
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
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${url}#article`,
            headline:
              artigo.title.length > 110 ? `${artigo.title.slice(0, 107)}...` : artigo.title,
            name: artigo.title,
            description: artigo.description,
            url,
            inLanguage: "pt-BR",
            articleSection: "SEO Local",
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            isPartOf: { "@id": WEBSITE_ID },
            about: { "@id": LOCAL_BUSINESS_ID },
            spatialCoverage: {
              "@type": "City",
              name: loaderData.cidade.nome,
              address: {
                "@type": "PostalAddress",
                addressLocality: loaderData.cidade.nome,
                addressRegion: loaderData.cidade.uf,
                addressCountry: "BR",
              },
            },
            image: { "@type": "ImageObject", url: OG_IMAGE, width: 1200, height: 630 },
            author: { "@type": "Organization", name: BRAND, url: `${BASE_URL}/` },
            publisher: {
              "@type": "Organization",
              "@id": `${BASE_URL}/#organization`,
              name: BRAND,
              url: `${BASE_URL}/`,
              logo: { "@type": "ImageObject", url: OG_IMAGE, width: 1200, height: 630 },
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbListSchema([
              { label: "Blog", to: "/blog" },
              { label: "Guias por cidade", to: "/blog/local" },
              { label: artigo.title },
            ]),
          ),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            url,
            inLanguage: "pt-BR",
            isPartOf: { "@id": WEBSITE_ID },
            mainEntity: artigo.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: ArtigoLocalPage,
});

function ArtigoLocalPage() {
  const { artigo, cidade, tema } = Route.useLoaderData();
  const [aberto, setAberto] = useState<number | null>(0);
  const pagina = `/blog/local/${tema.slug}/${cidade.slug}`;
  const cid = `${cidade.nome} - ${cidade.uf}`;

  const ctaHref = (secao: string, ancora?: string) =>
    waMsgLink(artigo.ctaMensagem, {
      secao,
      ancora,
      tipo: "blog_local",
      pagina,
      campanha: "conteudo_local",
      local: cid,
      titulo: artigo.title,
    });

  const outrosTemas = TEMAS_LOCAIS.filter((t) => t.slug !== tema.slug);

  return (
    <SiteShell waContext={cid} tipo="blog_local">
      <TrafegoTracker grupo="artigo_local" />
      <article className="mx-auto max-w-3xl px-5 py-12">
        <Breadcrumbs
          items={[
            { label: "Blog", to: "/blog" },
            { label: "Guias por cidade", to: "/blog/local" },
            { label: artigo.h1 },
          ]}
        />

        <h1
          className="mt-6 text-3xl font-semibold leading-tight md:text-4xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {artigo.h1}
        </h1>

        <p className="mt-6 text-[15.5px] leading-relaxed text-white/70">{artigo.intro}</p>

        <a
          href={ctaHref("artigo_local_cta_topo")}
          target="_blank"
          rel="noopener"
          onClick={() =>
            trackWhatsAppClick({
              location: "artigo_local_cta_topo",
              tipo: "blog_local",
              campanha: "conteudo_local",
              local: cid,
            })
          }
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {artigo.ctaLabel}
        </a>

        {artigo.secoes.map((s) => (
          <section key={s.titulo} className="mt-10">
            <h2 className="text-xl font-semibold md:text-2xl">{s.titulo}</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-white/65">
              {s.paragrafos.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {s.lista && (
              <ul className="mt-4 space-y-2 text-[14.5px] leading-relaxed text-white/70">
                {s.lista.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00FF88]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <div className="my-10 rounded-2xl border border-white/10 bg-gradient-to-br from-[#00FF88]/10 to-white/[0.02] p-6 text-center md:p-8">
          <p className="text-[15px] font-medium text-white/90">
            Quer saber exatamente o que está travando o seu perfil em {cid}?
          </p>
          <p className="mt-2 text-[14px] text-white/65">
            Envie o nome da empresa e a cidade no WhatsApp: a análise é gratuita e você recebe a
            lista de ajustes por ordem de prioridade.
          </p>
          <a
            href={ctaHref("artigo_local_cta_meio", "#checklist")}
            target="_blank"
            rel="noopener"
            onClick={() =>
              trackWhatsAppClick({
                location: "artigo_local_cta_meio",
                tipo: "blog_local",
                campanha: "conteudo_local",
                local: cid,
              })
            }
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar com um especialista agora
          </a>
        </div>

        <div className="mt-10">
          <CapturaLeadForm
            key={pagina}
            pagina={pagina}
            origem="formulario_blog_local"
            cidadeInicial={cid}
            titulo={`Quero receber clientes em ${cid}`}
          />
        </div>

        <FaqViewTracker tipo="blog_local" pagina={pagina}>
          <section className="mt-12 border-t border-white/[0.07] pt-8" id="faq-artigo">
            <h2 className="text-xl font-semibold md:text-2xl">
              Perguntas frequentes em {cid}
            </h2>
            <div className="mt-5 space-y-3">
              {artigo.faqs.map((f, i) => {
                const open = aberto === i;
                return (
                  <div key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.02]">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => {
                        setAberto(open ? null : i);
                        trackFaqToggle({ question: f.q, open: !open, tipo: "blog_local" });
                      }}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[14.5px] font-medium text-white/90"
                    >
                      {f.q}
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#00FF88] transition-transform ${open ? "rotate-180" : ""}`}
                      />
                    </button>
                    {open && (
                      <p className="px-5 pb-5 text-[14px] leading-relaxed text-white/65">{f.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </FaqViewTracker>

        <section className="mt-12 border-t border-white/[0.07] pt-8">
          <h2 className="text-xl font-semibold">Continue em {cid}</h2>
          <div className="mt-4 space-y-2 text-[14px]">
            <Link
              to={artigo.servico.to}
              className="block text-[#00FF88] hover:underline"
            >
              {artigo.servico.label} →
            </Link>
            {outrosTemas.map((t) => (
              <Link
                key={t.slug}
                to="/blog/local/$tema/$cidade"
                params={{ tema: t.slug, cidade: cidade.slug }}
                className="block text-white/65 hover:text-[#00FF88]"
              >
                {t.nome} em {cid}
              </Link>
            ))}
            <Link
              to="/cidade/$slug"
              params={{ slug: cidade.slug }}
              className="block text-white/65 hover:text-[#00FF88]"
            >
              Marketing digital em {cid}
            </Link>
            <Link to="/nichos" className="block text-white/65 hover:text-[#00FF88]">
              Ver estratégias por nicho e especialidade
            </Link>
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
