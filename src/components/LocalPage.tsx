import { useRouterState } from "@tanstack/react-router";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";

import { BRAND, SERVICOS, waLink, waMsgLink } from "@/data/site";
import { breadcrumbListSchema } from "@/data/schema";
import { trackFaqToggle, trackInternalLinkClick, trackWhatsAppClick } from "@/lib/analytics";
import { CasosSection } from "@/components/CasosSection";
import DiagnosticoForm from "@/components/DiagnosticoForm";
import CapturaLeadForm from "@/components/CapturaLeadForm";


/** Checklist de ajustes no Google Meu Negócio (Google Business Profile). */
const CHECKLIST_GMB: { titulo: string; desc: string }[] = [
  { titulo: "Categoria principal correta", desc: "A categoria principal é o sinal de relevância mais forte do perfil. Escolha a que descreve exatamente o serviço que você quer vender e use as secundárias apenas como apoio." },
  { titulo: "Nome do perfil sem palavra-chave forçada", desc: "Use o nome real da empresa. Nome inflado com palavra-chave é motivo comum de suspensão e denúncia de concorrente." },
  { titulo: "Endereço, área de atendimento e horário", desc: "Endereço exato (ou área de atendimento, se você vai até o cliente), horário atualizado e horários especiais em feriados." },
  { titulo: "Telefone e WhatsApp funcionando", desc: "Telefone local como principal, link de WhatsApp no campo de site/agendamento e resposta no mesmo dia útil." },
  { titulo: "Serviços e produtos preenchidos", desc: "Cadastre cada serviço com nome, preço (quando possível) e descrição usando os termos que o cliente pesquisa." },
  { titulo: "Fotos e vídeos atualizados", desc: "Fachada, interior, equipe, antes e depois e logo em boa resolução, com novas imagens todo mês." },
  { titulo: "Avaliações com fluxo constante", desc: "Peça avaliação em todo atendimento (QR code e link curto) e responda 100% delas, inclusive as negativas." },
  { titulo: "Postagens semanais", desc: "Publique oferta, novidade e evento toda semana — perfis ativos recebem mais cliques e ligações." },
  { titulo: "Perguntas e respostas populadas", desc: "Publique as dúvidas reais dos clientes já respondidas para ocupar esse espaço antes de terceiros." },
  { titulo: "Atributos, links e UTM", desc: "Marque atributos (acessibilidade, formas de pagamento, estacionamento) e rastreie o site com UTM para medir o que vem do perfil." },
];

/** Perguntas comuns adicionadas a toda página local (complementam as específicas da rota). */
function faqComuns(local: string): { q: string; a: string }[] {
  return [
    {
      q: `Quanto custa o serviço de marketing local em ${local}?`,
      a: "O investimento depende do serviço (gestão de Google Meu Negócio, SEO Local, Google Ads ou pacote completo) e do nível de concorrência da sua região. Enviamos o orçamento no WhatsApp após uma análise gratuita do seu perfil, sem compromisso.",
    },
    {
      q: "Preciso assinar contrato de fidelidade?",
      a: "Não. O trabalho é mensal e você pode encerrar quando quiser. Nossa meta é que os resultados justifiquem a continuidade, não a multa contratual.",
    },
    {
      q: `Vocês atendem empresas de ${local} sendo uma equipe de Campinas?`,
      a: "Sim. Todo o atendimento é 100% online (WhatsApp, e-mail e reuniões por vídeo), o que permite atuar em qualquer cidade do Brasil com o mesmo padrão de execução e prazo de resposta.",
    },
    {
      q: "Como acompanho o resultado do meu investimento?",
      a: "Você recebe um relatório mensal com posições no mapa e na busca, ligações, pedidos de rota, cliques no site e mensagens no WhatsApp geradas pelo perfil, além de acesso direto ao painel do Google Meu Negócio.",
    },
    {
      q: "Meu perfil no Google está suspenso ou duplicado. Vocês resolvem?",
      a: "Sim. Fazemos diagnóstico do motivo da suspensão ou duplicidade, reunimos as comprovações exigidas pelo Google e conduzimos o processo de reativação e unificação do perfil.",
    },
  ];
}

/** Sinais de confiança verificáveis (sem números ou depoimentos inventados). */
const PROVAS = [
  {
    titulo: "Especialistas em busca local",
    desc: "Trabalho focado exclusivamente em Google Meu Negócio, SEO Local e Google Ads — não somos generalistas de redes sociais.",
  },
  {
    titulo: "Sem fidelidade contratual",
    desc: "Serviço mensal, você cancela quando quiser. A permanência é decidida pelos resultados, não por multa.",
  },
  {
    titulo: "Relatório mensal transparente",
    desc: "Posições, ligações, rotas e mensagens no WhatsApp geradas pelo perfil — tudo rastreado e enviado a você.",
  },
  {
    titulo: "Atendimento direto pelo WhatsApp",
    desc: "Falar com quem executa, sem central de atendimento e sem fila. Resposta no mesmo dia útil.",
  },
  {
    titulo: "Análise gratuita antes de fechar",
    desc: "Mostramos onde seu perfil perde cliente para o concorrente antes de você investir qualquer valor.",
  },
  {
    titulo: "Cobertura nacional",
    desc: "Estrutura 100% online com sede em Campinas - SP, atendendo empresas de todos os 27 estados.",
  },
];

export type LinkItem = { label: string; href: string };

export function LocalPage({
  h1,
  intro,
  local,
  nicho,
  breadcrumbs,
  bullets,
  linkGroups,
  faq,
  tipo = "local",
  children,
}: {
  h1: string;
  intro: string;
  local: string;
  nicho?: string;
  breadcrumbs: { label: string; to?: string }[];
  bullets?: string[];
  linkGroups?: { title: string; items: LinkItem[] }[];
  faq?: { q: string; a: string }[];
  /** Tipo de página local: estado, cidade, bairro, nicho. */
  tipo?: string;
  children?: React.ReactNode;
}) {
  const pagina = useRouterState({ select: (state) => state.location.pathname });
  const waHero = waLink(local, nicho, { secao: "hero_local", tipo, pagina });
  const waProva = waLink(local, nicho, { secao: "prova_social", tipo, pagina });
  const waFinal = waLink(local, nicho, { secao: "cta_final", tipo, pagina });
  const waPlano = waMsgLink(
    `Olá! Quero o plano de ação do checklist do Google Meu Negócio para minha empresa em ${local}.`,
    { secao: "checklist_gmb", tipo, pagina, local, nicho },
  );
  const allFaq = [...(faq ?? []), ...faqComuns(local)];
  const breadcrumbSchema = breadcrumbListSchema(breadcrumbs);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <SiteShell waContext={local} waNicho={nicho} tipo={tipo}>
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-10">
        <Breadcrumbs items={breadcrumbs} />
        <h1
          className="mt-6 text-3xl font-semibold leading-tight tracking-tight md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {h1}
        </h1>
        <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-white/60">{intro}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={waHero}
            target="_blank"
            rel="noopener"
            onClick={() => trackWhatsAppClick({ location: "hero_local", local, nicho, tipo })}
            className="rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
          >
            Análise gratuita no WhatsApp
          </a>
          <a
            href="/nichos"
            className="rounded-full border border-white/15 px-6 py-3 text-[14px] font-medium text-white/80 transition hover:border-[#00FF88]/50"
          >
            Ver meu segmento
          </a>
        </div>
      </section>

      {bullets && bullets.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-8">
          <h2 className="text-xl font-semibold md:text-2xl">O que fazemos em {local}</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {bullets.map((b) => (
              <li
                key={b}
                className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-[14px] text-white/70"
              >
                {b}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-5 py-8">
        <h2 className="text-xl font-semibold md:text-2xl">Serviços disponíveis em {local}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {SERVICOS.map((s) => (
            <article key={s.nome} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
              <h3 className="text-[15px] font-semibold text-white">{s.nome}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-white/65">{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <CasosSection local={local} nicho={nicho} tipo={tipo} pagina={pagina} />

      <section className="mx-auto max-w-6xl px-5 py-8">
        <h2 className="text-xl font-semibold md:text-2xl">
          Por que empresas de {local} escolhem a {BRAND}
        </h2>
        <p className="mt-3 max-w-3xl text-[14px] text-white/65">
          Nenhum número inventado: abaixo estão os compromissos que você pode conferir na primeira
          conversa, antes de investir qualquer valor.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PROVAS.map((p) => (
            <article
              key={p.titulo}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
            >
              <h3 className="text-[14.5px] font-semibold text-[#00FF88]">{p.titulo}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-white/65">{p.desc}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
          <p className="text-[13.5px] text-white/60">
            Quer conferir cada ponto acima aplicado ao seu negócio em {local}? Peça a análise
            gratuita e receba o diagnóstico do seu perfil no Google.
          </p>
          <a
            href={waProva}
            target="_blank"
            rel="noopener"
            onClick={() => trackWhatsAppClick({ location: "prova_social", local, nicho, tipo })}
            className="rounded-full bg-[#00FF88] px-5 py-2.5 text-[13.5px] font-semibold text-black transition hover:scale-[1.03]"
          >
            Falar no WhatsApp
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8">
        <h2 className="text-xl font-semibold md:text-2xl">
          O que ajustar no Google Meu Negócio em {local}
        </h2>
        <p className="mt-3 max-w-3xl text-[14px] text-white/65">
          Use o checklist abaixo para revisar seu perfil no Google Business Profile hoje mesmo. São
          os mesmos pontos que auditamos antes de qualquer trabalho de SEO Local.
        </p>
        <ol className="mt-6 grid gap-3 md:grid-cols-2">
          {CHECKLIST_GMB.map((item, i) => (
            <li
              key={item.titulo}
              className="flex gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00FF88]/15 text-[12px] font-semibold text-[#00FF88]"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-[14.5px] font-semibold text-white">{item.titulo}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-white/65">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-[#00FF88]/20 bg-[#00FF88]/[0.04] p-5">
          <p className="text-[13.5px] text-white/65">
            Quer o checklist aplicado no seu perfil? Enviamos um plano de ação com prioridade de
            cada ajuste para sua empresa em {local}.
          </p>
          <a
            href={waPlano}
            target="_blank"
            rel="noopener"
            onClick={() => trackWhatsAppClick({ location: "checklist_gmb", local, nicho, tipo })}
            className="rounded-full bg-[#00FF88] px-5 py-2.5 text-[13.5px] font-semibold text-black transition hover:scale-[1.03]"
          >
            Solicitar plano de ação no WhatsApp
          </a>
          <a
            href="#mapa"
            onClick={() =>
              trackInternalLinkClick({
                label: "Ver no mapa",
                destino: "#mapa",
                secao: "checklist_gmb",
                tipo,
                pagina,
              })
            }
            className="rounded-full border border-white/15 px-5 py-2.5 text-[13.5px] font-medium text-white/80 transition hover:border-[#00FF88]/50 hover:text-white"
          >
            Ver no mapa
          </a>
        </div>
      </section>

      {children}

      <div className="mx-auto max-w-6xl px-5">
        {tipo === "cidade" ? <CapturaLeadForm
          key={pagina}
          pagina={pagina}
          origem="formulario_cidade"
          cidadeInicial={local}
          nichoInicial={nicho ?? ""}
          titulo={`Quero receber clientes em ${local}`}
        /> : <DiagnosticoForm
          pagina={pagina}
          tipo={tipo}
          cidadeInicial={local}
          segmentoInicial={nicho ?? ""}
          titulo={`Peça seu diagnóstico gratuito em ${local}`}
        />}
      </div>


      <section className="mx-auto max-w-6xl px-5 py-8">
        <h2 className="text-xl font-semibold md:text-2xl">
          Perguntas frequentes sobre marketing local em {local}
        </h2>
        <div className="mt-5 space-y-3">
          {allFaq.map((item) => (
            <details
              key={item.q}
              onToggle={(event) =>
                trackFaqToggle({
                  question: item.q,
                  open: (event.currentTarget as HTMLDetailsElement).open,
                  local,
                  tipo,
                })
              }
              className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
            >
              <summary className="cursor-pointer text-[14px] font-medium text-white/85">
                {item.q}
              </summary>
              <p className="mt-2 text-[13px] leading-relaxed text-white/65">{item.a}</p>
            </details>
          ))}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </section>


      {linkGroups?.map((group) => (
        <section key={group.title} className="mx-auto max-w-6xl px-5 py-8">
          <h2 className="text-xl font-semibold md:text-2xl">{group.title}</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[12.5px] text-white/60 transition hover:border-[#00FF88]/50 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-6xl px-5 pb-16 pt-8">
        <div className="rounded-3xl border border-[#00FF88]/20 bg-[#00FF88]/[0.04] p-8 text-center">
          <h2 className="text-2xl font-semibold">Quer ser a primeira opção em {local}?</h2>
          <p className="mx-auto mt-3 max-w-xl text-[14px] text-white/60">
            Fazemos uma análise gratuita do seu perfil no Google e mostramos exatamente onde você
            está perdendo clientes para o concorrente.
          </p>
          <a
            href={waFinal}
            target="_blank"
            rel="noopener"
            onClick={() => trackWhatsAppClick({ location: "cta_final", local, nicho, tipo })}
            className="mt-6 inline-block rounded-full bg-[#00FF88] px-7 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.03]"
          >
            Quero minha análise gratuita
          </a>
        </div>
      </section>
    </SiteShell>
  );
}
