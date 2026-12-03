import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import CapturaLeadForm from "@/components/CapturaLeadForm";
import TrafegoTracker from "@/components/TrafegoTracker";
import { BASE_URL, BRAND, OG_IMAGE } from "@/data/site";

const PATH = "/quero-clientes";
const TITULO = "Quero Clientes no Google Maps | Análise Gratuita do Perfil";
const DESCRICAO =
  "Envie nome, cidade, nicho, link do perfil no Google e WhatsApp e receba uma análise gratuita do que falta para sua empresa aparecer no Google Maps e nas respostas de IA.";

const BENEFICIOS = [
  {
    titulo: "Análise do seu perfil no Google",
    texto:
      "Conferimos categoria, fotos, avaliações, horários, serviços e o que derruba seu perfil nas buscas por perto.",
  },
  {
    titulo: "Diagnóstico do seu nicho na sua cidade",
    texto:
      "Mostramos quem está no topo do Maps hoje na sua região e a distância real entre você e os três primeiros.",
  },
  {
    titulo: "Presença nas respostas de IA",
    texto:
      "Avaliamos se ChatGPT, Gemini e Perplexity conseguem indicar sua empresa quando alguém pede uma recomendação.",
  },
];

const PASSOS = [
  "Você envia nome, WhatsApp, cidade, nicho e o link do perfil no Google.",
  "Analisamos o perfil, as buscas do seu nicho e as respostas das IAs na sua cidade.",
  "Respondemos no seu WhatsApp com o plano dos próximos 30 dias.",
];

export const Route = createFileRoute("/quero-clientes")({
  head: () => ({
    meta: [
      { title: `${TITULO} | ${BRAND}` },
      { name: "description", content: DESCRICAO },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESCRICAO },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BASE_URL}${PATH}` },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}${PATH}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: TITULO,
          url: `${BASE_URL}${PATH}`,
          description: DESCRICAO,
          isPartOf: { "@type": "WebSite", name: BRAND, url: BASE_URL },
          publisher: { "@type": "Organization", name: BRAND, url: BASE_URL },
        }),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <SiteShell waContext="Campinas" tipo="captura">
      <TrafegoTracker grupo="captura" cidade="Campinas" />
      <div className="mx-auto max-w-4xl px-5 pb-16 pt-10">
        <Breadcrumbs items={[{ label: "Quero clientes" }]} />

        <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
          Quero clientes chegando pelo Google na minha cidade
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-white/70">
          Preencha o formulário com seu nome, cidade, nicho, o link do perfil da sua empresa no
          Google e o seu WhatsApp. Em seguida devolvemos uma análise gratuita mostrando por que os
          clientes estão ligando para o concorrente e não para você.
        </p>

        <div className="mt-8">
          <CapturaLeadForm pagina={PATH} origem="landing_captura" />
        </div>

        <section className="mt-12">
          <h2 className="text-xl font-semibold md:text-2xl">O que você recebe</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {BENEFICIOS.map((b) => (
              <div
                key={b.titulo}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
              >
                <h3 className="text-[15px] font-semibold text-white/90">{b.titulo}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/65">{b.texto}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-semibold md:text-2xl">Como funciona</h2>
          <ol className="mt-5 space-y-3">
            {PASSOS.map((passo, i) => (
              <li
                key={passo}
                className="flex gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 text-[14px] text-white/75"
              >
                <span className="font-semibold text-[#00FF88]">{i + 1}.</span>
                {passo}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
          <h2 className="text-lg font-semibold">Prefere tirar dúvidas antes?</h2>
          <p className="mt-2 text-[14px] text-white/70">
            Use o{" "}
            <Link to="/chat-seo-local" className="text-[#00FF88] underline">
              chat de SEO local e IA
            </Link>{" "}
            ou veja a{" "}
            <Link to="/gestao-google-meu-negocio" className="text-[#00FF88] underline">
              gestão do Google Meu Negócio
            </Link>{" "}
            e as{" "}
            <Link to="/indicacoes-ia" className="text-[#00FF88] underline">
              indicações em IA por nicho e cidade
            </Link>
            .
          </p>
        </section>
      </div>
    </SiteShell>
  );
}
