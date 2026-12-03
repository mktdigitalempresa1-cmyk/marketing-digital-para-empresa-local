import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { SiteShell } from "@/components/SiteShell";
import { BASE_URL } from "@/data/site";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Acesso interno | Painel de leads" },
      {
        name: "description",
        content: "Área de acesso restrito da equipe para o painel interno de leads e relatórios.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { name: "googlebot", content: "noindex, nofollow" },
      { property: "og:title", content: "Acesso interno" },
      { property: "og:description", content: "Área restrita da equipe. Não indexada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/auth` }],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [modo, setModo] = useState<"entrar" | "criar">("entrar");
  const [carregando, setCarregando] = useState(false);

  const usuario = useQuery({
    queryKey: ["auth-user"],
    queryFn: async () => {
      const { data } = await supabase.auth.getUser();
      return data.user;
    },
    retry: false,
  });

  useEffect(() => {
    if (usuario.data) void navigate({ to: "/painel-leads", replace: true });
  }, [usuario.data, navigate]);

  const entrar = async (e: React.FormEvent) => {
    e.preventDefault();
    setCarregando(true);
    try {
      if (modo === "entrar") {
        const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
        if (error) throw error;
        await navigate({ to: "/painel-leads", replace: true });
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password: senha,
          options: { emailRedirectTo: `${window.location.origin}/auth` },
        });
        if (error) throw error;
        toast.success("Conta criada. Verifique seu e-mail para confirmar o acesso.");
      }
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setCarregando(false);
    }
  };

  const entrarComGoogle = async () => {
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: `${window.location.origin}/auth`,
    });
    if (result.error) {
      toast.error("Não foi possível entrar com o Google.");
      return;
    }
    if (result.redirected) return;
    navigate({ to: "/painel-leads" });
  };

  return (
    <SiteShell waContext="acesso interno" tipo="painel">
      <main className="mx-auto flex max-w-md flex-col px-5 py-16">
        <h1 className="text-2xl font-semibold">Acesso interno</h1>
        <p className="mt-2 text-[13.5px] text-white/60">
          Entre para visualizar o painel de leads por cidade e nicho.
        </p>

        <form onSubmit={entrar} className="mt-8 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6">
          <label htmlFor="email" className="block text-[12.5px] font-medium text-white/70">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-[14px] text-white/90 outline-none focus:border-[#00FF88]/60"
          />

          <label htmlFor="senha" className="mt-4 block text-[12.5px] font-medium text-white/70">
            Senha
          </label>
          <input
            id="senha"
            type="password"
            required
            minLength={6}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-[14px] text-white/90 outline-none focus:border-[#00FF88]/60"
          />

          <button
            type="submit"
            disabled={carregando}
            className="mt-6 w-full rounded-full bg-[#00FF88] px-6 py-3 text-[14px] font-semibold text-black transition hover:scale-[1.02] disabled:opacity-60"
          >
            {modo === "entrar" ? "Entrar" : "Criar conta"}
          </button>

          <button
            type="button"
            onClick={entrarComGoogle}
            className="mt-3 w-full rounded-full border border-white/15 px-6 py-3 text-[14px] font-medium text-white/85 transition hover:border-[#00FF88]/50"
          >
            Entrar com Google
          </button>

          <button
            type="button"
            onClick={() => setModo(modo === "entrar" ? "criar" : "entrar")}
            className="mt-4 w-full text-[12.5px] text-white/55 underline"
          >
            {modo === "entrar" ? "Não tenho conta ainda" : "Já tenho conta"}
          </button>
        </form>
      </main>
    </SiteShell>
  );
}
