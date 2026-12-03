import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { BASE_URL } from "@/data/site";
import {
  GRUPO_ROTULO,
  listarEventos,
  resumoPorCidade,
  resumoPorGrupo,
  resumoPorNicho,
  resumoPorPagina,
  totais,
  type EventoTrafego,
  type LinhaResumo,
} from "@/lib/trafego";

export const Route = createFileRoute("/painel-campanhas")({
  head: () => ({
    meta: [
      { title: "Painel de campanhas: o que mais gera WhatsApp | Uso interno" },
      {
        name: "description",
        content:
          "Painel interno que ranqueia artigos, segmentos e cidades pelo número de cliques no WhatsApp, para priorizar o conteúdo que mais vende.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { name: "googlebot", content: "noindex, nofollow" },
      { property: "og:title", content: "Painel de campanhas" },
      { property: "og:description", content: "Página interna de monitoramento. Não indexada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/painel-campanhas` }],
  }),
  component: PainelCampanhasPage,
});

const num = (v: number) => v.toLocaleString("pt-BR");
const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

/** Ordena pelo que interessa nesta tela: cliques no WhatsApp primeiro. */
function porCliques(linhas: LinhaResumo[]) {
  return [...linhas]
    .filter((l) => l.cliques > 0 || l.visitas > 0)
    .sort((a, b) => b.cliques - a.cliques || b.visitas - a.visitas);
}

function Card({ titulo, valor, rodape }: { titulo: string; valor: string; rodape: string }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
      <p className="text-[12px] uppercase tracking-wide text-white/50">{titulo}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{valor}</p>
      <p className="mt-1 text-[12.5px] text-white/55">{rodape}</p>
    </div>
  );
}

function Ranking({
  titulo,
  rotulo,
  descricao,
  linhas,
  formatar,
}: {
  titulo: string;
  rotulo: string;
  descricao?: string;
  linhas: LinhaResumo[];
  formatar?: (chave: string) => string;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold">{titulo}</h2>
      {descricao && <p className="mt-2 text-[13.5px] text-white/55">{descricao}</p>}
      {linhas.length === 0 ? (
        <p className="mt-3 text-[13.5px] text-white/55">Sem cliques registrados no período.</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/[0.07]">
          <table className="w-full text-left text-[13px]">
            <thead className="bg-white/[0.03] text-white/60">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  #
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  {rotulo}
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Cliques no WhatsApp
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Visitantes
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Taxa
                </th>
              </tr>
            </thead>
            <tbody>
              {linhas.slice(0, 30).map((l, i) => (
                <tr key={l.chave} className="border-t border-white/[0.06]">
                  <td className="px-4 py-3 text-white/40">{i + 1}</td>
                  <td className="px-4 py-3 text-white/80">
                    {formatar ? formatar(l.chave) : l.chave}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-[#00FF88]">
                    {num(l.cliques)}
                  </td>
                  <td className="px-4 py-3 text-right text-white/70">{num(l.visitas)}</td>
                  <td className="px-4 py-3 text-right text-white/60">
                    {l.visitas ? pct(l.taxa) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function PainelCampanhasPage() {
  const [sessao, setSessao] = useState<"carregando" | "logado" | "deslogado">("carregando");
  const [dias, setDias] = useState(30);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessao(data.session ? "logado" : "deslogado");
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) =>
      setSessao(s ? "logado" : "deslogado"),
    );
    return () => sub.subscription.unsubscribe();
  }, []);

  const eventos = useQuery({
    queryKey: ["campanhas", dias],
    queryFn: () => listarEventos(dias),
    enabled: sessao === "logado",
    staleTime: 60 * 1000,
  });

  const lista: EventoTrafego[] = eventos.data ?? [];
  const geral = useMemo(() => totais(lista), [lista]);

  const artigos = useMemo(
    () =>
      porCliques(
        resumoPorPagina(lista.filter((e) => e.grupo === "artigo" || e.grupo === "artigo_local")),
      ),
    [lista],
  );
  const vendas = useMemo(
    () =>
      porCliques(
        resumoPorPagina(
          lista.filter(
            (e) => e.grupo === "vendas" || e.grupo === "industria" || e.grupo === "servico",
          ),
        ),
      ),
    [lista],
  );
  const segmentos = useMemo(() => porCliques(resumoPorNicho(lista)), [lista]);
  const cidades = useMemo(() => porCliques(resumoPorCidade(lista)), [lista]);
  const grupos = useMemo(() => porCliques(resumoPorGrupo(lista)), [lista]);

  const topArtigo = artigos[0];
  const topSegmento = segmentos[0];
  const topCidade = cidades[0];

  return (
    <SiteShell waContext="Campinas" tipo="painel">
      <div className="mx-auto max-w-4xl px-5 pb-16 pt-10">
        <Breadcrumbs items={[{ label: "Painel", to: "/painel" }, { label: "Campanhas" }]} />

        <h1 className="mt-6 text-3xl font-semibold tracking-tight">
          Campanhas: o que mais gera WhatsApp
        </h1>
        <p className="mt-3 text-[14px] text-white/60">
          Ranking por cliques no botão de WhatsApp: qual artigo, qual segmento e qual cidade estão
          realmente trazendo conversa. Use o topo da lista para decidir onde investir mais conteúdo
          e onde ajustar a oferta.
        </p>

        {sessao === "deslogado" && (
          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
            <p className="text-[14px] text-white/70">
              Área interna. Entre para ver os números.{" "}
              <Link to="/auth" className="text-[#00FF88] underline">
                Fazer login
              </Link>
            </p>
          </div>
        )}

        {sessao === "logado" && (
          <>
            <div className="mt-6 flex flex-wrap gap-2">
              {[7, 30, 90].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDias(d)}
                  className={`rounded-full border px-4 py-2 text-[13px] transition ${
                    dias === d
                      ? "border-[#00FF88]/60 text-[#00FF88]"
                      : "border-white/15 text-white/65 hover:border-white/30"
                  }`}
                >
                  {d} dias
                </button>
              ))}
            </div>

            {eventos.isLoading && <p className="mt-8 text-[14px] text-white/55">Carregando…</p>}
            {eventos.isError && (
              <p className="mt-8 text-[14px] text-[#FF8A80]">{(eventos.error as Error).message}</p>
            )}

            {eventos.isSuccess && (
              <>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <Card
                    titulo="Cliques no WhatsApp"
                    valor={num(geral.cliques)}
                    rodape={`Últimos ${dias} dias · taxa ${geral.visitas ? pct(geral.taxa) : "—"}`}
                  />
                  <Card
                    titulo="Artigo que mais vende"
                    valor={topArtigo ? num(topArtigo.cliques) : "—"}
                    rodape={topArtigo ? topArtigo.chave : "Sem cliques em artigos"}
                  />
                  <Card
                    titulo="Segmento campeão"
                    valor={topSegmento ? num(topSegmento.cliques) : "—"}
                    rodape={topSegmento ? topSegmento.chave : "Sem cliques com nicho marcado"}
                  />
                  <Card
                    titulo="Cidade campeã"
                    valor={topCidade ? num(topCidade.cliques) : "—"}
                    rodape={topCidade ? topCidade.chave : "Sem cliques com cidade marcada"}
                  />
                </div>

                <Ranking
                  titulo="Artigos que mais geram WhatsApp"
                  rotulo="Artigo"
                  descricao="Inclui blog nacional e artigos por cidade. Dobre o conteúdo parecido com os primeiros da lista."
                  linhas={artigos}
                />
                <Ranking
                  titulo="Segmentos (nichos) que mais convertem"
                  rotulo="Segmento"
                  descricao="Nicho marcado na página onde o clique aconteceu."
                  linhas={segmentos}
                />
                <Ranking
                  titulo="Cidades que mais convertem"
                  rotulo="Cidade"
                  linhas={cidades}
                />
                <Ranking
                  titulo="Páginas de vendas e serviços"
                  rotulo="Página"
                  linhas={vendas}
                />
                <Ranking
                  titulo="Visão geral por tipo de página"
                  rotulo="Grupo"
                  linhas={grupos}
                  formatar={(c) => GRUPO_ROTULO[c] ?? c}
                />
              </>
            )}
          </>
        )}

        <div className="mt-12 border-t border-white/[0.07] pt-6 text-[13.5px]">
          <Link to="/painel-trafego" className="text-white/60 hover:text-[#00FF88]">
            Rastreamento de visitas
          </Link>
          <span className="px-2 text-white/25">·</span>
          <Link to="/painel-origem" className="text-white/60 hover:text-[#00FF88]">
            Origem (IA e busca)
          </Link>
          <span className="px-2 text-white/25">·</span>
          <Link to="/painel-leads" className="text-white/60 hover:text-[#00FF88]">
            Leads
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
