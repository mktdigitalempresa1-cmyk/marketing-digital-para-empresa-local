import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { BASE_URL } from "@/data/site";
import {
  ORIGEM_ROTULO,
  filtrarPorOrigem,
  listarEventos,
  resumoPorCidade,
  resumoPorNicho,
  resumoPorOrigem,
  resumoPorPagina,
  resumoPorReferrer,
  totais,
  type LinhaResumo,
  type Origem,
} from "@/lib/trafego";

export const Route = createFileRoute("/painel-origem")({
  head: () => ({
    meta: [
      { title: "Painel de origem: IA e rede de pesquisa | Uso interno" },
      {
        name: "description",
        content:
          "Painel interno com a origem dos cliques e visitas: IA de busca, rede de pesquisa, redes sociais e direto, com detalhe por cidade e nicho.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { name: "googlebot", content: "noindex, nofollow" },
      { property: "og:title", content: "Painel de origem de tráfego" },
      { property: "og:description", content: "Página interna de monitoramento. Não indexada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/painel-origem` }],
  }),
  component: PainelOrigemPage,
});

const num = (v: number) => v.toLocaleString("pt-BR");
const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

const ORIGENS: Origem[] = ["ia", "busca", "social", "direto", "outro"];

function Card({ titulo, valor, rodape }: { titulo: string; valor: string; rodape: string }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
      <p className="text-[12px] uppercase tracking-wide text-white/50">{titulo}</p>
      <p className="mt-2 text-2xl font-semibold text-white">{valor}</p>
      <p className="mt-1 text-[12.5px] text-white/55">{rodape}</p>
    </div>
  );
}

function Tabela({
  titulo,
  rotulo,
  linhas,
  formatar,
  vazio = "Sem dados no período selecionado.",
}: {
  titulo: string;
  rotulo: string;
  linhas: LinhaResumo[];
  formatar?: (chave: string) => string;
  vazio?: string;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold">{titulo}</h2>
      {linhas.length === 0 ? (
        <p className="mt-3 text-[13.5px] text-white/55">{vazio}</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/[0.07]">
          <table className="w-full text-left text-[13px]">
            <thead className="bg-white/[0.03] text-white/60">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">
                  {rotulo}
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Visitas
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Cliques no WhatsApp
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Taxa
                </th>
              </tr>
            </thead>
            <tbody>
              {linhas.slice(0, 50).map((l) => (
                <tr key={l.chave} className="border-t border-white/[0.06]">
                  <td className="px-4 py-3 text-white/80">
                    {formatar ? formatar(l.chave) : l.chave}
                  </td>
                  <td className="px-4 py-3 text-right text-white/70">{num(l.visitas)}</td>
                  <td className="px-4 py-3 text-right text-[#00FF88]">{num(l.cliques)}</td>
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

function PainelOrigemPage() {
  const [sessao, setSessao] = useState<"carregando" | "logado" | "deslogado">("carregando");
  const [dias, setDias] = useState(30);
  const [origem, setOrigem] = useState<Origem>("ia");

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
    queryKey: ["trafego-origem", dias],
    queryFn: () => listarEventos(dias),
    enabled: sessao === "logado",
    staleTime: 60 * 1000,
  });

  const lista = eventos.data ?? [];
  const porOrigem = useMemo(() => resumoPorOrigem(lista), [lista]);
  const selecionados = useMemo(() => filtrarPorOrigem(lista, origem), [lista, origem]);
  const geral = useMemo(() => totais(selecionados), [selecionados]);
  const cidades = useMemo(() => resumoPorCidade(selecionados), [selecionados]);
  const nichos = useMemo(() => resumoPorNicho(selecionados), [selecionados]);
  const paginas = useMemo(() => resumoPorPagina(selecionados), [selecionados]);
  const fontes = useMemo(() => resumoPorReferrer(selecionados), [selecionados]);

  const linhaDe = (o: Origem) => porOrigem.find((l) => l.chave === o);
  const ia = linhaDe("ia");
  const busca = linhaDe("busca");

  return (
    <SiteShell waContext="Campinas" tipo="painel">
      <div className="mx-auto max-w-4xl px-5 pb-16 pt-10">
        <Breadcrumbs items={[{ label: "Painel", to: "/painel" }, { label: "Origem do tráfego" }]} />

        <h1 className="mt-6 text-3xl font-semibold tracking-tight">
          Origem: IA de busca x rede de pesquisa
        </h1>
        <p className="mt-3 text-[14px] text-white/60">
          Mostra de onde vêm as visitas e os cliques no WhatsApp — assistentes de IA (ChatGPT,
          Gemini, Perplexity, Copilot, Claude), rede de pesquisa (Google, Bing), redes sociais e
          acesso direto — com detalhe por cidade e por nicho.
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
                    titulo="Cliques de IA"
                    valor={num(ia?.cliques ?? 0)}
                    rodape={`${num(ia?.visitas ?? 0)} visitas de assistentes de IA`}
                  />
                  <Card
                    titulo="Cliques da rede de pesquisa"
                    valor={num(busca?.cliques ?? 0)}
                    rodape={`${num(busca?.visitas ?? 0)} visitas de buscadores`}
                  />
                  <Card
                    titulo="Taxa de clique (IA)"
                    valor={ia?.visitas ? pct(ia.taxa) : "—"}
                    rodape="Cliques no WhatsApp / visitas"
                  />
                  <Card
                    titulo="Taxa de clique (busca)"
                    valor={busca?.visitas ? pct(busca.taxa) : "—"}
                    rodape="Cliques no WhatsApp / visitas"
                  />
                </div>

                <Tabela
                  titulo="Todas as origens"
                  rotulo="Origem"
                  linhas={porOrigem}
                  formatar={(c) => ORIGEM_ROTULO[c as Origem] ?? c}
                />

                <div className="mt-12 flex flex-wrap gap-2">
                  {ORIGENS.map((o) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => setOrigem(o)}
                      className={`rounded-full border px-4 py-2 text-[13px] transition ${
                        origem === o
                          ? "border-[#00FF88]/60 text-[#00FF88]"
                          : "border-white/15 text-white/65 hover:border-white/30"
                      }`}
                    >
                      {ORIGEM_ROTULO[o]}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-[13px] text-white/55">
                  Origem selecionada: <strong className="text-white/80">{ORIGEM_ROTULO[origem]}</strong> —{" "}
                  {num(geral.visitas)} visitas e {num(geral.cliques)} cliques nos últimos {dias} dias.
                </p>

                <Tabela titulo="Cidades apontadas" rotulo="Cidade (slug)" linhas={cidades} />
                <Tabela titulo="Nichos apontados" rotulo="Nicho" linhas={nichos} />
                <Tabela titulo="Páginas de entrada" rotulo="URL" linhas={paginas} />
                <Tabela titulo="Fontes exatas (domínio de origem)" rotulo="Domínio" linhas={fontes} />

                <p className="mt-10 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 text-[13px] leading-relaxed text-white/55">
                  Observação metodológica: o AI Overviews do Google envia referência de google.com,
                  então parte do tráfego gerado por IA do Google aparece em “Rede de pesquisa”.
                  Cliques em assistentes que abrem o link sem referência (alguns apps de ChatGPT e
                  Gemini no celular) caem em “Direto / sem referência”.
                </p>
              </>
            )}
          </>
        )}

        <div className="mt-12 border-t border-white/[0.07] pt-6 text-[13.5px]">
          <Link to="/painel-trafego" className="text-white/60 hover:text-[#00FF88]">
            Painel de visitas e CTA
          </Link>
          <span className="px-2 text-white/25">·</span>
          <Link to="/painel-leads" className="text-white/60 hover:text-[#00FF88]">
            Painel de leads
          </Link>
          <span className="px-2 text-white/25">·</span>
          <Link to="/painel" className="text-white/60 hover:text-[#00FF88]">
            Painel de SEO
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
