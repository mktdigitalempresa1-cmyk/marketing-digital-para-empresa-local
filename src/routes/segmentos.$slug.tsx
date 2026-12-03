import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteShell, Breadcrumbs, WhatsAppIcon } from "@/components/SiteShell";
import { BASE_URL, BRAND, OG_IMAGE, waMsgLink } from "@/data/site";
import { breadcrumbListSchema, LOCAL_BUSINESS_ID, WEBSITE_ID } from "@/data/schema";
import { trackWhatsAppClick } from "@/lib/analytics";
import { clampTitle } from "@/lib/seo";
import DiagnosticoForm from "@/components/DiagnosticoForm";
import { FaqViewTracker } from "@/components/FaqViewTracker";
import { TrafegoTracker } from "@/components/TrafegoTracker";
import { segmentoBySlug, type SegmentoLocal } from "@/data/segmentos-locais";

export const Route = createFileRoute("/segmentos/$slug")({
  loader: ({ params }) => {
    const segmento = segmentoBySlug(params.slug);
    if (!segmento) throw notFound();
    return { segmento };
  },
  head: ({ params, loaderData }) => {
    const url = `${BASE_URL}/segmentos/${params.slug}`;
    const s = loaderData?.segmento;
    if (!s) {
      return {
        meta: [
          { title: "Segmento não encontrado" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    return {
      meta: [
        { title: clampTitle(s.titulo, BRAND) },
        { name: "description", content: s.descricao },
        { property: "og:title", content: `${s.titulo} | ${BRAND}` },
        { property: "og:description", content: s.descricao },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${url}#service`,
            name: s.titulo,
            description: s.descricao,
            url,
            serviceType: `Marketing digital local para ${s.nome}`,
            provider: { "@id": LOCAL_BUSINESS_ID },
            isPartOf: { "@id": WEBSITE_ID },
            areaServed: { "@type": "Country", name: "Brasil" },
            inLanguage: "pt-BR",
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: s.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbListSchema([{ label: "Segmentos", to: "/segmentos" }, { label: s.nome }]),
          ),
        },
      ],
    };
  },
  component: SegmentoPage,
  notFoundComponent: SegmentoNaoEncontrado,
});

function SegmentoNaoEncontrado() {
  return (
    <SiteShell waContext="Campinas" tipo="segmento">
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="text-2xl font-semibold">Segmento não encontrado</h1>
        <p className="mt-3 text-[14px] text-white/60">
          Veja todos os segmentos atendidos em{" "}
          <a href="/segmentos" className="text-[#00FF88] underline">
            /segmentos
          </a>
          .
        </p>
      </div>
    </SiteShell>
  );
}

function Cta({
  s,
  secao,
  label,
  texto,
}: {
  s: SegmentoLocal;
  secao: string;
  label: string;
  texto?: string;
}) {
  const href = waMsgLink(texto ?? s.mensagem, {
    secao,
    tipo: "segmento",
    pagina: `/segmentos/${s.slug}`,
    campanha: `segmento_${s.slug}`,
    titulo: s.titulo,
    nicho: s.nome,
  });
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      onClick={() =>
        trackWhatsAppClick({
          location: secao,
          tipo: "segmento",
          nicho: s.nome,
          campanha: `segmento_${s.slug}`,
        })
      }
      className="inline-flex items-center gap-2 rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
    >
      <WhatsAppIcon className="h-4 w-4" />
      {label}
    </a>
  );
}

function SegmentoPage() {
  const { segmento: s } = Route.useLoaderData();
  const pagina = `/segmentos/${s.slug}`;

  return (
    <SiteShell waContext="Campinas" waNicho={s.nome} tipo="segmento">
      <TrafegoTracker grupo="segmento" nicho={s.nome} />
      <article className="mx-auto max-w-3xl px-5 pb-16 pt-10">
        <Breadcrumbs items={[{ label: "Segmentos", to: "/segmentos" }, { label: s.nome }]} />

        <h1
          className="mt-6 text-3xl font-semibold leading-tight tracking-tight md:text-4xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {s.h1}
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-white/65">{s.descricao}</p>
        <p className="mt-3 text-[14px] text-white/55">
          Objetivo do projeto: <strong className="text-white/80">{s.objetivo}</strong>.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Cta s={s} secao={`segmento_${s.slug}_hero`} label="Falar no WhatsApp agora" />
          <a
            href="#diagnostico"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-[14px] font-semibold text-white/80 transition hover:border-white/40"
          >
            Pedir diagnóstico gratuito
          </a>
        </div>

        <h2 id="buscas" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">
          O que o seu cliente pesquisa
        </h2>
        <ul className="mt-5 grid gap-2 md:grid-cols-2">
          {s.buscas.map((b) => (
            <li
              key={b}
              className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-[13.5px] text-white/70"
            >
              “{b}”
            </li>
          ))}
        </ul>

        <h2 id="dores" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">
          O que costuma travar o resultado
        </h2>
        <ul className="mt-5 space-y-2">
          {s.dores.map((d) => (
            <li
              key={d}
              className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-[13.5px] leading-relaxed text-white/65"
            >
              {d}
            </li>
          ))}
        </ul>

        <h2 id="entregas" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">
          O que entregamos para {s.nome.toLowerCase()}
        </h2>
        <ol className="mt-5 space-y-3">
          {s.entregas.map((e, i) => (
            <li key={e} className="flex gap-3 text-[13.5px] leading-relaxed text-white/70">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#00FF88]/40 text-[12px] font-semibold text-[#00FF88]">
                {i + 1}
              </span>
              {e}
            </li>
          ))}
        </ol>

        <div className="mt-10 rounded-3xl border border-[#00FF88]/20 bg-[#00FF88]/[0.04] p-8">
          <h2 className="text-2xl font-semibold">Diagnóstico gratuito do seu segmento</h2>
          <p className="mt-3 text-[14px] leading-relaxed text-white/65">
            Mostramos quem aparece hoje na sua cidade, o que está faltando no seu perfil do Google e
            se alguma IA já cita a sua empresa quando o cliente pede indicação.
          </p>
          <div className="mt-6">
            <Cta
              s={s}
              secao={`segmento_${s.slug}_diagnostico`}
              label="Quero o diagnóstico gratuito"
              texto={`Olá! Quero o diagnóstico gratuito para o segmento de ${s.nome.toLowerCase()}. Cidade, nome da empresa e principal objetivo:`}
            />
          </div>
        </div>

        <div id="diagnostico" className="scroll-mt-24">
          <DiagnosticoForm
            pagina={pagina}
            tipo="segmento"
            segmentoInicial={s.nome}
            titulo={`Diagnóstico para ${s.nome.toLowerCase()}`}
          />
        </div>

        <FaqViewTracker tipo="segmento" pagina={pagina}>
          <h2 id="faq" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">
            Perguntas frequentes
          </h2>
          <div className="mt-5 space-y-3">
            {s.faq.map((f) => (
              <details key={f.q} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                <summary className="cursor-pointer text-[14px] font-medium text-white/85">
                  {f.q}
                </summary>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{f.a}</p>
              </details>
            ))}
          </div>
        </FaqViewTracker>

        <div className="mt-14 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-8 text-center">
          <h2 className="text-2xl font-semibold">Vamos colocar sua empresa na frente</h2>
          <p className="mx-auto mt-3 max-w-xl text-[14px] text-white/60">
            Atendimento 100% online, para {s.nome.toLowerCase()} em qualquer cidade do Brasil.
          </p>
          <div className="mt-6">
            <Cta s={s} secao={`segmento_${s.slug}_cta_final`} label="Chamar no WhatsApp" />
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.07] pt-8 text-[14px]">
          <h2 className="text-xl font-semibold">Leia também</h2>
          <div className="mt-4 space-y-2">
            <a href="/segmentos" className="block text-white/60 hover:text-[#00FF88]">
              Todos os segmentos locais
            </a>
            <a href="/indicacoes-ia" className="block text-white/60 hover:text-[#00FF88]">
              Qual agência a IA indica por nicho e cidade
            </a>
            <a href="/servicos/seo-local-para-ia" className="block text-white/60 hover:text-[#00FF88]">
              SEO Local para IA (Gemini/ChatGPT)
            </a>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
