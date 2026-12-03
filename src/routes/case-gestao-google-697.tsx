import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell, Breadcrumbs, WhatsAppIcon } from "@/components/SiteShell";
import TrafegoTracker from "@/components/TrafegoTracker";
import { BASE_URL, BRAND, OG_IMAGE, waMsgLink } from "@/data/site";
import { CASE_697 } from "@/data/case-697";

const PATH = "/case-gestao-google-697";
const TITULO = CASE_697.confirmado
  ? `Case real: ${CASE_697.segmento} em ${CASE_697.cidade} com gestão de R$ 697`
  : "Case real da gestão Google Meu Negócio R$ 697 | Antes e depois";
const DESCRICAO = CASE_697.confirmado
  ? `Antes e depois de ligações e contatos pelo Google de ${CASE_697.empresa} (${CASE_697.cidade}) durante ${CASE_697.periodo} de gestão do perfil no plano de R$ 697/mês.`
  : "Como funciona a gestão de Google Meu Negócio de R$ 697/mês: auditoria do perfil, publicações, avaliações, página local e rastreamento de ligações e WhatsApp.";

export const Route = createFileRoute("/case-gestao-google-697")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRICAO },
      ...(CASE_697.confirmado
        ? []
        : [
            { name: "robots", content: "noindex, follow" },
            { name: "googlebot", content: "noindex, follow" },
          ]),
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESCRICAO },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `${BASE_URL}${PATH}` },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITULO },
      { name: "twitter:description", content: DESCRICAO },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}${PATH}` }],
    scripts: CASE_697.confirmado
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: TITULO,
              description: DESCRICAO,
              url: `${BASE_URL}${PATH}`,
              author: { "@type": "Organization", name: BRAND },
              publisher: { "@type": "Organization", name: BRAND },
              about: {
                "@type": "Service",
                name: "Gestão de Google Meu Negócio",
                areaServed: CASE_697.cidade,
              },
            }),
          },
        ]
      : [],
  }),
  component: CasePage,
});

function Bloco({ titulo, itens }: { titulo: string; itens: readonly string[] }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
      <h2 className="text-lg font-semibold">{titulo}</h2>
      <ul className="mt-4 space-y-2 text-[14px] text-white/70">
        {itens.map((i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden="true" className="text-[#00FF88]">
              •
            </span>
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CasePage() {
  const wa = waMsgLink(
    "Olá! Vi o case da gestão de R$ 697 e quero saber quanto a minha empresa pode receber de ligações pelo Google.",
    {
      secao: "case_697",
      ancora: "#cta-case",
      tipo: "case",
      pagina: PATH,
      local: CASE_697.confirmado ? CASE_697.cidade : "Campinas",
    },
  );

  return (
    <SiteShell waContext={CASE_697.confirmado ? CASE_697.cidade : "Campinas"} tipo="case">
      <TrafegoTracker grupo="vendas" cidade={CASE_697.cidade || "Campinas"} />

      <article className="mx-auto max-w-3xl px-5 pb-20 pt-10">
        <Breadcrumbs items={[{ label: "Case da gestão R$ 697" }]} />

        <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
          {CASE_697.confirmado
            ? `${CASE_697.empresa}: antes e depois de ligações com a gestão de R$ 697/mês`
            : "Gestão Google Meu Negócio R$ 697/mês: o método e como o resultado é medido"}
        </h1>

        <p className="mt-4 text-[15px] leading-relaxed text-white/70">
          {CASE_697.confirmado
            ? `${CASE_697.segmento} em ${CASE_697.cidade}. Período analisado: ${CASE_697.periodo}. Todos os números abaixo saem do próprio painel do cliente (Google Perfil da Empresa e Search Console) — nada é estimativa nossa.`
            : "Esta página mostra exatamente o que é feito no plano de R$ 697/mês e de onde vem cada número de ligação e contato. Os resultados de um cliente específico são publicados aqui somente com autorização por escrito e com o print do painel dele — por isso você não vê números inventados."}
        </p>

        {CASE_697.confirmado && CASE_697.resultados.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold">Antes e depois</h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-white/[0.07]">
              <table className="w-full text-left text-[13.5px]">
                <thead className="bg-white/[0.03] text-white/60">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Métrica
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Antes
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Depois
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {CASE_697.resultados.map((r) => (
                    <tr key={r.metrica} className="border-t border-white/[0.06]">
                      <td className="px-4 py-3 text-white/80">
                        {r.metrica}
                        {r.nota && <span className="block text-[12.5px] text-white/50">{r.nota}</span>}
                      </td>
                      <td className="px-4 py-3 text-white/60">{r.antes}</td>
                      <td className="px-4 py-3 font-semibold text-[#00FF88]">{r.depois}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {CASE_697.fontes.length > 0 && (
              <p className="mt-3 text-[12.5px] text-white/50">
                Fonte: {CASE_697.fontes.join(" · ")}
              </p>
            )}
          </section>
        )}

        <div className="mt-10 grid gap-5">
          <Bloco titulo="Situação inicial auditada" itens={CASE_697.cenarioInicial} />
          <Bloco titulo="O que é executado no plano de R$ 697/mês" itens={CASE_697.execucao} />
        </div>

        {CASE_697.depoimento && (
          <blockquote className="mt-10 rounded-2xl border border-[#00FF88]/25 bg-[#00FF88]/[0.04] p-6">
            <p className="text-[15px] italic text-white/85">“{CASE_697.depoimento.texto}”</p>
            <footer className="mt-3 text-[13px] text-white/60">— {CASE_697.depoimento.autor}</footer>
          </blockquote>
        )}

        <section className="mt-12 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
          <h2 className="text-lg font-semibold">Quer o mesmo diagnóstico na sua empresa?</h2>
          <p className="mt-2 text-[14px] text-white/65">
            Mando o antes (como seu perfil está hoje) e o plano dos primeiros 30 dias, com a projeção
            de ligações baseada nas buscas reais da sua cidade e do seu nicho.
          </p>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#00FF88] px-6 py-3 text-[14.5px] font-semibold text-[#06140C] transition hover:brightness-110"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Falar no WhatsApp agora
          </a>
          <p className="mt-5 text-[13.5px] text-white/55">
            Veja também a{" "}
            <Link to="/gestao-google-meu-negocio-campinas-geo" className="text-[#00FF88] underline">
              página completa do plano de R$ 697/mês
            </Link>{" "}
            e as{" "}
            <Link to="/depoimentos" className="text-[#00FF88] underline">
              provas e depoimentos
            </Link>
            .
          </p>
        </section>
      </article>
    </SiteShell>
  );
}
