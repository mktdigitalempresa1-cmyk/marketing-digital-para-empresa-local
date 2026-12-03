import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { BASE_URL, BRAND, OG_IMAGE, waMsgLink } from "@/data/site";
import {
  breadcrumbListSchema,
  localBusinessPageSchema,
  LOCAL_BUSINESS_ID,
  MAPS_SHORT_URL,
  WEBSITE_ID,
} from "@/data/schema";
import { DEPOIMENTOS, PROVAS } from "@/data/depoimentos";
import { CASOS, CasosSection } from "@/components/CasosSection";
import DiagnosticoForm from "@/components/DiagnosticoForm";
import { FaqViewTracker } from "@/components/FaqViewTracker";
import { trackFaqToggle, trackWhatsAppClick } from "@/lib/analytics";
import { clampTitle } from "@/lib/seo";

const PAGINA = "/depoimentos";
const URL = `${BASE_URL}${PAGINA}`;
const TITLE = clampTitle("Depoimentos e casos de clientes no Google Maps");
const DESCRIPTION =
  "Depoimentos, casos e provas verificáveis de empresas locais que colocamos no Google Maps e na busca local: escopo executado, acesso aos painéis e origem de cada contato.";

const FAQS = [
  {
    q: "Por que vocês não publicam números de faturamento dos clientes?",
    a: "Porque não temos como provar publicamente o faturamento de terceiros. Publicamos o escopo executado e entregamos os acessos (Google Perfil da Empresa, Search Console e GA4) para você conferir cliques, ligações, rotas e posições dentro da sua própria conta.",
  },
  {
    q: "Consigo falar com um cliente atual antes de fechar?",
    a: "Sim. Na análise gratuita indicamos clientes do seu porte, ou de segmento parecido, que autorizaram servir de referência — você fala direto com eles antes de decidir.",
  },
  {
    q: "Como vocês comprovam o resultado mês a mês?",
    a: "Com relatório mensal montado a partir dos dados do Google: impressões, cliques, CTR e posição média no Search Console, além de ligações, rotas e mensagens registradas no perfil e dos cliques de WhatsApp rastreados com UTM no GA4.",
  },
  {
    q: "Onde vejo as avaliações públicas de vocês?",
    a: "No nosso próprio perfil no Google, com endereço em Campinas/SP e avaliações abertas. O link do perfil está nesta página e no rodapé do site.",
  },
  {
    q: "Vocês atendem empresas de outras cidades?",
    a: "Sim, o atendimento é 100% online para todo o Brasil, com sede em Campinas/SP. Temos páginas locais para as 5.571 cidades brasileiras e o trabalho é o mesmo em qualquer região.",
  },
];

const wa = (secao: string, mensagem: string, ancora?: string) =>
  waMsgLink(mensagem, {
    secao,
    ancora,
    tipo: "prova-social",
    pagina: PAGINA,
    campanha: "depoimentos",
    titulo: TITLE,
  });

const notas = DEPOIMENTOS.filter((d) => typeof d.nota === "number");

export const Route = createFileRoute("/depoimentos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "depoimentos agência de marketing local, casos de sucesso google meu negócio, avaliações mkt digital para empresa local, prova social seo local, agência de marketing em campinas",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          localBusinessPageSchema({
            nome: `${BRAND} — depoimentos e casos de clientes`,
            description: DESCRIPTION,
            url: URL,
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbListSchema([{ label: "Depoimentos", to: PAGINA }])),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${URL}#faq`,
          isPartOf: { "@id": WEBSITE_ID },
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      // Marcação Review/AggregateRating só é emitida quando existem depoimentos
      // reais e autorizados em src/data/depoimentos.ts.
      ...(DEPOIMENTOS.length > 0
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": ["LocalBusiness", "ProfessionalService"],
                "@id": LOCAL_BUSINESS_ID,
                name: BRAND,
                url: `${BASE_URL}/`,
                ...(notas.length > 0
                  ? {
                      aggregateRating: {
                        "@type": "AggregateRating",
                        ratingValue: (
                          notas.reduce((s, d) => s + (d.nota ?? 0), 0) / notas.length
                        ).toFixed(1),
                        reviewCount: notas.length,
                        bestRating: 5,
                        worstRating: 1,
                      },
                    }
                  : {}),
                review: DEPOIMENTOS.map((d) => ({
                  "@type": "Review",
                  author: { "@type": "Person", name: d.autor },
                  reviewBody: d.texto,
                  ...(d.data ? { datePublished: d.data } : {}),
                  ...(d.nota
                    ? {
                        reviewRating: {
                          "@type": "Rating",
                          ratingValue: d.nota,
                          bestRating: 5,
                          worstRating: 1,
                        },
                      }
                    : {}),
                })),
              }),
            },
          ]
        : []),
    ],
  }),
  component: DepoimentosPage,
});

function DepoimentosPage() {
  const waTopo = wa(
    "hero",
    "Olá! Vi a página de depoimentos e casos e quero a análise gratuita do meu perfil no Google. Empresa e cidade:",
    "#hero",
  );

  return (
    <SiteShell waContext="depoimentos e casos" tipo="prova-social">
      <main className="mx-auto max-w-6xl px-5 py-10">
        <Breadcrumbs items={[{ label: "Depoimentos e casos" }]} />

        <section id="hero" className="mt-4">
          <h1 className="text-2xl font-semibold leading-tight md:text-4xl">
            Depoimentos e casos de clientes: prova antes da promessa
          </h1>
          <p className="mt-4 max-w-3xl text-[14.5px] leading-relaxed text-white/70">
            Reunimos aqui tudo o que você pode conferir sozinho antes de contratar: o escopo que
            executamos em cada tipo de empresa local, as provas verificáveis do nosso trabalho e as
            avaliações públicas no nosso perfil do Google. Nada de número inventado — os dados ficam
            na sua conta.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={waTopo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick({ location: "hero", tipo: "prova-social" })}

              className="rounded-full bg-[#00FF88] px-5 py-3 text-[14px] font-semibold text-[#06120C] transition-opacity hover:opacity-90"
            >
              Quero a análise gratuita do meu perfil
            </a>
            <a
              href={MAPS_SHORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-5 py-3 text-[14px] font-medium text-white/85 transition-colors hover:border-[#00FF88]/50 hover:text-[#00FF88]"
            >
              Ver nossas avaliações no Google
            </a>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="provas">
          <h2 id="provas" className="text-xl font-semibold md:text-2xl">
            Provas que você consegue checar
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PROVAS.map((p) => (
              <article
                key={p.t}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
              >
                <h3 className="text-[15px] font-semibold text-[#00FF88]">{p.t}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/65">{p.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="depoimentos">
          <h2 id="depoimentos" className="text-xl font-semibold md:text-2xl">
            Depoimentos de clientes
          </h2>
          {DEPOIMENTOS.length > 0 ? (
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {DEPOIMENTOS.map((d) => (
                <blockquote
                  key={`${d.autor}-${d.empresa}`}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
                >
                  {d.nota ? (
                    <p className="text-[13px] text-[#D4AF37]" aria-label={`Nota ${d.nota} de 5`}>
                      {"★".repeat(d.nota)}
                      <span className="text-white/25">{"★".repeat(5 - d.nota)}</span>
                    </p>
                  ) : null}
                  <p className="mt-2 text-[14px] leading-relaxed text-white/75">“{d.texto}”</p>
                  <footer className="mt-3 border-t border-white/[0.06] pt-3 text-[13px] text-white/55">
                    <cite className="not-italic font-medium text-white/80">{d.autor}</cite> —{" "}
                    {d.empresa}
                    {d.fonte ? (
                      <>
                        {" · "}
                        <a
                          href={d.fonte}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#00FF88] hover:underline"
                        >
                          ver no Google
                        </a>
                      </>
                    ) : null}
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <p className="text-[14px] leading-relaxed text-white/70">
                Publicamos apenas depoimentos reais, com autorização e link para a avaliação pública.
                Enquanto nossos clientes autorizam a publicação por escrito, as avaliações ficam
                abertas no nosso próprio perfil do Google — e na análise gratuita indicamos clientes
                do seu segmento para você falar direto com eles.
              </p>
              <a
                href={MAPS_SHORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-[13.5px] font-semibold text-[#00FF88] hover:underline"
              >
                Ler as avaliações no nosso perfil do Google →
              </a>
            </div>
          )}
        </section>

        <CasosSection tipo="prova-social" pagina={PAGINA} />

        <section className="mt-6" aria-labelledby="segmentos">
          <h2 id="segmentos" className="text-xl font-semibold md:text-2xl">
            Segmentos que já atendemos
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {CASOS.map((c) => (
              <li
                key={c.segmento}
                className="rounded-full border border-white/[0.09] bg-white/[0.02] px-3.5 py-1.5 text-[12.5px] text-white/70"
              >
                {c.segmento}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="faq">
          <h2 id="faq" className="text-xl font-semibold md:text-2xl">
            Perguntas frequentes sobre prova social e resultados
          </h2>
          <FaqViewTracker tipo="prova-social" pagina={PAGINA}>
            <div className="mt-5 space-y-3">
              {FAQS.map((f) => (
                <details
                  key={f.q}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
                  onToggle={(e) =>
                    trackFaqToggle({
                      question: f.q,
                      open: (e.currentTarget as HTMLDetailsElement).open,
                      tipo: "prova-social",
                    })
                  }
                >
                  <summary className="cursor-pointer text-[14.5px] font-medium text-white/85">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-white/65">{f.a}</p>
                </details>
              ))}
            </div>
          </FaqViewTracker>

        </section>

        <section className="mt-12" aria-labelledby="form">
          <h2 id="form" className="text-xl font-semibold md:text-2xl">
            Quero um diagnóstico do meu perfil no Google
          </h2>
          <div className="mt-5">
            <DiagnosticoForm pagina={PAGINA} tipo="prova-social" />
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
