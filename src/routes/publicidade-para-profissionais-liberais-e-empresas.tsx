import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Bot,
  BriefcaseBusiness,
  Building2,
  Check,
  Globe2,
  MapPinned,
  MousePointerClick,
  Search,
  Store,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import CapturaLeadForm from "@/components/CapturaLeadForm";
import { FaqViewTracker } from "@/components/FaqViewTracker";
import { Breadcrumbs, SiteShell, WhatsAppIcon } from "@/components/SiteShell";
import { TrafegoTracker } from "@/components/TrafegoTracker";
import { breadcrumbListSchema, LOCAL_BUSINESS_ID, WEBSITE_ID } from "@/data/schema";
import { BASE_URL, BRAND, OG_IMAGE, TOTAL_CIDADES, waMsgLink } from "@/data/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { clampTitle } from "@/lib/seo";

const PAGINA = "/publicidade-para-profissionais-liberais-e-empresas";
const URL = `${BASE_URL}${PAGINA}`;
const TITULO = "Publicidade para profissionais liberais e empresas em todo o Brasil";
const DESCRICAO =
  "Publicidade digital para profissionais liberais, pequenas e grandes empresas em todo o Brasil: Google Ads, SEO, Google Maps, sites e presença nas respostas de IA para gerar contatos e orçamentos.";

const PERFIS: {
  nome: string;
  descricao: string;
  exemplos: string;
  objetivos: string[];
  icone: LucideIcon;
  campanha: string;
}[] = [
  {
    nome: "Profissionais liberais",
    descricao:
      "Para quem vende conhecimento, confiança e atendimento especializado, com ou sem endereço comercial.",
    exemplos: "Advogados, médicos, dentistas, psicólogos, contadores, arquitetos e consultores.",
    objetivos: [
      "Ser encontrado por especialidade e região de atendimento",
      "Receber pedidos de avaliação, consulta ou orçamento",
      "Construir autoridade sem prometer resultados indevidos",
    ],
    icone: BriefcaseBusiness,
    campanha: "publicidade_profissional_liberal",
  },
  {
    nome: "Pequenas empresas",
    descricao:
      "Para negócios que precisam transformar visibilidade em ligações, mensagens, visitas e vendas.",
    exemplos: "Clínicas, lojas, restaurantes, oficinas, prestadores de serviço e comércio local.",
    objetivos: [
      "Aparecer no Google Maps e nas buscas por perto",
      "Priorizar campanhas compatíveis com o orçamento",
      "Medir quais canais realmente geram contatos",
    ],
    icone: Store,
    campanha: "publicidade_pequenas_empresas",
  },
  {
    nome: "Grandes empresas",
    descricao:
      "Para operações com várias unidades, equipes comerciais, linhas de produto ou atuação nacional.",
    exemplos: "Indústrias, redes, distribuidoras, construtoras, imobiliárias e empresas B2B.",
    objetivos: [
      "Organizar a presença digital de filiais e unidades",
      "Gerar demanda por produto, serviço ou região",
      "Integrar marketing e vendas com indicadores auditáveis",
    ],
    icone: Building2,
    campanha: "publicidade_grandes_empresas",
  },
];

const SERVICOS: { titulo: string; texto: string; icone: LucideIcon }[] = [
  {
    titulo: "Google Ads e publicidade de busca",
    texto:
      "Campanhas para pesquisas com intenção de contratação, com páginas de destino, conversões e acompanhamento de custo por contato.",
    icone: MousePointerClick,
  },
  {
    titulo: "SEO para Google e novas buscas",
    texto:
      "Conteúdo e estrutura técnica para sua empresa ser encontrada por serviço, profissão, produto, cidade ou área de atuação.",
    icone: Search,
  },
  {
    titulo: "Google Maps e presença local",
    texto:
      "Gestão do Perfil da Empresa no Google para fortalecer buscas por proximidade, avaliações, rotas, ligações e mensagens.",
    icone: MapPinned,
  },
  {
    titulo: "Visibilidade em ChatGPT e Gemini",
    texto:
      "Informações claras, consistentes e estruturadas para facilitar a compreensão da empresa por assistentes de IA e mecanismos de resposta.",
    icone: Bot,
  },
  {
    titulo: "Sites e páginas de conversão",
    texto:
      "Páginas rápidas que explicam a oferta, respondem objeções e direcionam o visitante para WhatsApp, formulário ou agenda.",
    icone: Globe2,
  },
  {
    titulo: "Mensuração e melhoria contínua",
    texto:
      "Acompanhamento de formulários, cliques no WhatsApp e origem dos acessos para orientar decisões com dados, não achismos.",
    icone: BarChart3,
  },
];

const ETAPAS = [
  {
    titulo: "Diagnóstico do negócio",
    texto:
      "Entendemos seu público, região, serviços, concorrência, capacidade de atendimento e objetivo comercial.",
  },
  {
    titulo: "Plano por prioridade",
    texto:
      "Definimos canais, páginas, conteúdos e campanhas conforme o momento da empresa, sem pacote genérico.",
  },
  {
    titulo: "Implantação e divulgação",
    texto:
      "Colocamos as frentes aprovadas no ar, com materiais, configurações e conversões necessárias para a operação.",
  },
  {
    titulo: "Análise e próximos passos",
    texto:
      "Revisamos os contatos e os dados de desempenho para indicar ajustes, novas oportunidades e prioridades.",
  },
];

const FAQ = [
  {
    q: "Vocês atendem profissionais liberais e empresas de qualquer cidade do Brasil?",
    a: "Sim. O atendimento é 100% online para profissionais e empresas de todos os estados brasileiros. A sede fica em Campinas - SP, e a estratégia considera a cidade, a região ou a cobertura nacional de cada negócio.",
  },
  {
    q: "Qual é a melhor publicidade para um profissional liberal?",
    a: "Depende da profissão, do público e das regras do conselho profissional. Em geral, o trabalho combina presença no Google, conteúdo que demonstra experiência, página de apresentação e campanhas compatíveis com a ética da categoria.",
  },
  {
    q: "Pequena empresa precisa anunciar e fazer SEO ao mesmo tempo?",
    a: "Não necessariamente. O diagnóstico define a prioridade: anúncios podem gerar demanda imediata, enquanto SEO e o Perfil da Empresa no Google constroem presença orgânica. O plano respeita o orçamento e a capacidade de atendimento.",
  },
  {
    q: "Como funciona a publicidade para empresas com várias unidades?",
    a: "A estratégia pode separar campanhas, páginas, perfis e conversões por unidade, mantendo um padrão de marca e relatórios consolidados. O escopo considera regiões, equipes e serviços de cada filial.",
  },
  {
    q: "Vocês garantem primeira posição no Google ou indicação pelas IAs?",
    a: "Não. Posições, resultados de anúncios e citações em IA dependem de fatores externos e dos próprios sistemas das plataformas. O trabalho inclui execução técnica, conteúdo, acompanhamento e transparência sobre os indicadores.",
  },
  {
    q: "Quanto custa um projeto de publicidade digital?",
    a: "O investimento depende dos canais, da concorrência, do número de regiões ou unidades e do escopo de execução. Após o diagnóstico, você recebe uma proposta com entregas e prioridades definidas. Verba de anúncios, quando houver, é tratada separadamente.",
  },
];

function Cta({
  secao,
  label,
  perfil = "empresa",
  campanha = "publicidade_nacional",
  mensagem,
}: {
  secao: string;
  label: string;
  perfil?: string;
  campanha?: string;
  mensagem?: string;
}) {
  const texto =
    mensagem ??
    `Olá! Quero uma proposta de publicidade digital para ${perfil}. Atendo no Brasil e gostaria de receber mais contatos qualificados.\n\nNome da empresa ou profissional:\nCidade/estado:\nSegmento:\nPrincipal objetivo:`;

  return (
    <a
      href={waMsgLink(texto, {
        secao,
        tipo: "publicidade_nacional",
        pagina: PAGINA,
        campanha,
        titulo: TITULO,
        nicho: perfil,
      })}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackWhatsAppClick({
          location: secao,
          tipo: "publicidade_nacional",
          nicho: perfil,
          campanha,
        })
      }
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <WhatsAppIcon className="h-4 w-4" />
      {label}
    </a>
  );
}

export const Route = createFileRoute("/publicidade-para-profissionais-liberais-e-empresas")({
  head: () => ({
    meta: [
      { title: clampTitle("Publicidade para profissionais e empresas", "Todo o Brasil") },
      { name: "description", content: DESCRICAO },
      { property: "og:title", content: `${TITULO} | ${BRAND}` },
      { property: "og:description", content: DESCRICAO },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "640" },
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
          name: TITULO,
          description: DESCRICAO,
          url: URL,
          serviceType: "Publicidade e marketing digital para profissionais liberais e empresas",
          provider: { "@id": LOCAL_BUSINESS_ID },
          isPartOf: { "@id": WEBSITE_ID },
          areaServed: { "@type": "Country", name: "Brasil" },
          audience: PERFIS.map((perfil) => ({
            "@type": "BusinessAudience",
            name: perfil.nome,
          })),
          inLanguage: "pt-BR",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${URL}#faq`,
          mainEntity: FAQ.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbListSchema([{ label: "Publicidade para profissionais e empresas" }]),
        ),
      },
    ],
  }),
  component: PublicidadeNacionalPage,
});

function PublicidadeNacionalPage() {
  return (
    <SiteShell waContext="Brasil" waNicho="profissionais liberais e empresas" tipo="publicidade_nacional">
      <TrafegoTracker grupo="vendas" nicho="profissionais liberais e empresas" />
      <div className="theme-publicidade bg-background text-foreground">
        <article className="mx-auto max-w-6xl px-5 pb-20 pt-10">
          <Breadcrumbs items={[{ label: "Publicidade para profissionais e empresas" }]} />

          <section className="grid items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Estratégia digital com atendimento nacional
              </p>
              <h1
                className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Publicidade para profissionais liberais, pequenas e grandes empresas
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Sua empresa encontrada por quem já procura o que você oferece. Planejamos Google
                Ads, SEO, Google Maps, conteúdo para IA e páginas de conversão conforme seu
                segmento, região e momento de crescimento.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Cta secao="publicidade_hero" label="Quero um plano para meu negócio" />
                <a
                  href="#quero-clientes"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-card-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Solicitar análise gratuita
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" /> Atendimento online
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" /> 27 estados
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  {TOTAL_CIDADES.toLocaleString("pt-BR")} cidades
                </li>
              </ul>
            </div>
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
              <img
                src={OG_IMAGE}
                alt="MKT Digital Para Empresa Local: SEO Local, Google Meu Negócio e Google Ads"
                width="1200"
                height="640"
                fetchPriority="high"
                className="aspect-[1200/640] h-auto w-full object-cover"
              />
            </div>
          </section>

          <section aria-labelledby="para-quem" className="py-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Para quem é
              </p>
              <h2 id="para-quem" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Uma estratégia diferente para cada tamanho de negócio
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                O objetivo não é aparecer em todo lugar. É estar presente onde seu cliente procura,
                com uma mensagem clara e um caminho simples para entrar em contato.
              </p>
            </div>
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {PERFIS.map((perfil) => {
                const Icone = perfil.icone;
                return (
                  <section
                    key={perfil.nome}
                    className="flex flex-col rounded-3xl border border-border bg-card p-6"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-primary">
                      <Icone className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-card-foreground">{perfil.nome}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {perfil.descricao}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      <strong className="font-medium text-card-foreground">Exemplos:</strong>{" "}
                      {perfil.exemplos}
                    </p>
                    <ul className="mt-5 space-y-3">
                      {perfil.objetivos.map((objetivo) => (
                        <li key={objetivo} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          {objetivo}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-7">
                      <Cta
                        secao={`publicidade_perfil_${perfil.campanha}`}
                        label="Conversar sobre meu caso"
                        perfil={perfil.nome.toLowerCase()}
                        campanha={perfil.campanha}
                      />
                    </div>
                  </section>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="servicos" className="py-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Como sua empresa pode aparecer
              </p>
              <h2 id="servicos" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Publicidade, conteúdo e conversão trabalhando juntos
              </h2>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SERVICOS.map((servico) => {
                const Icone = servico.icone;
                return (
                  <div key={servico.titulo} className="rounded-2xl border border-border bg-card p-6">
                    <Icone className="h-6 w-6 text-primary" aria-hidden="true" />
                    <h3 className="mt-4 text-lg font-semibold text-card-foreground">{servico.titulo}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{servico.texto}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="my-12 rounded-3xl border border-primary/20 bg-accent p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Do diagnóstico à execução
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">Como funciona o projeto</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Você entende o que será feito, por que cada frente entra no plano e quais
                  indicadores serão acompanhados.
                </p>
              </div>
              <ol className="grid gap-5 sm:grid-cols-2">
                {ETAPAS.map((etapa, index) => (
                  <li key={etapa.titulo} className="rounded-2xl border border-border bg-card p-5">
                    <span className="text-sm font-semibold text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 font-semibold text-card-foreground">{etapa.titulo}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{etapa.texto}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section aria-labelledby="cobertura" className="grid items-center gap-8 py-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Todo o Brasil
              </p>
              <h2 id="cobertura" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Estratégia nacional, com relevância para cada região
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Atendemos profissionais e empresas de capitais, interior e operações com várias
                unidades. O plano pode focar uma cidade, um estado, uma região de atendimento ou
                buscas em todo o país.
              </p>
              <Link
                to="/estados"
                className="mt-6 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
              >
                Ver cobertura por estado <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul", "Atuação nacional"].map((regiao) => (
                <div
                  key={regiao}
                  className="flex min-h-24 items-center justify-center rounded-2xl border border-border bg-card p-4 text-center text-sm font-semibold text-card-foreground"
                >
                  {regiao}
                </div>
              ))}
            </div>
          </section>

          <CapturaLeadForm
            key={PAGINA}
            pagina={PAGINA}
            origem="formulario_publicidade_nacional"
            titulo="Receba uma análise gratuita para sua empresa ou profissão"
          />

          <FaqViewTracker tipo="publicidade_nacional" pagina={PAGINA}>
            <section aria-labelledby="faq" className="py-12">
              <h2 id="faq" className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Perguntas frequentes
              </h2>
              <div className="mt-7 space-y-3">
                {FAQ.map((item) => (
                  <details key={item.q} className="rounded-2xl border border-border bg-card p-5">
                    <summary className="cursor-pointer font-medium text-card-foreground">{item.q}</summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </FaqViewTracker>

          <section className="rounded-3xl border border-border bg-card p-8 text-center sm:p-12">
            <UserRound className="mx-auto h-8 w-8 text-primary" aria-hidden="true" />
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Conte seu objetivo. Nós ajudamos a definir por onde começar.
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Fale com um especialista sobre seu segmento, sua região e o tipo de contato que você
              quer receber.
            </p>
            <div className="mt-7">
              <Cta secao="publicidade_cta_final" label="Pedir minha análise no WhatsApp" />
            </div>
          </section>

          <nav aria-label="Conteúdos relacionados" className="mt-14 border-t border-border pt-8">
            <h2 className="text-xl font-semibold">Encontre uma solução mais específica</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Link to="/nichos" className="flex items-center justify-between rounded-xl border border-border bg-card p-4 text-sm text-card-foreground hover:bg-accent">
                Nichos e profissões atendidos <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
              </Link>
              <Link to="/segmentos" className="flex items-center justify-between rounded-xl border border-border bg-card p-4 text-sm text-card-foreground hover:bg-accent">
                Projetos por segmento <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
              </Link>
              <Link to="/marketing-para-industrias" className="flex items-center justify-between rounded-xl border border-border bg-card p-4 text-sm text-card-foreground hover:bg-accent">
                Marketing para indústrias <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
              </Link>
              <Link to="/servicos/seo-local-para-ia" className="flex items-center justify-between rounded-xl border border-border bg-card p-4 text-sm text-card-foreground hover:bg-accent">
                SEO local para IA <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </article>
      </div>
    </SiteShell>
  );
}
