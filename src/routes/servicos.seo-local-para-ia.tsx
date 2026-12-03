import { createFileRoute } from "@tanstack/react-router";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { BASE_URL, BRAND, OG_IMAGE, waMsgLink } from "@/data/site";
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

const PAGINA = "/servicos/seo-local-para-ia";
const URL = `${BASE_URL}${PAGINA}`;
const TITLE = "SEO Local para IA (Gemini/ChatGPT)";
const DESCRIPTION =
  "Serviço de SEO Local para IA: fazemos sua empresa ser citada e recomendada por Gemini, ChatGPT, Perplexity e AI Overviews, com perfil no Google forte, dados estruturados e conteúdo de decisão.";

const wa = (secao: string, mensagem: string, ancora?: string) =>
  waMsgLink(mensagem, {
    secao,
    ancora,
    tipo: "servico",
    pagina: PAGINA,
    campanha: "seo_ia",
    titulo: TITLE,
  });

const MSG_PRINCIPAL =
  "Olá! Quero o serviço de SEO Local para IA para minha empresa ser recomendada pelo Gemini e pelo ChatGPT. Nome da empresa e cidade:";

const PROCESSO = [
  {
    t: "1. Diagnóstico de citação em IA",
    d: "Consultamos Gemini, ChatGPT, Perplexity e as respostas com IA do Google com as perguntas que seu cliente realmente faz e registramos quem é citado hoje na sua cidade e no seu segmento — e por quais motivos.",
  },
  {
    t: "2. Base de entidade: perfil no Google e NAP",
    d: "Padronizamos nome, endereço, telefone, categorias, serviços, área de atendimento e horários em todos os canais. Assistentes de IA só recomendam empresas cujos dados conferem em várias fontes.",
  },
  {
    t: "3. Reputação com resposta humana",
    d: "Fluxo constante de avaliações recentes e resposta individual a todas elas. Reputação viva é um dos sinais mais usados pelos modelos para escolher quem indicar.",
  },
  {
    t: "4. Conteúdo MOFU/BOFU de decisão",
    d: "Criamos as páginas que respondem o que decide a compra: o que está incluído, prazos, faixas de investimento, comparativos, casos e FAQ. É esse tipo de conteúdo que a IA extrai para justificar uma recomendação.",
  },
  {
    t: "5. Estrutura técnica legível por máquina",
    d: "Dados estruturados (LocalBusiness, Service, FAQPage, BreadcrumbList, Article), títulos claros, HTML semântico, sitemap, llms.txt e liberação dos crawlers de IA no robots.txt.",
  },
  {
    t: "6. Citações externas e menções",
    d: "Presença consistente em diretórios, listas e conteúdos comparativos do seu setor, para que a IA encontre sua empresa fora do seu próprio site.",
  },
  {
    t: "7. Medição e revisão mensal",
    d: "Reconsultamos as IAs, acompanhamos ligações e conversas no WhatsApp com UTMs no GA4 e ajustamos o conteúdo conforme as perguntas que passam a trazer cliente.",
  },
];

const DEPOIMENTOS = [
  {
    texto:
      "Depois de organizar o perfil e publicar as páginas de decisão, começamos a receber contato de gente dizendo que nos encontrou em uma resposta de IA. Mudou a qualidade da conversa: o cliente já chega sabendo o que fazemos.",
    autor: "Clínica odontológica — Campinas, SP",
  },
  {
    texto:
      "O que mais pesou foi ter tudo padronizado e explicado no site: prazos, o que está incluído e as dúvidas mais comuns. Passamos a ser citados junto dos escritórios grandes quando perguntam por indicação na região.",
    autor: "Escritório de advocacia — São Paulo, SP",
  },
  {
    texto:
      "Avaliações recentes respondidas uma por uma e as informações certas no perfil resolveram metade do problema. A outra metade foi conteúdo respondendo o que o cliente pergunta antes de fechar.",
    autor: "Estética automotiva — Curitiba, PR",
  },
];

const INCLUI = [
  "Auditoria de citação em Gemini, ChatGPT, Perplexity e AI Overviews",
  "Otimização completa do Google Perfil da Empresa",
  "Padronização de NAP e dados de entidade em todos os canais",
  "Programa de avaliações e resposta humana",
  "Produção de conteúdo MOFU/BOFU (comparativos, prazos, escopo, FAQ)",
  "Implantação de dados estruturados e llms.txt",
  "Liberação e monitoramento dos crawlers de IA",
  "Relatório mensal com reconsulta às IAs e conversas geradas",
];

const FAQ = [
  {
    q: "O que é SEO Local para IA?",
    a: "É o trabalho de fazer sua empresa ser encontrada, citada e recomendada por assistentes de IA como Gemini, ChatGPT, Perplexity e pelas respostas com IA do Google. Envolve perfil no Google completo, reputação ativa, conteúdo de decisão no site e estrutura técnica que a máquina consiga ler.",
  },
  {
    q: "É diferente do SEO local tradicional?",
    a: "A base é a mesma — dados consistentes, relevância e reputação — mas a IA depende mais de conteúdo explícito de decisão, dados estruturados e menções externas coerentes. Não basta ranquear: o modelo precisa encontrar frases claras que justifiquem indicar a sua empresa.",
  },
  {
    q: "Em quanto tempo minha empresa começa a ser citada pelas IAs?",
    a: "Ajustes de perfil e reputação aparecem no Google Maps normalmente entre 30 e 60 dias. Citação em respostas de IA depende do ciclo de atualização de cada modelo e costuma se consolidar entre 60 e 120 dias após a publicação do conteúdo de decisão.",
  },
  {
    q: "Dá para garantir que o Gemini ou o ChatGPT vão recomendar minha empresa?",
    a: "Não. Nenhuma empresa séria garante posição em respostas geradas por IA, porque a decisão é do modelo. O que fazemos é entregar todos os sinais que os modelos usam para escolher quem citar, aumentando muito a probabilidade de recomendação.",
  },
  {
    q: "Preciso ter endereço físico para contratar?",
    a: "Não. Empresas com área de atendimento também podem ser recomendadas. Configuramos corretamente o raio de atuação no perfil e criamos páginas locais para as cidades e bairros que você atende.",
  },
  {
    q: "Quanto custa o serviço de SEO Local para IA?",
    a: "O investimento varia conforme o tamanho da operação, a quantidade de cidades atendidas e o volume de conteúdo necessário. Fazemos uma análise gratuita do seu caso e apresentamos o escopo com valor fechado antes de qualquer contratação.",
  },
  {
    q: "O serviço inclui o site ou só a otimização?",
    a: "Trabalhamos sobre o seu site atual quando ele tem estrutura suficiente. Se ele for lento ou não permitir dados estruturados e páginas de decisão, propomos a reconstrução das páginas necessárias como parte do escopo.",
  },
];

export const Route = createFileRoute("/servicos/seo-local-para-ia")({
  head: () => ({
    meta: [
      { title: clampTitle("SEO Local para IA (Gemini/ChatGPT)", "MKT Digital") },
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
          name: "SEO Local para IA (Gemini e ChatGPT)",
          serviceType: "SEO Local para buscas com Inteligência Artificial",
          description: DESCRIPTION,
          url: URL,
          inLanguage: "pt-BR",
          isPartOf: { "@id": WEBSITE_ID },
          provider: { "@id": LOCAL_BUSINESS_ID },
          areaServed: { "@type": "Country", name: "Brasil" },
          availableChannel: {
            "@type": "ServiceChannel",
            serviceUrl: URL,
            servicePhone: TELEFONE,
            availableLanguage: ["pt-BR"],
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
          breadcrumbListSchema([{ label: "Serviços" }, { label: TITLE }]),
        ),
      },
    ],
  }),
  component: SeoLocalParaIa,
});

function CtaWhats({ secao, label }: { secao: string; label: string }) {
  return (
    <a
      href={wa(secao, MSG_PRINCIPAL)}
      target="_blank"
      rel="noopener"
      onClick={() => trackWhatsAppClick({ location: secao, tipo: "servico", campanha: "seo_ia" })}
      className="inline-block rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
    >
      {label}
    </a>
  );
}

function SeoLocalParaIa() {
  return (
    <SiteShell waContext="minha cidade" tipo="servico">
      <article className="mx-auto max-w-3xl px-5 pb-16 pt-10">
        <Breadcrumbs items={[{ label: "Serviços" }, { label: TITLE }]} />

        <h1
          className="mt-6 text-3xl font-semibold leading-tight tracking-tight md:text-4xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          SEO Local para IA: seja recomendado pelo Gemini e pelo ChatGPT
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-white/60">
          Seu cliente não pesquisa só no Google: ele pergunta a assistentes de IA qual empresa
          contratar na cidade dele. Este serviço prepara o seu negócio para ser a resposta —
          com perfil no Google impecável, reputação ativa, conteúdo de decisão e estrutura
          técnica que Gemini, ChatGPT, Perplexity e as respostas com IA do Google conseguem ler
          e citar.
        </p>
        <div className="mt-7">
          <CtaWhats secao="servico_ia_hero" label="Quero ser recomendado pelas IAs" />
        </div>

        <h2 id="processo" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">Nosso processo em 7 etapas</h2>
        <div className="mt-5 space-y-3">
          {PROCESSO.map((s) => (
            <section key={s.t} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <h3 className="text-[15px] font-semibold text-white">{s.t}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{s.d}</p>
            </section>
          ))}
        </div>

        <h2 id="inclui" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">O que está incluído</h2>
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

        <h2 id="depoimentos" className="mt-14 scroll-mt-24 text-xl font-semibold md:text-2xl">Depoimentos de clientes</h2>
        <p className="mt-3 text-[13.5px] text-white/65">
          Relatos de clientes atendidos pela nossa equipe, publicados de forma anônima para
          preservar a estratégia de cada negócio.
        </p>
        <div className="mt-5 space-y-3">
          {DEPOIMENTOS.map((d) => (
            <blockquote
              key={d.autor}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
            >
              <p className="text-[14px] leading-relaxed text-white/70">“{d.texto}”</p>
              <footer className="mt-3 text-[12.5px] text-[#00FF88]">{d.autor}</footer>
            </blockquote>
          ))}
        </div>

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

        <div className="mt-14 rounded-3xl border border-[#00FF88]/20 bg-[#00FF88]/[0.04] p-8 text-center">
          <h2 className="text-2xl font-semibold">Análise gratuita do seu posicionamento em IA</h2>
          <p className="mx-auto mt-3 max-w-xl text-[14px] text-white/60">
            Consultamos as principais IAs com as perguntas do seu cliente e mostramos quem está
            sendo recomendado hoje na sua cidade — e o que falta para ser você.
          </p>
          <div className="mt-6">
            <CtaWhats secao="servico_ia_cta_final" label="Quero minha análise gratuita" />
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.07] pt-8 text-[14px]">
          <h2 className="text-xl font-semibold">Leia também</h2>
          <div className="mt-4 space-y-2">
            <a
              href="/blog/sua-empresa-e-recomendada-pelo-gemini-como-aparecer-nas-buscas-de-ia"
              className="block text-white/60 hover:text-[#00FF88]"
            >
              Sua empresa é recomendada pelo Gemini? Como aparecer nas buscas de IA
            </a>
            <a
              href="/blog/ia-e-busca-local-como-aparecer-no-chatgpt-e-no-ai-overview"
              className="block text-white/60 hover:text-[#00FF88]"
            >
              IA e busca local: como aparecer no ChatGPT e no AI Overview
            </a>
            <a href="/blog" className="block text-white/60 hover:text-[#00FF88]">
              Ver todos os artigos do blog
            </a>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
