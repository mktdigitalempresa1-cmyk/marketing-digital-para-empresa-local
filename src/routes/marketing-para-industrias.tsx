import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, Breadcrumbs, WhatsAppIcon } from "@/components/SiteShell";
import { BASE_URL, BRAND, OG_IMAGE, waMsgLink } from "@/data/site";
import { breadcrumbListSchema, LOCAL_BUSINESS_ID, WEBSITE_ID } from "@/data/schema";
import { trackWhatsAppClick } from "@/lib/analytics";
import { clampTitle } from "@/lib/seo";
import DiagnosticoForm from "@/components/DiagnosticoForm";
import { FaqViewTracker } from "@/components/FaqViewTracker";
import { TrafegoTracker } from "@/components/TrafegoTracker";

const PAGINA = "/marketing-para-industrias";
const URL = `${BASE_URL}${PAGINA}`;
const TITLE = "Marketing digital para indústrias e empresas de grande porte";
const DESCRIPTION =
  "Captação B2B para indústrias, distribuidoras, transportadoras e empresas de grande porte: geração de demanda qualificada, SEO técnico por linha de produto, GEO (ChatGPT/IA do Google) e presença local em cada unidade.";

const MSG =
  "Olá! Somos uma indústria/empresa de grande porte e queremos avaliar a captação de clientes B2B. Empresa, segmento industrial, cidades das unidades e o que precisamos gerar (orçamentos, RFQ, distribuidores):";

const wa = (secao: string) =>
  waMsgLink(MSG, {
    secao,
    tipo: "industria",
    pagina: PAGINA,
    campanha: "captacao_industria_b2b",
    titulo: TITLE,
  });

/** Script de fechamento para a reunião comercial B2B. */
const MSG_REUNIAO = [
  "Olá! Quero agendar a reunião de diagnóstico comercial B2B para a nossa indústria.",
  "",
  "Empresa:",
  "Segmento industrial:",
  "Cidades/unidades:",
  "Faturamento aproximado:",
  "Time comercial (quantas pessoas):",
  "Meta principal (orçamentos, RFQ, novos distribuidores, exportação):",
  "",
  "Podemos marcar uma call de 30 minutos com o responsável?",
].join("\n");

const waReuniao = (secao: string) =>
  waMsgLink(MSG_REUNIAO, {
    secao,
    tipo: "industria",
    pagina: PAGINA,
    campanha: "captacao_industria_reuniao",
    titulo: TITLE,
  });

const PERFIS = [
  "Indústrias de transformação, metalmecânica, plástico, embalagem e alimentos",
  "Distribuidoras e atacadistas com carteira regional ou nacional",
  "Transportadoras, operadores logísticos e armazéns gerais",
  "Empresas de manutenção industrial, automação e equipamentos",
  "Construtoras, incorporadoras e fornecedores de grandes obras",
  "Redes com múltiplas unidades ou filiais em vários estados",
];

const DORES = [
  "O comercial depende de indicação e feira: quando o ciclo esfria, o pipeline seca.",
  "Quem procura o seu produto no Google encontra o marketplace ou o concorrente importador.",
  "O site fala de empresa, não de aplicação e especificação técnica — quem compra não encontra o que precisa.",
  "Cada unidade tem um perfil no Google desatualizado, sem responsável e sem telefone certo.",
  "O ChatGPT e a IA do Google recomendam fornecedores do setor e a sua empresa não é citada.",
  "Não existe medição: ninguém sabe quanto custa cada orçamento gerado.",
];

const FRENTES = [
  {
    t: "1 — Geração de demanda qualificada (RFQ e orçamentos)",
    d: "Mapeamento das palavras de compra do seu setor (produto + aplicação + norma + região), páginas por linha de produto e por aplicação, materiais técnicos para captura de contato e roteamento do lead direto ao vendedor responsável pela conta.",
  },
  {
    t: "2 — SEO técnico B2B por linha de produto",
    d: "Arquitetura de catálogo indexável, fichas com especificação, norma, capacidade e aplicação, dados estruturados de Produto e Serviço, e conteúdo de decisão que o comprador técnico realmente pesquisa antes de pedir cotação.",
  },
  {
    t: "3 — GEO 2026: ser citado como fornecedor pela IA",
    d: "Comprador industrial já pergunta ao ChatGPT e à IA do Google quem fornece determinado item. Estruturamos os dados, o llms.txt e o conteúdo comparativo (preço, prazo, capacidade, certificações) para que a sua empresa entre nessa resposta.",
  },
  {
    t: "4 — Presença local de cada unidade",
    d: "Perfil no Google de matriz e filiais padronizado, com categoria, área de atendimento, telefone do setor comercial correto e blindagem antissuspensão — inclusive para endereços industriais e centros de distribuição.",
  },
  {
    t: "5 — Medição e previsibilidade",
    d: "GA4 e Search Console configurados com conversões por unidade e por linha de produto, custo por orçamento gerado e relatório mensal auditável na sua própria conta, para levar à diretoria.",
  },
];

const ETAPAS = [
  "Diagnóstico comercial de 30 minutos com o responsável (sem custo).",
  "Auditoria de demanda: volume de busca por linha de produto, concorrentes visíveis e citações em IA.",
  "Proposta com escopo, prazos, responsáveis e metas de orçamentos gerados.",
  "Implantação em 90 dias, com sprints quinzenais e um ponto focal do nosso lado.",
  "Operação contínua com relatório mensal e revisão trimestral de metas.",
];

const FAQ = [
  {
    q: "Vocês atendem indústria fora de Campinas e do interior de São Paulo?",
    a: "Sim. A sede é em Campinas - SP, com forte atuação no eixo Campinas, Sumaré, Hortolândia, Paulínia, Indaiatuba e Jundiaí, mas a operação é 100% remota e atendemos indústrias e distribuidoras em todo o Brasil, incluindo grupos com unidades em vários estados.",
  },
  {
    q: "Como funciona o investimento para empresas de grande porte?",
    a: "Projetos B2B são orçados por escopo, porque dependem do número de linhas de produto, de unidades e do volume de conteúdo técnico. Trabalhamos com um fee mensal de operação mais um projeto inicial de estruturação, definidos após a auditoria de demanda. Nada é cobrado para o diagnóstico.",
  },
  {
    q: "Substituem nossa agência ou nosso time de marketing?",
    a: "Não necessariamente. Na maioria dos casos entramos como especialistas de aquisição (SEO técnico, presença local das unidades e GEO), integrados ao time interno e à agência de marca. Definimos no contrato quem responde por cada frente.",
  },
  {
    q: "Nosso ciclo de venda é longo e consultivo. Isso funciona?",
    a: "É justamente o cenário em que esse trabalho rende mais: em ciclo longo, o comprador pesquisa muito antes de falar com vendedor. Quem aparece na busca e nas respostas de IA na fase de pesquisa entra na lista curta de fornecedores.",
  },
  {
    q: "Assinam NDA e trabalham com dados sensíveis de clientes e preços?",
    a: "Sim. Assinamos NDA antes da auditoria, tratamos tabela de preços e carteira como confidenciais e publicamos apenas o que for aprovado pelo seu jurídico e pelo comercial.",
  },
  {
    q: "Conseguem prever quantos orçamentos vamos receber?",
    a: "Apresentamos uma projeção baseada em volume real de busca do seu setor e na taxa de conversão observada, sempre como cenário, não como garantia. O que garantimos é a execução do escopo e a medição transparente na sua conta.",
  },
];

export const Route = createFileRoute("/marketing-para-industrias")({
  head: () => ({
    meta: [
      { title: clampTitle("Marketing digital para indústrias", "Captação B2B") },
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
          name: TITLE,
          description: DESCRIPTION,
          url: URL,
          serviceType: "Marketing digital B2B para indústrias e empresas de grande porte",
          provider: { "@id": LOCAL_BUSINESS_ID },
          isPartOf: { "@id": WEBSITE_ID },
          areaServed: { "@type": "Country", name: "Brasil" },
          audience: {
            "@type": "BusinessAudience",
            name: "Indústrias, distribuidoras e empresas de grande porte",
          },
          inLanguage: "pt-BR",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${URL}#faq`,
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
  component: IndustriasPage,
});

function Cta({
  secao,
  label,
  href,
  campanha,
}: {
  secao: string;
  label: string;
  href: string;
  campanha: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      onClick={() => trackWhatsAppClick({ location: secao, tipo: "industria", campanha })}
      className="inline-flex items-center gap-2 rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
    >
      <WhatsAppIcon className="h-4 w-4" />
      {label}
    </a>
  );
}

function IndustriasPage() {
  return (
    <SiteShell waContext="Campinas" tipo="industria">
      <TrafegoTracker grupo="industria" />
      <article className="mx-auto max-w-3xl px-5 pb-16 pt-10">
        <Breadcrumbs items={[{ label: "Serviços", to: "/nichos" }, { label: "Indústrias" }]} />

        <h1
          className="mt-6 text-3xl font-semibold leading-tight tracking-tight md:text-4xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Captação de clientes B2B para indústrias e empresas de grande porte
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-white/65">
          Estruturamos a aquisição digital de indústrias, distribuidoras, transportadoras e grupos
          com várias unidades: demanda qualificada por linha de produto, catálogo técnico indexável,
          presença local de cada filial e citação como fornecedor nas respostas do ChatGPT e da IA do
          Google. Sede em Campinas - SP, atendimento em todo o Brasil.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Cta
            secao="industria_hero_reuniao"
            href={waReuniao("industria_hero_reuniao")}
            campanha="captacao_industria_reuniao"
            label="Agendar diagnóstico comercial (30 min)"
          />
          <Cta
            secao="industria_hero"
            href={wa("industria_hero")}
            campanha="captacao_industria_b2b"
            label="Falar com um especialista B2B"
          />
        </div>

        <h2 id="perfis" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">
          Para quem é
        </h2>
        <ul className="mt-5 grid gap-2 md:grid-cols-2">
          {PERFIS.map((p) => (
            <li
              key={p}
              className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-[13.5px] leading-relaxed text-white/70"
            >
              {p}
            </li>
          ))}
        </ul>

        <h2 id="dores" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">
          O que costuma travar o pipeline industrial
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

        <h2 id="frentes" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">
          As 5 frentes do projeto
        </h2>
        <div className="mt-5 space-y-4">
          {FRENTES.map((f) => (
            <section key={f.t} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
              <h3 className="text-[15px] font-semibold text-white/90">{f.t}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{f.d}</p>
            </section>
          ))}
        </div>

        <section
          id="como-comecamos"
          className="mt-14 scroll-mt-24 rounded-3xl border border-[#00FF88]/20 bg-[#00FF88]/[0.04] p-8"
        >
          <h2 className="text-2xl font-semibold">Como começamos</h2>
          <ol className="mt-4 space-y-3">
            {ETAPAS.map((e, i) => (
              <li key={e} className="flex gap-3 text-[13.5px] leading-relaxed text-white/70">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#00FF88]/40 text-[12px] font-semibold text-[#00FF88]">
                  {i + 1}
                </span>
                {e}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-[13.5px] text-white/60">
            Projeto orçado por escopo, com NDA e sem garantia de posição — apenas execução completa e
            medição auditável na sua própria conta do Google.
          </p>
          <div className="mt-6">
            <Cta
              secao="industria_como_comecamos"
              href={waReuniao("industria_como_comecamos")}
              campanha="captacao_industria_reuniao"
              label="Quero a reunião de diagnóstico"
            />
          </div>
        </section>

        <DiagnosticoForm
          pagina={PAGINA}
          tipo="industria"
          titulo="Solicitar proposta para indústria ou grande porte"
        />

        <FaqViewTracker tipo="industria" pagina={PAGINA}>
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
          <h2 className="text-2xl font-semibold">Diagnóstico comercial sem custo</h2>
          <p className="mx-auto mt-3 max-w-xl text-[14px] text-white/60">
            30 minutos com o responsável: mostramos o volume de busca do seu setor, quem aparece
            hoje, quais unidades estão com o perfil no Google desalinhado e se alguma IA já cita a
            sua empresa como fornecedora.
          </p>
          <div className="mt-6">
            <Cta
              secao="industria_cta_final"
              href={waReuniao("industria_cta_final")}
              campanha="captacao_industria_reuniao"
              label="Agendar agora no WhatsApp"
            />
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.07] pt-8 text-[14px]">
          <h2 className="text-xl font-semibold">Leia também</h2>
          <div className="mt-4 space-y-2">
            <a
              href="/servicos/seo-local-para-ia"
              className="block text-white/60 hover:text-[#00FF88]"
            >
              SEO Local para IA (Gemini/ChatGPT)
            </a>
            <a
              href="/gestao-google-meu-negocio-campinas-geo"
              className="block text-white/60 hover:text-[#00FF88]"
            >
              Gestão de Google Meu Negócio + GEO em Campinas
            </a>
            <a
              href="/blog/geo-e-o-novo-seo-como-aparecer-no-chatgpt-e-na-ia-do-google-em-2026"
              className="block text-white/60 hover:text-[#00FF88]"
            >
              GEO é o novo SEO: como aparecer no ChatGPT e na IA do Google em 2026
            </a>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
