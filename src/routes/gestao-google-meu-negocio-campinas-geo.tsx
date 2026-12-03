import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, Breadcrumbs, WhatsAppIcon } from "@/components/SiteShell";
import { BASE_URL, BRAND, OG_IMAGE, waMsgLink } from "@/data/site";
import { PROVAS } from "@/data/depoimentos";
import {
  breadcrumbListSchema,
  LOCAL_BUSINESS_ID,
  WEBSITE_ID,
  TELEFONE,
} from "@/data/schema";
import { trackWhatsAppClick } from "@/lib/analytics";
import { clampTitle } from "@/lib/seo";
import DiagnosticoForm from "@/components/DiagnosticoForm";
import { FaqViewTracker } from "@/components/FaqViewTracker";
import { TrafegoTracker } from "@/components/TrafegoTracker";

const PAGINA = "/gestao-google-meu-negocio-campinas-geo";
const URL = `${BASE_URL}${PAGINA}`;
const TITLE = "Gestão Google Meu Negócio + GEO em Campinas";
const DESCRIPTION =
  "Gestão de Google Meu Negócio + GEO 2026 em Campinas: Top 3 no Google Maps e citação por ChatGPT e IA do Google. R$ 697/mês, sem fidelidade, com blindagem antissuspensão.";
const PRECO = "697";

const MSG =
  "Olá! Quero a análise gratuita da Gestão de Google Meu Negócio + GEO (R$ 697/mês) para minha empresa. Nome da empresa e cidade:";

const wa = (secao: string, ancora?: string) =>
  waMsgLink(MSG, {
    secao,
    ancora,
    tipo: "servico",
    pagina: PAGINA,
    campanha: "gestao_geo_697",
    titulo: TITLE,
  });

const DORES = [
  "Seu perfil aparece na segunda página quando alguém busca o seu serviço “perto de mim” no seu bairro.",
  "Seu perfil já foi suspenso, ou está em risco por nome com palavra-chave e cidade.",
  "A nota caiu porque avaliações ficam meses sem resposta.",
  "Você paga clique no Google Ads, mas o contato não chega no WhatsApp.",
  "Quando alguém pergunta ao ChatGPT pelo melhor serviço na sua cidade, aparece o concorrente.",
  "O perfil tem muitas visualizações e pouquíssimas ligações — sinal clássico de perfil desalinhado com a busca.",
];

const PILARES = [
  {
    t: "Pilar 1 — Posicionamento no Top 3 do Google Maps",
    d: "Categoria principal e secundárias revisadas, descrição de até 750 caracteres com serviço, cidade e bairros (Cambuí, Taquaral, Barão Geraldo, Centro e região), serviços e produtos cadastrados um a um com faixa de preço e fotos recentes do atendimento real.",
  },
  {
    t: "Pilar 2 — Blindagem antissuspensão 2026",
    d: "Auditoria das três causas que derrubam perfil: nome com palavra-chave, endereço não elegível ou duplicado e categoria incompatível. Corrigimos antes que uma denúncia de concorrente encontre a brecha. Se o perfil for suspenso durante o contrato, conduzimos o recurso sem custo extra.",
  },
  {
    t: "Pilar 3 — Gestão de avaliações que sustenta a nota",
    d: "Fluxo de pedido de avaliação com link direto ao fim de cada atendimento e resposta a 100% das avaliações em até 72 horas, sempre citando serviço e bairro atendido. Reputação viva pesa na posição do mapa e na decisão de quem liga.",
  },
  {
    t: "Pilar 4 — GEO 2026: ser citado pelo ChatGPT e pela IA do Google",
    d: "Auditoria de citação em ChatGPT, Gemini e Perplexity, conteúdo de decisão (preço, prazo, escopo, FAQ) que os modelos conseguem extrair, dados estruturados LocalBusiness/Service/FAQPage, llms.txt e liberação dos crawlers de IA. Reconsulta mensal para acompanhar quem está sendo citado.",
  },
];

const INCLUI = [
  "Otimização completa do Perfil da Empresa no Google (nome, categorias, descrição, horários)",
  "8 publicações por mês otimizadas por bairro",
  "Envio e organização de fotos geolocalizadas do atendimento",
  "Resposta a 100% das avaliações com contexto de serviço e bairro",
  "Cadastro de até 10 serviços com descrição e faixa de preço",
  "Auditoria antissuspensão e recurso incluso durante o contrato",
  "2 artigos por mês no seu blog escritos para citação por IA",
  "Dados estruturados, llms.txt e ajuste técnico do site para AI Overviews",
  "Relatório mensal com ligações, rotas, mensagens e cliques no site",
  "Rastreamento de clique no WhatsApp como conversão no GA4",
];

const FAQ = [
  {
    q: "Preciso ter endereço físico em Campinas para contratar?",
    a: "Não. Atendemos também quem vai até o cliente: configuramos o perfil como prestador com área de atendimento e endereço oculto, definindo as cidades e bairros cobertos. Essa é a configuração correta e a que evita suspensão.",
  },
  {
    q: "Em quanto tempo vejo resultado?",
    a: "Ganho de visualizações e cliques para ligar costuma aparecer nos primeiros 15 a 30 dias após as correções. Disputa pelas três primeiras posições no Maps se consolida entre 30 e 90 dias. Citação em respostas de IA costuma levar de 45 a 120 dias, porque depende do ciclo de atualização de cada modelo.",
  },
  {
    q: "O que exatamente custa R$ 697 por mês?",
    a: "O pacote mensal completo descrito nesta página: gestão do perfil, publicações, fotos, gestão de avaliações, blindagem antissuspensão com recurso incluso, dois artigos de GEO por mês, ajuste técnico do site e relatório mensal. Contrato mensal, sem fidelidade.",
  },
  {
    q: "Meu perfil está suspenso agora. Vocês recuperam antes de começar?",
    a: "Sim. A recuperação entra no escopo do primeiro mês: auditoria da causa, correção prévia, montagem do dossiê e condução do recurso. Fora do contrato, esse trabalho é cobrado separadamente, de R$ 497 a R$ 897.",
  },
  {
    q: "Vocês garantem primeiro lugar no Google Maps?",
    a: "Não. Nenhuma empresa séria garante posição em resultado orgânico ou em resposta de IA, porque a decisão é do algoritmo. O que garantimos é a execução completa do escopo, com relatório auditável na sua própria conta do Google, do Search Console e do GA4 — você acompanha a evolução sem depender de print nosso.",
  },
  {
    q: "Atendem só Campinas?",
    a: "A sede é em Campinas - SP e a especialidade é a região (Hortolândia, Sumaré, Valinhos, Vinhedo, Paulínia, Indaiatuba), mas o atendimento é 100% online para todo o Brasil.",
  },
  {
    q: "Fazem Google Ads também?",
    a: "Sim, como serviço complementar à gestão, com campanhas de busca focadas em ligação e WhatsApp. A verba de mídia é paga direto ao Google e definida com você.",
  },
];

export const Route = createFileRoute("/gestao-google-meu-negocio-campinas-geo")({
  head: () => ({
    meta: [
      { title: clampTitle("Gestão Google Meu Negócio + GEO Campinas", "R$ 697/mês") },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${TITLE} | ${BRAND}` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${URL}#service`,
          name: "Gestão de Google Meu Negócio + GEO 2026",
          serviceType: "Gestão de Perfil da Empresa no Google e otimização para IA (GEO)",
          description: DESCRIPTION,
          url: URL,
          inLanguage: "pt-BR",
          isPartOf: { "@id": WEBSITE_ID },
          provider: { "@id": LOCAL_BUSINESS_ID },
          areaServed: [
            { "@type": "City", name: "Campinas" },
            { "@type": "Country", name: "Brasil" },
          ],
          availableChannel: {
            "@type": "ServiceChannel",
            serviceUrl: URL,
            servicePhone: TELEFONE,
            availableLanguage: ["pt-BR"],
          },
          offers: {
            "@type": "Offer",
            url: URL,
            price: PRECO,
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            eligibleCustomerType: "https://schema.org/Business",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: PRECO,
              priceCurrency: "BRL",
              unitCode: "MON",
              billingIncrement: 1,
            },
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "O que está incluído",
            itemListElement: INCLUI.map((nome) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: nome },
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${URL}#faq`,
          url: URL,
          inLanguage: "pt-BR",
          isPartOf: { "@id": WEBSITE_ID },
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbListSchema([{ label: "Serviços", to: "/nichos" }, { label: TITLE }]),
        ),
      },
    ],
  }),
  component: GestaoGeoPage,
});

function Cta({ secao, label }: { secao: string; label: string }) {
  return (
    <a
      href={wa(secao)}
      target="_blank"
      rel="noopener"
      onClick={() =>
        trackWhatsAppClick({ location: secao, tipo: "servico", campanha: "gestao_geo_697" })
      }
      className="inline-flex items-center gap-2 rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
    >
      <WhatsAppIcon className="h-4 w-4" />
      {label}
    </a>
  );
}

/** Mensagem do script de fechamento: o visitante já chega decidido no chat. */
const MSG_FECHAMENTO = [
  `Olá! Vim da página da Gestão de Google Meu Negócio + GEO (R$ ${PRECO}/mês) e quero fechar.`,
  "",
  "Empresa:",
  "Cidade e bairro:",
  "Segmento:",
  "Link do perfil no Google (se tiver):",
  "",
  `Confirmo o plano mensal de R$ ${PRECO}, sem fidelidade, com blindagem antissuspensão e conteúdo de GEO inclusos. Pode me enviar o passo a passo do início e a forma de pagamento (Pix ou cartão)?`,
].join("\n");

const linkFechamento = (secao: string, ancora?: string) =>
  waMsgLink(MSG_FECHAMENTO, {
    secao,
    ancora,
    tipo: "servico",
    pagina: PAGINA,
    campanha: "gestao_geo_697_fechamento",
    titulo: TITLE,
  });

/** Botão de fechamento: abre o chat com o script pronto para contratar. */
function CtaFechamento({
  secao,
  label = `Fechar agora por R$ ${PRECO}/mês no WhatsApp`,
  className = "",
}: {
  secao: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={linkFechamento(secao)}
      target="_blank"
      rel="noopener"
      aria-label="Abrir o WhatsApp com a mensagem de fechamento do plano de R$ 697 por mês"
      onClick={() =>
        trackWhatsAppClick({
          location: secao,
          tipo: "servico",
          campanha: "gestao_geo_697_fechamento",
        })
      }
      className={`inline-flex items-center gap-2 rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03] ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4" />
      {label}
    </a>
  );
}

/** Botão flutuante de fechamento, visível em toda a rolagem da página. */
function FechamentoFlutuante() {
  return (
    <div className="fixed bottom-5 right-5 z-50">
      <a
        href={linkFechamento("geo697_flutuante")}
        target="_blank"
        rel="noopener"
        aria-label="Fechar o plano de R$ 697 por mês pelo WhatsApp"
        onClick={() =>
          trackWhatsAppClick({
            location: "geo697_flutuante",
            tipo: "servico",
            campanha: "gestao_geo_697_fechamento",
          })
        }
        className="inline-flex items-center gap-2 rounded-full bg-[#00FF88] px-5 py-3 text-[13.5px] font-semibold text-black shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition hover:scale-[1.03]"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span className="hidden sm:inline">Fechar por R$ {PRECO}/mês</span>
        <span className="sm:hidden">Fechar plano</span>
      </a>
    </div>
  );
}

function GestaoGeoPage() {
  return (
    <SiteShell waContext="Campinas" tipo="servico">
      <TrafegoTracker grupo="vendas" cidade="campinas-sp" />
      <article className="mx-auto max-w-3xl px-5 pb-16 pt-10">
        <Breadcrumbs items={[{ label: "Serviços", to: "/nichos" }, { label: TITLE }]} />

        <h1
          className="mt-6 text-3xl font-semibold leading-tight tracking-tight md:text-4xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Sua empresa no Top 3 do Google Maps de Campinas e citada pelo ChatGPT
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-white/65">
          Gestão completa de Google Meu Negócio + GEO 2026 para chaveiro, guincho, clínica,
          dentista, advogado, diarista e todo prestador de serviço que depende de ligação em
          Campinas e região. Um único trabalho posiciona você no mapa e nas respostas geradas por
          inteligência artificial.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Cta secao="geo697_hero" label="Quero minha análise gratuita de 5 minutos" />
          <CtaFechamento secao="geo697_hero_fechamento" />
          <span className="text-[13px] text-white/50">
            R$ {PRECO}/mês · sem fidelidade · análise sem custo
          </span>
        </div>


        <h2 id="dores" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">
          Onde a ligação está se perdendo hoje
        </h2>
        <ul className="mt-5 space-y-2">
          {DORES.map((d) => (
            <li
              key={d}
              className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-[13.5px] leading-relaxed text-white/65"
            >
              {d}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13.5px] text-white/50">
          Se você se identificou com dois ou mais itens, o problema não é falta de esforço: é
          configuração de perfil e ausência de conteúdo que o Google e as IAs consigam citar.
        </p>

        <h2 id="metodo" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">
          O método em 4 pilares
        </h2>
        <div className="mt-5 space-y-3">
          {PILARES.map((p) => (
            <section key={p.t} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <h3 className="text-[15px] font-semibold text-white">{p.t}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{p.d}</p>
            </section>
          ))}
        </div>

        <h2 id="inclui" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">
          O que está incluído no plano de R$ {PRECO}/mês
        </h2>
        <ul className="mt-5 grid gap-2 md:grid-cols-2">
          {INCLUI.map((item) => (
            <li
              key={item}
              className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-[13.5px] text-white/65"
            >
              {item}
            </li>
          ))}
        </ul>

        <h2 id="provas" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">
          Como você confere o resultado
        </h2>
        <p className="mt-3 text-[13.5px] text-white/60">
          Não publicamos números de clientes que você não possa verificar. O que oferecemos é
          transparência total de acesso e medição:
        </p>
        <div className="mt-5 space-y-3">
          {PROVAS.map((p) => (
            <section key={p.t} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <h3 className="text-[15px] font-semibold text-white">{p.t}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{p.d}</p>
            </section>
          ))}
        </div>

        <section
          id="investimento"
          className="mt-14 scroll-mt-24 rounded-3xl border border-[#00FF88]/20 bg-[#00FF88]/[0.04] p-8"
        >
          <h2 className="text-2xl font-semibold">Investimento</h2>
          <p className="mt-3 text-[15px] text-white/70">
            <strong className="text-[#00FF88]">R$ {PRECO} por mês</strong> — contrato mensal, sem
            fidelidade, cancelamento a qualquer momento. Pagamento por Pix ou cartão. Recuperação de
            perfil suspenso e produção de conteúdo de GEO já inclusas.
          </p>
          <p className="mt-3 text-[13.5px] leading-relaxed text-white/55">
            Serviços avulsos, quando você preferir contratar separado: cadastro e verificação no
            Google Maps a partir de R$ 297; recuperação de perfil suspenso de R$ 497 a R$ 897;
            gestão de Google Ads sob orçamento, com verba de mídia paga direto ao Google.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CtaFechamento secao="geo697_investimento_fechamento" />
            <Cta secao="geo697_investimento" label="Quero a proposta com valor fechado" />
          </div>
          <p className="mt-3 text-[12.5px] text-white/45">
            O botão de fechamento abre o WhatsApp com a mensagem pronta: você só completa empresa,
            cidade e segmento e envia.
          </p>
        </section>

        <DiagnosticoForm pagina={PAGINA} />

        <FaqViewTracker tipo="servico" pagina={PAGINA}>
          <h2 id="faq" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">
            Perguntas frequentes
          </h2>
          <div className="mt-5 space-y-3">
            {FAQ.map((f) => (
              <details
                key={f.q}
                className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
              >
                <summary className="cursor-pointer text-[14px] font-medium text-white/85">
                  {f.q}
                </summary>
                <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{f.a}</p>
              </details>
            ))}
          </div>
        </FaqViewTracker>

        <div className="mt-14 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-8 text-center">
          <h2 className="text-2xl font-semibold">Análise gratuita em 5 minutos</h2>
          <p className="mx-auto mt-3 max-w-xl text-[14px] text-white/60">
            Envie o nome da empresa e a cidade: dizemos se o perfil corre risco de suspensão, o que
            está travando a posição no mapa e se alguma IA já cita você hoje.
          </p>
          <div className="mt-6">
            <Cta secao="geo697_cta_final" label="Falar agora no WhatsApp" />
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.07] pt-8 text-[14px]">
          <h2 className="text-xl font-semibold">Leia também</h2>
          <div className="mt-4 space-y-2">
            <a
              href="/blog/quanto-custa-gestao-de-google-meu-negocio-em-2026-precos-e-planos"
              className="block text-white/60 hover:text-[#00FF88]"
            >
              Quanto custa gestão de Google Meu Negócio em 2026? Preços e planos
            </a>
            <a
              href="/blog/geo-e-o-novo-seo-como-aparecer-no-chatgpt-e-na-ia-do-google-em-2026"
              className="block text-white/60 hover:text-[#00FF88]"
            >
              GEO é o novo SEO: como aparecer no ChatGPT e na IA do Google em 2026
            </a>
            <a
              href="/blog/meu-perfil-foi-suspenso-no-google-os-3-motivos-e-como-recuperar"
              className="block text-white/60 hover:text-[#00FF88]"
            >
              Meu perfil foi suspenso no Google? Os 3 motivos e como recuperar
            </a>
            <a
              href="/gestao-google-meu-negocio-campinas"
              className="block text-white/60 hover:text-[#00FF88]"
            >
              Gestão de Google Meu Negócio em Campinas
            </a>
          </div>
        </div>
      </article>
      <FechamentoFlutuante />
    </SiteShell>
  );
}
