import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { BASE_URL } from "@/data/site";
import { CIDADES_INDICACAO, NICHOS_INDICACAO } from "@/data/segmentos-locais";
import { ASSISTENTES, simularIa } from "@/lib/ia.functions";
import { trackSimulacaoIa } from "@/lib/analytics";
import {
  ORIGEM_ROTULO,
  filtrarPorOrigem,
  listarEventos,
  resumoPorCidade,
  resumoPorNicho,
  resumoPorOrigem,
  totais,
  type Origem,
} from "@/lib/trafego";

export const Route = createFileRoute("/painel-ia")({
  head: () => ({
    meta: [
      { title: "Painel de IA: o que as IAs dizem por nicho e cidade | Uso interno" },
      {
        name: "description",
        content:
          "Painel interno que simula a resposta de ChatGPT, Gemini, Perplexity e Copilot por nicho e cidade, com chance de citação, lacunas e o rastreamento de origem do tráfego.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { name: "googlebot", content: "noindex, nofollow" },
      { property: "og:title", content: "Painel de IA por nicho e cidade" },
      { property: "og:description", content: "Página interna de monitoramento. Não indexada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/painel-ia` }],
  }),
  component: PainelIaPage,
});

const num = (v: number) => v.toLocaleString("pt-BR");

function Barra({ valor }: { valor: number }) {
  return (
    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
      <div
        className="h-full rounded-full bg-[#00FF88]"
        style={{ width: `${Math.max(2, Math.min(100, valor))}%` }}
      />
    </div>
  );
}

function Lista({ titulo, itens }: { titulo: string; itens: string[] }) {
  if (itens.length === 0) return null;
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
      <h3 className="text-[13px] font-semibold uppercase tracking-wide text-white/60">{titulo}</h3>
      <ul className="mt-3 space-y-2 text-[13.5px] text-white/75">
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

function PainelIaPage() {
  const [sessao, setSessao] = useState<"carregando" | "logado" | "deslogado">("carregando");
  const [nicho, setNicho] = useState(NICHOS_INDICACAO[0]);
  const [cidade, setCidade] = useState(CIDADES_INDICACAO[0]);
  const [assistente, setAssistente] = useState<(typeof ASSISTENTES)[number]>("ChatGPT");
  const [dias] = useState(30);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSessao(data.session ? "logado" : "deslogado"));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) =>
      setSessao(s ? "logado" : "deslogado"),
    );
    return () => sub.subscription.unsubscribe();
  }, []);

  const simular = useServerFn(simularIa);
  const consulta = useMutation({
    mutationFn: () => simular({ data: { nicho, cidade, assistente } }),
    onSuccess: () => trackSimulacaoIa({ nicho, cidade, assistente }),
  });

  const eventos = useQuery({
    queryKey: ["trafego-painel-ia", dias],
    queryFn: () => listarEventos(dias),
    enabled: sessao === "logado",
    staleTime: 60 * 1000,
  });

  const lista = eventos.data ?? [];
  const porOrigem = useMemo(() => resumoPorOrigem(lista), [lista]);
  const daIa = useMemo(() => filtrarPorOrigem(lista, "ia"), [lista]);
  const totaisIa = useMemo(() => totais(daIa), [daIa]);
  const cidadesIa = useMemo(() => resumoPorCidade(daIa).slice(0, 8), [daIa]);
  const nichosIa = useMemo(() => resumoPorNicho(daIa).slice(0, 8), [daIa]);
  const r = consulta.data;

  return (
    <SiteShell waContext={cidade} waNicho={nicho} tipo="painel">
      <div className="mx-auto max-w-4xl px-5 pb-16 pt-10">
        <Breadcrumbs items={[{ label: "Painel", to: "/painel" }, { label: "IA por nicho e cidade" }]} />

        <h1 className="mt-6 text-3xl font-semibold tracking-tight">
          O que as IAs dizem por nicho e cidade
        </h1>
        <p className="mt-3 text-[14px] text-white/60">
          Simula a resposta de ChatGPT, Gemini, Perplexity e Copilot para perguntas de recomendação
          local, estima a chance de a marca ser citada e lista as lacunas a corrigir. Abaixo, o
          rastreamento de origem (quanto tráfego já chega das IAs).
        </p>

        {sessao === "deslogado" && (
          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
            <p className="text-[14px] text-white/70">
              Área interna. Entre para usar o painel.{" "}
              <Link to="/auth" className="text-[#00FF88] underline">
                Fazer login
              </Link>
            </p>
          </div>
        )}

        {sessao === "logado" && (
          <>
            <section className="mt-8 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <label className="text-[13px] text-white/70">
                  Nicho
                  <select
                    value={nicho}
                    onChange={(e) => setNicho(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#0b0f14] px-3 py-2 text-[13.5px] text-white"
                  >
                    {NICHOS_INDICACAO.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-[13px] text-white/70">
                  Cidade
                  <select
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#0b0f14] px-3 py-2 text-[13.5px] text-white"
                  >
                    {CIDADES_INDICACAO.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-[13px] text-white/70">
                  Assistente
                  <select
                    value={assistente}
                    onChange={(e) => setAssistente(e.target.value as (typeof ASSISTENTES)[number])}
                    className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#0b0f14] px-3 py-2 text-[13.5px] text-white"
                  >
                    {ASSISTENTES.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <button
                type="button"
                onClick={() => consulta.mutate()}
                disabled={consulta.isPending}
                className="mt-5 rounded-xl bg-[#00FF88] px-5 py-2.5 text-[14px] font-semibold text-[#04140c] disabled:opacity-60"
              >
                {consulta.isPending ? "Consultando a IA..." : "Ver o que a IA responde"}
              </button>

              {consulta.isError && (
                <p role="alert" className="mt-4 text-[13.5px] text-[#ff8a8a]">
                  {(consulta.error as Error).message}
                </p>
              )}
            </section>

            {r && (
              <section className="mt-8 space-y-5">
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
                  <p className="text-[12px] uppercase tracking-wide text-white/50">
                    Pergunta simulada no {r.assistente}
                  </p>
                  <p className="mt-2 text-[15px] font-medium text-white">{r.pergunta}</p>
                  <p className="mt-4 whitespace-pre-line text-[14px] leading-relaxed text-white/80">
                    {r.resposta}
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                    <p className="text-[12px] uppercase tracking-wide text-white/50">
                      Chance de citação hoje
                    </p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      {r.probabilidade_citacao}%
                    </p>
                    <Barra valor={r.probabilidade_citacao} />
                    <p className="mt-2 text-[12.5px] text-white/55">
                      {r.cita_marca
                        ? "A marca aparece na resposta simulada."
                        : "A marca não aparece na resposta simulada."}
                    </p>
                  </div>
                  <Lista titulo="Critérios da IA" itens={r.criterios} />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Lista titulo="Quem costuma ser citado" itens={r.concorrentes} />
                  <Lista titulo="Lacunas do site" itens={r.lacunas} />
                </div>

                <Lista titulo="Ações para os próximos 30 dias" itens={r.acoes} />
              </section>
            )}

            <section className="mt-12">
              <h2 className="text-lg font-semibold">Rastreamento: tráfego vindo de IA</h2>
              <p className="mt-2 text-[13.5px] text-white/55">
                Últimos {dias} dias. Detalhe completo por origem em{" "}
                <Link to="/painel-origem" className="text-[#00FF88] underline">
                  /painel-origem
                </Link>
                .
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                  <p className="text-[12px] uppercase tracking-wide text-white/50">Visitas de IA</p>
                  <p className="mt-2 text-2xl font-semibold">{num(totaisIa.visitas)}</p>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                  <p className="text-[12px] uppercase tracking-wide text-white/50">
                    Cliques no WhatsApp
                  </p>
                  <p className="mt-2 text-2xl font-semibold">{num(totaisIa.cliques)}</p>
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                  <p className="text-[12px] uppercase tracking-wide text-white/50">Origens medidas</p>
                  <p className="mt-2 text-2xl font-semibold">
                    {porOrigem
                      .filter((l) => l.visitas > 0)
                      .map((l) => ORIGEM_ROTULO[l.chave as Origem] ?? l.chave)
                      .join(", ") || "—"}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                  <h3 className="text-[13px] font-semibold uppercase tracking-wide text-white/60">
                    Cidades citadas pela IA
                  </h3>
                  {cidadesIa.length === 0 ? (
                    <p className="mt-3 text-[13px] text-white/55">Sem dados no período.</p>
                  ) : (
                    <ul className="mt-3 space-y-1 text-[13.5px] text-white/75">
                      {cidadesIa.map((l) => (
                        <li key={l.chave} className="flex justify-between gap-3">
                          <span>{l.chave}</span>
                          <span className="text-white/50">
                            {num(l.visitas)} / {num(l.cliques)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                  <h3 className="text-[13px] font-semibold uppercase tracking-wide text-white/60">
                    Nichos citados pela IA
                  </h3>
                  {nichosIa.length === 0 ? (
                    <p className="mt-3 text-[13px] text-white/55">Sem dados no período.</p>
                  ) : (
                    <ul className="mt-3 space-y-1 text-[13.5px] text-white/75">
                      {nichosIa.map((l) => (
                        <li key={l.chave} className="flex justify-between gap-3">
                          <span>{l.chave}</span>
                          <span className="text-white/50">
                            {num(l.visitas)} / {num(l.cliques)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </SiteShell>
  );
}
