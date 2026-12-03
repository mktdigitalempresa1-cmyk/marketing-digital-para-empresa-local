import { supabase } from "@/integrations/supabase/client";

export type TipoEvento = "pageview" | "whatsapp_click";

export type NovoEvento = {
  tipo: TipoEvento;
  path?: string;
  grupo?: string;
  secao?: string;
  city_slug?: string;
  nicho?: string;
};

export type EventoTrafego = {
  id: string;
  created_at: string;
  tipo: TipoEvento;
  path: string;
  grupo: string;
  secao: string;
  city_slug: string;
  nicho: string;
  referrer: string;
};

export const GRUPO_ROTULO: Record<string, string> = {
  artigo: "Artigos do blog",
  artigo_local: "Artigos por cidade",
  vendas: "Páginas de vendas",
  industria: "Captação de indústrias",
  servico: "Páginas de serviço",
  cidade: "Páginas de cidade",
  home: "Home",
  outro: "Outras páginas",
};

/** Classifica a URL em um grupo de relatório do painel de rastreamento. */
export function grupoDaRota(path: string): string {
  if (path === "/") return "home";
  if (path.startsWith("/blog/local/")) return "artigo_local";
  if (path.startsWith("/blog/")) return "artigo";
  if (path.startsWith("/marketing-para-industrias")) return "industria";
  if (path.includes("campinas-geo") || path.startsWith("/gestao-google-meu-negocio")) return "vendas";
  if (path.startsWith("/servicos/")) return "servico";
  if (path.startsWith("/cidade/") || path.startsWith("/bairro/") || path.startsWith("/estado/"))
    return "cidade";
  return "outro";
}

/**
 * Registra visita ou clique no CTA. Nunca lança: rastreamento não pode
 * interromper a navegação nem o contato do visitante.
 */
export async function registrarEvento(e: NovoEvento) {
  if (typeof window === "undefined") return;
  const path = e.path ?? window.location.pathname;
  try {
    await supabase.from("page_events").insert({
      tipo: e.tipo,
      path,
      grupo: e.grupo ?? grupoDaRota(path),
      secao: e.secao ?? "",
      city_slug: e.city_slug ?? "",
      nicho: e.nicho ?? "",
      referrer: document.referrer.slice(0, 300),
    });
  } catch {
    /* silencioso */
  }
}

/** Eventos dos últimos N dias (leitura restrita a usuário autenticado). */
export async function listarEventos(dias = 30) {
  const desde = new Date(Date.now() - dias * 86400000).toISOString();
  const { data, error } = await supabase
    .from("page_events")
    .select("*")
    .gte("created_at", desde)
    .order("created_at", { ascending: false })
    .limit(20000);
  if (error) throw error;
  return (data ?? []) as EventoTrafego[];
}

export type LinhaResumo = {
  chave: string;
  visitas: number;
  cliques: number;
  taxa: number;
};

function agregar(eventos: EventoTrafego[], chave: (e: EventoTrafego) => string) {
  const mapa = new Map<string, LinhaResumo>();
  for (const e of eventos) {
    const k = chave(e);
    if (!k) continue;
    const linha = mapa.get(k) ?? { chave: k, visitas: 0, cliques: 0, taxa: 0 };
    if (e.tipo === "pageview") linha.visitas += 1;
    else linha.cliques += 1;
    mapa.set(k, linha);
  }
  return Array.from(mapa.values())
    .map((l) => ({ ...l, taxa: l.visitas ? l.cliques / l.visitas : 0 }))
    .sort((a, b) => b.visitas - a.visitas || b.cliques - a.cliques);
}

export function resumoPorGrupo(eventos: EventoTrafego[]) {
  return agregar(eventos, (e) => e.grupo || "outro");
}

export function resumoPorPagina(eventos: EventoTrafego[]) {
  return agregar(eventos, (e) => e.path);
}

export function resumoPorSecao(eventos: EventoTrafego[]) {
  return agregar(
    eventos.filter((e) => e.tipo === "whatsapp_click"),
    (e) => e.secao || "sem_secao",
  );
}

export function totais(eventos: EventoTrafego[]) {
  const visitas = eventos.filter((e) => e.tipo === "pageview").length;
  const cliques = eventos.length - visitas;
  return { visitas, cliques, taxa: visitas ? cliques / visitas : 0 };
}

/* -------------------------------------------------------------------------- */
/* Origem do tráfego: IA de busca, rede de pesquisa, social ou direto          */
/* -------------------------------------------------------------------------- */

export type Origem = "ia" | "busca" | "social" | "direto" | "outro";

export const ORIGEM_ROTULO: Record<Origem, string> = {
  ia: "IA de busca (ChatGPT, Gemini, Perplexity…)",
  busca: "Rede de pesquisa (Google, Bing…)",
  social: "Redes sociais",
  direto: "Direto / sem referência",
  outro: "Outros sites",
};

/** Hosts de assistentes e buscadores com IA. */
const HOSTS_IA = [
  "chatgpt.com",
  "chat.openai.com",
  "openai.com",
  "perplexity.ai",
  "gemini.google.com",
  "bard.google.com",
  "aistudio.google.com",
  "copilot.microsoft.com",
  "bing.com/chat",
  "claude.ai",
  "anthropic.com",
  "you.com",
  "poe.com",
  "meta.ai",
  "deepseek.com",
  "mistral.ai",
  "phind.com",
  "grok.com",
  "x.ai",
];

const HOSTS_BUSCA = [
  "google.",
  "bing.com",
  "duckduckgo.com",
  "search.yahoo",
  "yahoo.com",
  "ecosia.org",
  "search.brave.com",
  "yandex.",
  "baidu.com",
  "qwant.com",
  "startpage.com",
];

const HOSTS_SOCIAL = [
  "instagram.com",
  "facebook.com",
  "fb.com",
  "linkedin.com",
  "tiktok.com",
  "youtube.com",
  "whatsapp.com",
  "wa.me",
  "t.co",
  "twitter.com",
  "x.com",
  "threads.net",
  "telegram",
  "pinterest.",
  "reddit.com",
];

/**
 * Classifica a origem de uma visita/clique a partir do referrer gravado.
 * Observação: o AI Overviews do Google envia referrer de google.com, então
 * parte do tráfego de IA do Google aparece em "Rede de pesquisa".
 */
export function classificarOrigem(referrer: string): Origem {
  const r = (referrer || "").toLowerCase();
  if (!r) return "direto";
  if (r.includes("marketing-digitalparaempresalocal") || r.includes("localhost")) return "direto";
  if (HOSTS_IA.some((h) => r.includes(h))) return "ia";
  if (HOSTS_BUSCA.some((h) => r.includes(h))) return "busca";
  if (HOSTS_SOCIAL.some((h) => r.includes(h))) return "social";
  return "outro";
}

/** Domínio legível do referrer (para listar as fontes exatas). */
export function hostDoReferrer(referrer: string) {
  if (!referrer) return "(direto)";
  try {
    return new URL(referrer).hostname.replace(/^www\./, "");
  } catch {
    return referrer.slice(0, 60);
  }
}

export function filtrarPorOrigem(eventos: EventoTrafego[], origem: Origem) {
  return eventos.filter((e) => classificarOrigem(e.referrer) === origem);
}

export function resumoPorOrigem(eventos: EventoTrafego[]) {
  return agregar(eventos, (e) => classificarOrigem(e.referrer));
}

export function resumoPorCidade(eventos: EventoTrafego[]) {
  return agregar(eventos, (e) => e.city_slug);
}

export function resumoPorNicho(eventos: EventoTrafego[]) {
  return agregar(eventos, (e) => e.nicho);
}

export function resumoPorReferrer(eventos: EventoTrafego[]) {
  return agregar(eventos, (e) => hostDoReferrer(e.referrer));
}
