import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { BASE_URL, BRAND, waLink, OG_IMAGE } from "@/data/site";

const URL = `${BASE_URL}/guias/como-conseguir-avaliacoes-google`;
const TITLE = "Como conseguir avaliações no Google";
const DESCRIPTION =
  "Guia prático para conseguir mais avaliações 5 estrelas no Google Meu Negócio: quando pedir, como pedir por WhatsApp e QR code, e como responder.";

const FAQ = [
  {
    q: "É permitido pedir avaliações aos clientes?",
    a: "Sim. As diretrizes do Google permitem pedir avaliações a clientes reais. O que não é permitido é oferecer desconto, brinde ou qualquer incentivo em troca da avaliação, comprar avaliações ou filtrar apenas clientes satisfeitos.",
  },
  {
    q: "Quantas avaliações eu preciso?",
    a: "Não existe número mágico. O que sustenta posição é constância: um fluxo regular de avaliações recentes com texto e menção ao serviço prestado vale mais do que um volume grande concentrado em um único mês.",
  },
  {
    q: "Posso apagar uma avaliação negativa?",
    a: "Você não apaga avaliações. É possível denunciar quando ela viola as políticas do Google (spam, conteúdo ofensivo, conflito de interesse). Em avaliações legítimas, a melhor resposta é pública, objetiva e resolutiva.",
  },
  {
    q: "Avaliações ajudam no ranqueamento local?",
    a: "O Google indica que avaliações fazem parte do critério de destaque, um dos três pilares da busca local, junto com relevância e proximidade. Elas também influenciam diretamente a taxa de clique no perfil.",
  },
];

const STEPS = [
  {
    t: "1. Crie o link direto de avaliação",
    d: "No seu perfil do Google Meu Negócio, use a opção 'Pedir avaliações' para gerar o link curto. Esse link abre a janela de avaliação com as estrelas já prontas — cada passo extra que você remove aumenta a taxa de conclusão.",
  },
  {
    t: "2. Peça no momento de maior satisfação",
    d: "O melhor momento é logo após a entrega do serviço, ainda com o resultado fresco: alta do procedimento, entrega do veículo, fim da consulta, conclusão da obra. Depois de 48 horas a chance de resposta cai bastante.",
  },
  {
    t: "3. Padronize o pedido no WhatsApp",
    d: "Uma mensagem curta, pessoal e com o link no final funciona melhor do que um texto longo. Cite o serviço realizado e o nome do cliente, e deixe claro que leva menos de um minuto.",
  },
  {
    t: "4. Use QR code no ponto físico",
    d: "Balcão, recepção, comanda, embalagem e assinatura de e-mail. O QR code captura o cliente que já está satisfeito e com o celular na mão.",
  },
  {
    t: "5. Responda 100% das avaliações",
    d: "Responder mostra ao Google que o perfil está ativo e mostra ao próximo cliente como você trata quem já comprou. Em avaliações positivas, cite o serviço; em negativas, reconheça, explique e ofereça solução fora do público.",
  },
  {
    t: "6. Transforme em rotina mensal",
    d: "Defina uma meta realista de pedidos por semana e acompanhe quantas avaliações entraram, a nota média e quantas mencionam o serviço principal. Sem rotina, o fluxo para em duas semanas.",
  },
];

const MODELOS = [
  {
    t: "Pós-atendimento (serviço)",
    d: "Olá, {nome}! Foi um prazer atender você hoje. Se ficou satisfeito com o serviço, você pode deixar sua avaliação no Google? Leva menos de 1 minuto e ajuda muito outras pessoas a nos encontrarem: {link}",
  },
  {
    t: "Cliente recorrente",
    d: "{nome}, obrigado por continuar com a gente! Sua opinião ajuda muito quem ainda não nos conhece. Se puder, deixe uma avaliação aqui: {link}",
  },
  {
    t: "Resposta a avaliação negativa",
    d: "{nome}, obrigado pelo retorno e desculpe pela experiência. Isso não é o nosso padrão. Já registramos o caso internamente — pode nos chamar no {telefone} para resolvermos diretamente com você.",
  },
];

export const Route = createFileRoute("/guias/como-conseguir-avaliacoes-google")({
  head: () => ({
    meta: [
      { title: `${TITLE} | MKT Digital` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "@id": `${URL}#article`,
              headline: TITLE,
              name: TITLE,
              description: DESCRIPTION,
              url: URL,
              inLanguage: "pt-BR",
              datePublished: "2026-02-10",
              dateModified: "2026-08-12",
              image: { "@type": "ImageObject", url: OG_IMAGE, width: 1200, height: 630 },
              mainEntityOfPage: { "@type": "WebPage", "@id": URL },
              author: { "@type": "Organization", name: BRAND, url: `${BASE_URL}/` },
              publisher: {
                "@type": "Organization",
                name: BRAND,
                url: `${BASE_URL}/`,
                logo: { "@type": "ImageObject", url: OG_IMAGE, width: 1200, height: 630 },
              },
            },
            {
              "@type": "FAQPage",
              "@id": `${URL}#faq`,
              url: URL,
              inLanguage: "pt-BR",
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },

          ],
        }),
      },
    ],
  }),
  component: GuiaAvaliacoes,
});

function GuiaAvaliacoes() {
  const wa = waLink("minha cidade", undefined, {
    secao: "guia_cta",
    tipo: "guia",
    pagina: "/guias/como-conseguir-avaliacoes-google",
    campanha: "conteudo",
  });
  return (
    <SiteShell waContext="minha cidade">
      <article className="mx-auto max-w-3xl px-5 pb-16 pt-10">
        <Breadcrumbs items={[{ label: "Início", to: "/" }, { label: "Guias" }, { label: TITLE }]} />
        <h1
          className="mt-6 text-3xl font-semibold leading-tight tracking-tight md:text-4xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Como conseguir mais avaliações 5 estrelas no Google Meu Negócio
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-white/60">
          Avaliações são a prova social mais visível de uma empresa local: aparecem no mapa, na
          busca e na decisão final do cliente. Este guia reúne o processo que aplicamos em empresas
          locais para gerar avaliações de forma constante e dentro das diretrizes do Google — sem
          incentivo, sem filtro e sem atalho.
        </p>

        <h2 className="mt-10 text-xl font-semibold md:text-2xl">O processo em 6 passos</h2>
        <div className="mt-5 space-y-3">
          {STEPS.map((s) => (
            <section key={s.t} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <h3 className="text-[15px] font-semibold text-white">{s.t}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{s.d}</p>
            </section>
          ))}
        </div>

        <h2 className="mt-12 text-xl font-semibold md:text-2xl">Modelos de mensagem</h2>
        <p className="mt-3 text-[14px] text-white/65">
          Substitua os campos entre chaves pelos dados do seu atendimento.
        </p>
        <div className="mt-5 space-y-3">
          {MODELOS.map((m) => (
            <section key={m.t} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <h3 className="text-[15px] font-semibold text-white">{m.t}</h3>
              <p className="mt-2 whitespace-pre-line text-[13.5px] leading-relaxed text-white/60">
                {m.d}
              </p>
            </section>
          ))}
        </div>

        <h2 className="mt-12 text-xl font-semibold md:text-2xl">O que evitar</h2>
        <ul className="mt-5 space-y-2 text-[14px] text-white/65">
          <li className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
            Oferecer desconto, sorteio ou brinde em troca de avaliação — é proibido pelas políticas
            do Google e pode gerar remoção das avaliações.
          </li>
          <li className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
            Comprar avaliações ou pedir para amigos e familiares que não foram clientes.
          </li>
          <li className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
            Perguntar antes se a pessoa vai avaliar bem para só então enviar o link.
          </li>
          <li className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
            Deixar avaliações negativas sem resposta — é o que o próximo cliente lê primeiro.
          </li>
        </ul>

        <h2 className="mt-12 text-xl font-semibold md:text-2xl">Perguntas frequentes</h2>
        <div className="mt-5 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <summary className="cursor-pointer text-[14px] font-medium text-white/85">
                {f.q}
              </summary>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-[#00FF88]/20 bg-[#00FF88]/[0.04] p-8 text-center">
          <h2 className="text-2xl font-semibold">Quer um fluxo de avaliações rodando sozinho?</h2>
          <p className="mx-auto mt-3 max-w-xl text-[14px] text-white/60">
            Analisamos gratuitamente seu perfil no Google e montamos o processo de pedido e resposta
            de avaliações junto com a otimização do perfil.
          </p>
          <a
            href={wa}
            target="_blank"
            rel="noopener"
            className="mt-6 inline-block rounded-full bg-[#00FF88] px-7 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
          >
            Falar no WhatsApp
          </a>
        </div>

        <nav className="mt-10 flex flex-wrap gap-2">
          <a
            href="/blog"
            className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[12.5px] text-white/60 transition hover:border-[#00FF88]/50 hover:text-white"
          >
            Todos os guias de SEO local
          </a>
          <a
            href="/nichos"
            className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[12.5px] text-white/60 transition hover:border-[#00FF88]/50 hover:text-white"
          >
            Ver meu segmento
          </a>
        </nav>
      </article>
    </SiteShell>
  );
}
