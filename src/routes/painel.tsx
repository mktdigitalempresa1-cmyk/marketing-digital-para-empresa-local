import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { getAuditoriaSeo, getRelatorioMensal } from "@/lib/painel.functions";

export const Route = createFileRoute("/painel")({
  head: () => ({
    meta: [
      { title: "Painel de SEO e relatórios | Uso interno" },
      {
        name: "description",
        content:
          "Painel interno com relatório mensal do Search Console e auditoria automática de canônicas, sitemap e robots.txt.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { name: "googlebot", content: "noindex, nofollow" },
      { property: "og:title", content: "Painel de SEO e relatórios" },
      { property: "og:description", content: "Página interna de monitoramento. Não indexada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PainelPage,
});

const pct = (v: number) => `${(v * 100).toFixed(1)}%`;
const num = (v: number) => v.toLocaleString("pt-BR");
const data = (v?: string) => (v ? new Date(v).toLocaleDateString("pt-BR") : "—");

function Delta({ atual, anterior, inverso = false }: { atual: number; anterior: number; inverso?: boolean }) {
  if (!anterior) return <span className="text-white/40">—</span>;
  const variacao = ((atual - anterior) / anterior) * 100;
  const bom = inverso ? variacao < 0 : variacao > 0;
  return (
    <span className={bom ? "text-[#00FF88]" : "text-[#FF8A80]"}>
      {variacao > 0 ? "+" : ""}
      {variacao.toFixed(1)}%
    </span>
  );
}

function Card({ titulo, valor, rodape }: { titulo: string; valor: string; rodape: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
      <p className="text-[12px] uppercase tracking-wide text-white/50">{titulo}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{valor}</p>
      <p className="mt-1 text-[12.5px] text-white/55">{rodape}</p>
    </div>
  );
}

function StatusTag({ status }: { status: "ok" | "alerta" | "erro" }) {
  const cor =
    status === "ok"
      ? "border-[#00FF88]/40 text-[#00FF88]"
      : status === "alerta"
        ? "border-[#D4AF37]/50 text-[#D4AF37]"
        : "border-[#FF8A80]/50 text-[#FF8A80]";
  const rotulo = status === "ok" ? "OK" : status === "alerta" ? "Atenção" : "Erro";
  return (
    <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold ${cor}`}>
      {rotulo}
    </span>
  );
}

function PainelPage() {
  const fetchRelatorio = useServerFn(getRelatorioMensal);
  const fetchAuditoria = useServerFn(getAuditoriaSeo);

  const relatorio = useQuery({
    queryKey: ["painel", "relatorio", 30],
    queryFn: () => fetchRelatorio({ data: { dias: 30 } }),
    staleTime: 30 * 60 * 1000,
    retry: false,
  });

  const auditoria = useQuery({
    queryKey: ["painel", "auditoria"],
    queryFn: () => fetchAuditoria(),
    staleTime: 15 * 60 * 1000,
    retry: false,
  });

  return (
    <SiteShell waContext="painel interno" tipo="painel">
      <main className="mx-auto max-w-6xl px-5 py-10">
        <Breadcrumbs items={[{ label: "Painel de SEO" }]} />
        <h1 className="mt-4 text-2xl font-semibold md:text-3xl">
          Painel de SEO: relatório mensal e auditoria técnica
        </h1>
        <p className="mt-3 max-w-3xl text-[14px] text-white/60">
          Página interna (noindex) com os números do Google Search Console dos últimos 30 dias
          comparados aos 30 anteriores, e checagens automáticas de canônicas, sitemap e robots.txt.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/painel-leads"
            className="inline-block rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium text-white/80 transition-colors hover:border-[#00FF88]/50 hover:text-[#00FF88]"
          >
            Ver leads por cidade e nicho →
          </Link>
          <Link
            to="/painel-trafego"
            className="inline-block rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium text-white/80 transition-colors hover:border-[#00FF88]/50 hover:text-[#00FF88]"
          >
            Ver visitas e cliques no CTA →
          </Link>
        </div>

        {/* ---------------- Relatório mensal ---------------- */}
        <section className="mt-10" aria-labelledby="relatorio">
          <h2 id="relatorio" className="text-xl font-semibold">
            Relatório mensal (Search Console)
          </h2>

          {relatorio.isLoading && (
            <p className="mt-4 text-[13.5px] text-white/55">Carregando dados do Search Console…</p>
          )}

          {relatorio.isError && (
            <p className="mt-4 rounded-2xl border border-[#FF8A80]/40 bg-[#FF8A80]/[0.06] p-4 text-[13.5px] text-white/75">
              {(relatorio.error as Error).message}
            </p>
          )}

          {relatorio.data?.status === "selection_required" && (
            <div className="mt-4 rounded-2xl border border-[#D4AF37]/40 bg-white/[0.02] p-4 text-[13.5px] text-white/75">
              <p>Há mais de uma propriedade verificada cobrindo este site:</p>
              <ul className="mt-2 list-disc pl-5">
                {relatorio.data.candidates.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="mt-2 text-white/55">
                Me diga qual delas devo usar no painel para eu fixar essa escolha.
              </p>
            </div>
          )}

          {relatorio.data?.status === "ok" && (
            <RelatorioBloco relatorio={relatorio.data.relatorio} />
          )}
        </section>

        {/* ---------------- Auditoria ---------------- */}
        <section className="mt-12" aria-labelledby="auditoria">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="auditoria" className="text-xl font-semibold">
              Auditoria automática de SEO técnico
            </h2>
            <button
              type="button"
              onClick={() => auditoria.refetch()}
              className="rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium text-white/80 transition-colors hover:border-[#00FF88]/50 hover:text-[#00FF88]"
            >
              Rodar checagem agora
            </button>
          </div>

          {auditoria.isFetching && (
            <p className="mt-4 text-[13.5px] text-white/55">Checando páginas em produção…</p>
          )}
          {auditoria.isError && (
            <p className="mt-4 rounded-2xl border border-[#FF8A80]/40 bg-[#FF8A80]/[0.06] p-4 text-[13.5px] text-white/75">
              {(auditoria.error as Error).message}
            </p>
          )}

          {auditoria.data && (
            <>
              <ul className="mt-5 space-y-2">
                {auditoria.data.checagens.map((c) => (
                  <li
                    key={c.nome}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4"
                  >
                    <div>
                      <p className="text-[14px] font-medium text-white/85">{c.nome}</p>
                      <p className="mt-1 text-[13px] text-white/60">{c.detalhe}</p>
                    </div>
                    <StatusTag status={c.status} />
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[12.5px] text-white/45">
                Checagem gerada em {new Date(auditoria.data.geradoEm).toLocaleString("pt-BR")}. As
                páginas são lidas do domínio publicado, então publique o projeto antes de validar
                correções.
              </p>
            </>
          )}
        </section>
      </main>
    </SiteShell>
  );
}

function RelatorioBloco({
  relatorio,
}: {
  relatorio: Extract<Awaited<ReturnType<typeof getRelatorioMensal>>, { status: "ok" }>["relatorio"];
}) {
  const { totais: t, totaisAnterior: a } = relatorio;
  return (
    <>
      <p className="mt-3 text-[12.5px] text-white/50">
        Propriedade {relatorio.siteUrl} · {relatorio.periodo.startDate} a {relatorio.periodo.endDate}{" "}
        (comparado a {relatorio.periodoAnterior.startDate} – {relatorio.periodoAnterior.endDate})
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card titulo="Cliques" valor={num(t.clicks)} rodape={<Delta atual={t.clicks} anterior={a.clicks} />} />
        <Card
          titulo="Impressões"
          valor={num(t.impressions)}
          rodape={<Delta atual={t.impressions} anterior={a.impressions} />}
        />
        <Card titulo="CTR" valor={pct(t.ctr)} rodape={<Delta atual={t.ctr} anterior={a.ctr} />} />
        <Card
          titulo="Posição média"
          valor={t.position ? t.position.toFixed(1) : "—"}
          rodape={<Delta atual={t.position} anterior={a.position} inverso />}
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
          <h3 className="text-[15px] font-semibold text-[#00FF88]">Principais consultas</h3>
          {relatorio.consultas.length === 0 ? (
            <p className="mt-3 text-[13px] text-white/55">Sem dados reportados no período.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {relatorio.consultas.slice(0, 15).map((c) => (
                <li key={c.termo} className="flex justify-between gap-3 text-[13px] text-white/70">
                  <span className="truncate">{c.termo}</span>
                  <span className="shrink-0 text-white/50">
                    {num(c.clicks)} cl · {num(c.impressions)} imp · pos {c.position.toFixed(1)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
          <h3 className="text-[15px] font-semibold text-[#00FF88]">Páginas com mais desempenho</h3>
          {relatorio.paginas.length === 0 ? (
            <p className="mt-3 text-[13px] text-white/55">Sem dados reportados no período.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {relatorio.paginas.slice(0, 15).map((p) => (
                <li key={p.url} className="flex justify-between gap-3 text-[13px] text-white/70">
                  <span className="truncate">{p.url.replace(/^https?:\/\/[^/]+/, "") || "/"}</span>
                  <span className="shrink-0 text-white/50">
                    {num(p.clicks)} cl · {num(p.impressions)} imp
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
          <h3 className="text-[15px] font-semibold text-[#00FF88]">Status do sitemap</h3>
          {relatorio.sitemap ? (
            <ul className="mt-3 space-y-1.5 text-[13px] text-white/65">
              <li>Arquivo: {relatorio.sitemap.path}</li>
              <li>URLs enviadas: {relatorio.sitemap.urlsEnviadas ?? "—"}</li>
              <li>Último envio: {data(relatorio.sitemap.lastSubmitted)}</li>
              <li>Última leitura do Google: {data(relatorio.sitemap.lastDownloaded)}</li>
              <li>
                Erros: {relatorio.sitemap.erros} · Avisos: {relatorio.sitemap.avisos}
              </li>
            </ul>
          ) : (
            <p className="mt-3 text-[13px] text-white/55">
              Sem status de sitemap para esta propriedade.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
          <h3 className="text-[15px] font-semibold text-[#00FF88]">Google Analytics (GA4)</h3>
          <p className="mt-3 text-[13px] text-white/65">
            Propriedade ativa no site: <strong>{relatorio.ga.measurementId}</strong>. Eventos
            enviados: page_view, whatsapp_click, form_start, form_submit, faq_toggle e
            internal_link_click.
          </p>
          <a
            href="https://analytics.google.com/analytics/web/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-[13px] font-medium text-[#00FF88] hover:underline"
          >
            Abrir relatórios do GA4 →
          </a>
          <p className="mt-2 text-[12.5px] text-white/45">
            Os totais de sessões e conversões ficam no GA4: a API de relatórios do Analytics não é
            exposta pela conexão atual, apenas o envio de eventos.
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={`https://search.google.com/search-console/performance/search-analytics?resource_id=${encodeURIComponent(relatorio.siteUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium text-white/80 hover:border-[#00FF88]/50 hover:text-[#00FF88]"
        >
          Abrir Search Console
        </a>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium text-white/80 hover:border-[#00FF88]/50 hover:text-[#00FF88]"
        >
          Exportar/imprimir relatório
        </button>
      </div>
    </>
  );
}
