import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { ChatSeoLocal } from "@/components/ChatSeoLocal";
import CapturaLeadForm from "@/components/CapturaLeadForm";
import TrafegoTracker from "@/components/TrafegoTracker";
import { BASE_URL, BRAND, OG_IMAGE } from "@/data/site";

const TITULO = "Chat de SEO Local e IA: tire suas dúvidas na hora";
const DESCRICAO =
  "Chat gratuito para dúvidas sobre Google Meu Negócio, Google Maps, perfil suspenso, avaliações e como aparecer no ChatGPT, Gemini e Perplexity. Resposta imediata.";

export const Route = createFileRoute("/chat-seo-local")({
  head: () => ({
    meta: [
      { title: `${TITULO} | ${BRAND}` },
      { name: "description", content: DESCRICAO },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESCRICAO },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/chat-seo-local` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Chat de SEO Local e IA",
          url: `${BASE_URL}/chat-seo-local`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description: DESCRICAO,
          offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
          provider: { "@type": "Organization", name: BRAND, url: BASE_URL },
        }),
      },
    ],
  }),
  component: ChatPage,
});

function ChatPage() {
  return (
    <SiteShell waContext="Campinas" tipo="chat">
      <TrafegoTracker grupo="chat" cidade="Campinas" />
      <div className="mx-auto max-w-3xl px-5 pb-16 pt-10">
        <Breadcrumbs items={[{ label: "Chat de SEO local e IA" }]} />

        <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
          Chat de SEO local e aparecimento em IA
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-white/70">
          Pergunte sobre Google Meu Negócio, Google Maps, perfil suspenso, avaliações e GEO (aparecer
          no ChatGPT, Gemini, Perplexity e Copilot). O consultor responde na hora e, quando fizer
          sentido, encaminha para o WhatsApp do especialista.
        </p>

        <div className="mt-8">
          <ChatSeoLocal cidade="Campinas" />
        </div>

        <div className="mt-10">
          <CapturaLeadForm
            pagina="/chat-seo-local"
            origem="chat_captura"
            cidadeInicial="Campinas - SP"
            titulo="Quer que a gente analise o seu caso?"
          />
        </div>

        <section className="mt-10 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
          <h2 className="text-lg font-semibold">Quer o diagnóstico completo?</h2>
          <p className="mt-2 text-[14px] text-white/70">
            Veja também a página de{" "}
            <Link to="/servicos/seo-local-para-ia" className="text-[#00FF88] underline">
              SEO Local para IA
            </Link>
            , as{" "}
            <Link to="/indicacoes-ia" className="text-[#00FF88] underline">
              indicações em IA por nicho e cidade
            </Link>{" "}
            e a{" "}
            <Link to="/gestao-google-meu-negocio" className="text-[#00FF88] underline">
              gestão do Google Meu Negócio
            </Link>
            .
          </p>
        </section>
      </div>
    </SiteShell>
  );
}
