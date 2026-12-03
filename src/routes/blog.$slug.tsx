import { useState } from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { SiteShell, Breadcrumbs, WhatsAppIcon } from "@/components/SiteShell";
import {
  BASE_URL,
  BRAND,
  POSTS,
  postBySlug,
  waLink,
  waMsgLink,
  type Post,
  OG_IMAGE,
} from "@/data/site";
import { breadcrumbListSchema, WEBSITE_ID, LOCAL_BUSINESS_ID } from "@/data/schema";
import { trackWhatsAppClick, trackFaqToggle } from "@/lib/analytics";
import { clampTitle } from "@/lib/seo";
import ServicoIaLinkBox from "@/components/ServicoIaLinkBox";
import { FaqViewTracker } from "@/components/FaqViewTracker";
import { TrafegoTracker } from "@/components/TrafegoTracker";
import CapturaLeadForm from "@/components/CapturaLeadForm";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = postBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Artigo não encontrado" }, { name: "robots", content: "noindex" }] };
    }
    const { title, description, faqs, datePublished, dateModified } = loaderData.post;
    const url = `${BASE_URL}/blog/${params.slug}`;

    const scripts = [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${url}#article`,
          headline: title.length > 110 ? `${title.slice(0, 107)}...` : title,
          name: title,
          description,
          url,
          datePublished,
          dateModified,
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          isPartOf: { "@id": WEBSITE_ID },
          image: {
            "@type": "ImageObject",
            url: OG_IMAGE,
            width: 1200,
            height: 630,
          },
          inLanguage: "pt-BR",
          articleSection: "SEO Local",
          about: { "@id": LOCAL_BUSINESS_ID },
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
          breadcrumbListSchema([{ label: "Blog", to: "/blog" }, { label: title }]),
        ),
      },
    ];

    if (faqs?.length) {
      scripts.push({
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          url,
          inLanguage: "pt-BR",
          isPartOf: { "@id": WEBSITE_ID },
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      });
    }


    return {
      meta: [
        { title: clampTitle(title, "MKT Digital") },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:image", content: OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts,
    };
  },
  component: BlogPostPage,
});

function ArtigoFaq({ post }: { post: Post }) {
  const [aberto, setAberto] = useState<number | null>(0);
  if (!post.faqs?.length) return null;

  return (
    <section className="mt-12 border-t border-white/[0.07] pt-8" id="faq-artigo">
      <h2 className="text-xl font-semibold md:text-2xl">Perguntas frequentes</h2>
      <div className="mt-5 space-y-3">
        {post.faqs.map((f, i) => {
          const open = aberto === i;
          return (
            <div key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.02]">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => {
                  setAberto(open ? null : i);
                  trackFaqToggle({ question: f.q, open: !open, tipo: "blog" });
                }}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[14.5px] font-medium text-white/90"
              >
                {f.q}
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#00FF88] transition-transform ${open ? "rotate-180" : ""}`}
                />
              </button>
              {open && (
                <p className="px-5 pb-5 text-[14px] leading-relaxed text-white/60">{f.a}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function CtaChecklistMofuBofu({ post, pagina }: { post: Post; pagina: string }) {
  const href = post.cta
    ? waMsgLink(post.cta.mensagem, { secao: "checklist_mofu_bofu", ancora: "#checklist", tipo: "blog", pagina, campanha: "conteudo", titulo: post.title })
    : waMsgLink(
        `Olá! Li o artigo "${post.title}" e quero pedir minha análise gratuita agora.`,
        { secao: "checklist_mofu_bofu", ancora: "#checklist", tipo: "blog", pagina, campanha: "conteudo", titulo: post.title },
      );

  return (
    <div className="my-8 rounded-2xl border border-white/10 bg-gradient-to-br from-[#00FF88]/10 to-white/[0.02] p-6 text-center md:p-8">
      <p className="text-[15px] font-medium text-white/90">
        Quer saber se o seu perfil e site já têm o que a IA precisa para te recomendar?
      </p>
      <p className="mt-2 text-[14px] text-white/60">
        Envie o nome da empresa e cidade: a análise é gratuita e mostra exatamente o que ajustar no seu checklist MOFU/BOFU.
      </p>
      <a
        href={href}
        target="_blank"
        rel="noopener"
        onClick={() =>
          trackWhatsAppClick({ location: "checklist_mofu_bofu", tipo: "blog", campanha: "conteudo" })
        }
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Quero minha análise gratuita agora
      </a>
    </div>
  );
}

function BlogPostPage() {
  const { post } = Route.useLoaderData() as { post: Post };
  const relacionados = POSTS.filter((p) => p.slug !== post.slug).slice(0, 8);
  const pagina = `/blog/${post.slug}`;

  const ctaTop = post.cta
    ? waMsgLink(post.cta.mensagem, { secao: "artigo_cta", tipo: "blog", pagina, campanha: "conteudo", titulo: post.title })
    : waLink("todo o Brasil", undefined, { secao: "artigo_cta", tipo: "blog", pagina, campanha: "conteudo", titulo: post.title });

  const ctaFaq = post.cta
    ? waMsgLink(post.cta.mensagem, { secao: "artigo_faq_cta", ancora: "#faq", tipo: "blog", pagina, campanha: "conteudo", titulo: post.title })
    : waMsgLink(
        `Olá! Acabei de ler o artigo "${post.title}" e quero minha análise gratuita de SEO local.`,
        { secao: "artigo_faq_cta", ancora: "#faq", tipo: "blog", pagina, campanha: "conteudo", titulo: post.title },
      );

  return (
    <SiteShell waContext="todo o Brasil">
      <TrafegoTracker grupo="artigo" />
      <article className="mx-auto max-w-3xl px-5 py-12">
        <Breadcrumbs items={[{ label: "Blog", to: "/blog" }, { label: post.title }]} />
        <h1
          className="mt-6 text-3xl font-semibold leading-tight md:text-4xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {post.title}
        </h1>
        <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-white/65">
          {post.body.map((paragraph: string, i: number) => {
            if (paragraph === "[CTA:checklist-mofu-bofu]") {
              return <CtaChecklistMofuBofu key={i} post={post} pagina={pagina} />;
            }
            return <p key={i}>{paragraph}</p>;
          })}
        </div>
        <a
          href={ctaTop}
          target="_blank"
          rel="noopener"
          onClick={() =>
            trackWhatsAppClick({ location: "artigo_cta", tipo: "blog", campanha: "conteudo" })
          }
          className="mt-8 inline-block rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
        >
          {post.cta?.label ?? "Quero minha análise gratuita"}
        </a>

        <div className="mt-10">
          <CapturaLeadForm key={pagina} pagina={pagina} origem="formulario_blog" />
        </div>

        <ServicoIaLinkBox post={post} />

        <FaqViewTracker tipo="blog" pagina={pagina}>
          <ArtigoFaq post={post} />
        </FaqViewTracker>

        {post.faqs?.length ? (
          <a
            href={ctaFaq}
            target="_blank"
            rel="noopener"
            onClick={() =>
              trackWhatsAppClick({ location: "artigo_faq_cta", tipo: "blog", campanha: "conteudo" })
            }
            className="mt-6 inline-block rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
          >
            {post.cta?.label ?? "Falar com um especialista no WhatsApp"}
          </a>
        ) : null}

        <div className="mt-12 border-t border-white/[0.07] pt-8">
          <h2 className="text-xl font-semibold">Continue lendo</h2>
          <div className="mt-4 space-y-2 text-[14px]">
            {relacionados.map((p) => (
              <a key={p.slug} href={`/blog/${p.slug}`} className="block text-white/60 hover:text-[#00FF88]">
                {p.title}
              </a>
            ))}
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
