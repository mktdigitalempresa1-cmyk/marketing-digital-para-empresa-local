import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { SiteShell, Breadcrumbs } from "@/components/SiteShell";
import { BASE_URL } from "@/data/site";
import {
  atualizarLead,
  ga4EventoUrl,
  listarLeads,
  STATUS_LEAD,
  STATUS_ROTULO,
  type Lead,
  type StatusLead,
} from "@/lib/leads";

export const Route = createFileRoute("/painel-leads")({
  head: () => ({
    meta: [
      { title: "Painel de leads por cidade e nicho | Uso interno" },
      {
        name: "description",
        content:
          "Painel interno de leads do Diagnóstico Grátis, filtrado por cidade (city_slug) e nicho, com status do contato e link para o evento no GA4.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { name: "googlebot", content: "noindex, nofollow" },
      { property: "og:title", content: "Painel de leads por cidade e nicho" },
      { property: "og:description", content: "Página interna de gestão de leads. Não indexada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    // Canônica autorreferente: o Google entende que a área é própria e não a
    // trata como duplicata de outra página do site.
    links: [{ rel: "canonical", href: `${BASE_URL}/painel-leads` }],
  }),
  component: PainelLeadsPage,
});

function PainelLeadsPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [sessao, setSessao] = useState<"carregando" | "logado" | "deslogado" | "negado">("carregando");

  const [cidade, setCidade] = useState("todas");
  const [nicho, setNicho] = useState("todos");
  const [status, setStatus] = useState("todos");
  const [busca, setBusca] = useState("");

  useEffect(() => {
    let ativo = true;
    let versao = 0;
    async function verificar() {
      const atual = ++versao;
      setSessao("carregando");
      await queryClient.cancelQueries({ queryKey: ["leads"] });
      queryClient.removeQueries({ queryKey: ["leads"] });
      const { data, error } = await supabase.auth.getUser();
      if (!ativo || atual !== versao) return;
      if (error || !data.user) {
        setSessao("deslogado");
        return;
      }
      const papel = await supabase.rpc("has_role", { _user_id: data.user.id, _role: "admin" });
      if (ativo && atual === versao) setSessao(!papel.error && papel.data === true ? "logado" : "negado");
    }
    void verificar();
    const { data: sub } = supabase.auth.onAuthStateChange((evento) => {
      if (evento === "SIGNED_IN" || evento === "SIGNED_OUT" || evento === "USER_UPDATED") {
        queueMicrotask(() => { if (ativo) void verificar(); });
      }
    });
    return () => { ativo = false; sub.subscription.unsubscribe(); };
  }, [queryClient]);

  const leads = useQuery({
    queryKey: ["leads"],
    queryFn: listarLeads,
    enabled: sessao === "logado",
    staleTime: 60 * 1000,
  });

  const salvar = useMutation({
    mutationFn: (v: { id: string; status?: string; observacoes?: string }) =>
      atualizarLead(v.id, { status: v.status, observacoes: v.observacoes }),
    onSuccess: () => {
      toast.success("Lead atualizado.");
      void queryClient.invalidateQueries({ queryKey: ["leads"] });
    },
    onError: (e) => toast.error((e as Error).message),
  });

  const todos = leads.data ?? [];

  const cidades = useMemo(
    () => Array.from(new Set(todos.map((l) => l.city_slug).filter(Boolean))).sort(),
    [todos],
  );
  const nichos = useMemo(
    () => Array.from(new Set(todos.map((l) => l.nicho).filter(Boolean))).sort(),
    [todos],
  );

  const filtrados = useMemo(
    () =>
      todos.filter(
        (l) =>
          (cidade === "todas" || l.city_slug === cidade) &&
          (nicho === "todos" || l.nicho === nicho) &&
          (status === "todos" || l.status === status) &&
          (busca.trim() === "" ||
            `${l.nome} ${l.empresa} ${l.cidade} ${l.whatsapp} ${l.email}`
              .toLowerCase()
              .includes(busca.trim().toLowerCase())),
      ),
    [todos, cidade, nicho, status, busca],
  );

  const porStatus = useMemo(() => {
    const mapa: Record<string, number> = {};
    for (const l of filtrados) mapa[l.status] = (mapa[l.status] ?? 0) + 1;
    return mapa;
  }, [filtrados]);

  if (sessao === "carregando") {
    return (
      <SiteShell waContext="painel interno" tipo="painel">
        <main className="mx-auto max-w-6xl px-5 py-16">
          <p className="text-[14px] text-white/60">Verificando seu acesso…</p>
        </main>
      </SiteShell>
    );
  }

  if (sessao === "deslogado" || sessao === "negado") {
    return (
      <SiteShell waContext="painel interno" tipo="painel">
        <main className="mx-auto max-w-2xl px-5 py-16">
          <h1 className="text-2xl font-semibold">Painel de leads</h1>
          <p className="mt-3 text-[14px] text-white/65">
            {sessao === "negado"
              ? "Sua conta não tem permissão. Esta área é exclusiva do administrador."
              : "Esta área é exclusiva do administrador. Faça login com uma conta autorizada."}
          </p>
          <Link
            to="/auth"
            className="mt-6 inline-block rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black"
          >
            Fazer login
          </Link>
        </main>
      </SiteShell>
    );
  }

  return (
    <SiteShell waContext="painel interno" tipo="painel">
      <main className="mx-auto max-w-6xl px-5 py-10">
        <Breadcrumbs items={[{ label: "Painel de leads" }]} />
        <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold md:text-3xl">
              Leads do Diagnóstico Grátis por cidade e nicho
            </h1>
            <p className="mt-3 max-w-3xl text-[14px] text-white/60">
              Cada envio do formulário fica registrado aqui com <code>city_slug</code> e{" "}
              <code>nicho</code>, status do contato e link para o registro do evento no GA4.
            </p>
          </div>
          <div className="flex gap-2">
            <Link
              to="/painel"
              className="rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium text-white/80 hover:border-[#00FF88]/50 hover:text-[#00FF88]"
            >
              Painel de SEO
            </Link>
            <button
              type="button"
              onClick={async () => {
                await supabase.auth.signOut();
                navigate({ to: "/auth" });
              }}
              className="rounded-full border border-white/15 px-4 py-2 text-[13px] font-medium text-white/80 hover:border-[#FF8A80]/50"
            >
              Sair
            </button>
          </div>
        </div>

        {/* Filtros */}
        <div className="mt-8 grid gap-3 md:grid-cols-4">
          <div>
            <label htmlFor="f-cidade" className="block text-[12px] uppercase tracking-wide text-white/50">
              Cidade (city_slug)
            </label>
            <select
              id="f-cidade"
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-[13.5px] text-white/90"
            >
              <option value="todas">Todas ({cidades.length})</option>
              {cidades.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-nicho" className="block text-[12px] uppercase tracking-wide text-white/50">
              Nicho
            </label>
            <select
              id="f-nicho"
              value={nicho}
              onChange={(e) => setNicho(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-[13.5px] text-white/90"
            >
              <option value="todos">Todos ({nichos.length})</option>
              {nichos.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-status" className="block text-[12px] uppercase tracking-wide text-white/50">
              Status do contato
            </label>
            <select
              id="f-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-[13.5px] text-white/90"
            >
              <option value="todos">Todos</option>
              {STATUS_LEAD.map((s) => (
                <option key={s} value={s}>
                  {STATUS_ROTULO[s]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-busca" className="block text-[12px] uppercase tracking-wide text-white/50">
              Buscar
            </label>
            <input
              id="f-busca"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="nome, empresa, WhatsApp…"
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-[13.5px] text-white/90 placeholder:text-white/45"
            />
          </div>
        </div>

        {/* Resumo */}
        <div className="mt-6 flex flex-wrap gap-2 text-[12.5px]">
          <span className="rounded-full border border-white/15 px-3 py-1 text-white/75">
            {filtrados.length} leads no filtro
          </span>
          {STATUS_LEAD.map((s) => (
            <span key={s} className="rounded-full border border-white/10 px-3 py-1 text-white/55">
              {STATUS_ROTULO[s]}: {porStatus[s] ?? 0}
            </span>
          ))}
        </div>

        {leads.isLoading && <p className="mt-6 text-[13.5px] text-white/55">Carregando leads…</p>}
        {leads.isError && (
          <p className="mt-6 rounded-2xl border border-[#FF8A80]/40 bg-[#FF8A80]/[0.06] p-4 text-[13.5px] text-white/75">
            {(leads.error as Error).message}
          </p>
        )}
        {leads.data && filtrados.length === 0 && (
          <p className="mt-6 text-[13.5px] text-white/55">
            Nenhum lead encontrado com esses filtros.
          </p>
        )}

        <ul className="mt-6 space-y-3">
          {filtrados.map((lead) => (
            <LeadCard
              key={lead.id}
              lead={lead}
              salvando={salvar.isPending}
              onSalvar={(patch) => salvar.mutate({ id: lead.id, ...patch })}
            />
          ))}
        </ul>
      </main>
    </SiteShell>
  );
}

function LeadCard({
  lead,
  salvando,
  onSalvar,
}: {
  lead: Lead;
  salvando: boolean;
  onSalvar: (patch: { status?: string; observacoes?: string }) => void;
}) {
  const [observacoes, setObservacoes] = useState(lead.observacoes);
  const whatsappLink = `https://wa.me/${lead.whatsapp.replace(/\D/g, "").replace(/^(?!55)/, "55")}`;

  return (
    <li className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-semibold text-white/90">
            {lead.empresa} — {lead.nome}
          </p>
          <p className="mt-1 text-[13px] text-white/60">
            {lead.cidade} · {lead.segmento || "sem segmento"} · canal {lead.canal} ·{" "}
            {new Date(lead.created_at).toLocaleString("pt-BR")}
          </p>
          <p className="mt-1 text-[12.5px] text-white/45">
            city_slug: {lead.city_slug || "—"} · nicho: {lead.nicho || "—"} · página: {lead.pagina}
          </p>
        </div>
        <select
          aria-label={`Status do contato de ${lead.empresa}`}
          value={lead.status}
          disabled={salvando}
          onChange={(e) => onSalvar({ status: e.target.value as StatusLead })}
          className="rounded-full border border-white/15 bg-black/40 px-3 py-2 text-[13px] text-white/85"
        >
          {STATUS_LEAD.map((s) => (
            <option key={s} value={s}>
              {STATUS_ROTULO[s]}
            </option>
          ))}
        </select>
      </div>

      {lead.mensagem && <p className="mt-3 text-[13px] text-white/65">“{lead.mensagem}”</p>}

      <div className="mt-3 flex flex-wrap gap-3 text-[13px]">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#00FF88] hover:underline"
        >
          WhatsApp {lead.whatsapp}
        </a>
        {lead.email && (
          <a href={`mailto:${lead.email}`} className="text-white/70 hover:underline">
            {lead.email}
          </a>
        )}
        {lead.site && (
          <a
            href={lead.site.startsWith("http") ? lead.site : `https://${lead.site}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 hover:underline"
          >
            {lead.site}
          </a>
        )}
        {lead.google_perfil && (
          <a
            href={
              lead.google_perfil.startsWith("http")
                ? lead.google_perfil
                : `https://www.google.com/search?q=${encodeURIComponent(lead.google_perfil)}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 hover:underline"
          >
            Perfil no Google →
          </a>
        )}
        <a
          href={ga4EventoUrl(lead)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/70 hover:underline"
        >
          Evento no GA4 ({lead.ga4_event}) →
        </a>
      </div>

      <div className="mt-4">
        <label
          htmlFor={`obs-${lead.id}`}
          className="block text-[12px] uppercase tracking-wide text-white/50"
        >
          Observações do contato
        </label>
        <textarea
          id={`obs-${lead.id}`}
          rows={2}
          value={observacoes}
          onChange={(e) => setObservacoes(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-[13.5px] text-white/90"
        />
        {observacoes !== lead.observacoes && (
          <button
            type="button"
            disabled={salvando}
            onClick={() => onSalvar({ observacoes })}
            className="mt-2 rounded-full border border-white/15 px-4 py-2 text-[12.5px] font-medium text-white/80 hover:border-[#00FF88]/50 hover:text-[#00FF88]"
          >
            Salvar observações
          </button>
        )}
      </div>
    </li>
  );
}
